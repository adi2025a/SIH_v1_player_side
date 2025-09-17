import React, { useEffect, useRef, useState } from "react";
import { Button } from "./ui/button";
import { Pose, POSE_CONNECTIONS } from "@mediapipe/pose";
import { Camera } from "@mediapipe/camera_utils";
import * as drawingUtils from "@mediapipe/drawing_utils";

interface VideoRecordingProps {
  selectedActivity: any;
  onClose: () => void;
  onRecordingComplete: (videoBlob: Blob) => void;
}

export const VideoRecording: React.FC<VideoRecordingProps> = ({
  selectedActivity,
  onClose,
  onRecordingComplete,
}) => {
  const [isRecording, setIsRecording] = useState(false);
  const [repCount, setRepCount] = useState(0);
  const [statusText, setStatusText] = useState("");

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);

  // State machine refs
  const stateRef = useRef<string>("DOWN");
  const lastTransitionRef = useRef<number>(performance.now());
  const emaRef = useRef<number | null>(null);

  // thresholds
  const ANGLE_UP = 80;
  const ANGLE_DOWN = 140;
  const PUSHUP_DOWN = 70;   // elbow bent
  const PUSHUP_UP = 160;    // arm straight
  const JUMP_THRESHOLD = 40; // px relative Y difference
  const MIN_REP_TIME = 500;
  const ALPHA = 0.2;

  // angle util
  const calculateAngle = (a: any, b: any, c: any) => {
    const radians =
      Math.atan2(c.y - b.y, c.x - b.x) -
      Math.atan2(a.y - b.y, a.x - b.x);
    let angle = (radians * 180.0) / Math.PI;
    if (angle < 0) angle += 360;
    return angle;
  };

  useEffect(() => {
    if (!videoRef.current) return;

    const pose = new Pose({
      locateFile: (file) =>
        `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${file}`,
    });

    pose.setOptions({
      modelComplexity: 1,
      smoothLandmarks: true,
      enableSegmentation: false,
      minDetectionConfidence: 0.5,
      minTrackingConfidence: 0.5,
    });

    pose.onResults((results) => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (!ctx || !canvas) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(results.image, 0, 0, canvas.width, canvas.height);

      if (results.poseLandmarks) {
        drawingUtils.drawConnectors(ctx, results.poseLandmarks, POSE_CONNECTIONS, {
          color: "#00ff22ff",
          lineWidth: 1,
        });
        drawingUtils.drawLandmarks(ctx, results.poseLandmarks, {
          color: "#ffffffff",
          radius: 1,
        });

        const now = performance.now();

        // ------- Activity specific detection -------
        switch (selectedActivity.id) {
          case "situps": {
            const shoulder = results.poseLandmarks[11];
            const hip = results.poseLandmarks[23];
            const knee = results.poseLandmarks[25];
            if (shoulder && hip && knee) {
              let angle = calculateAngle(shoulder, hip, knee);
              if (emaRef.current == null) emaRef.current = angle;
              emaRef.current = ALPHA * angle + (1 - ALPHA) * emaRef.current;
              const smoothed = emaRef.current;

              if (stateRef.current === "DOWN" && smoothed < ANGLE_UP) {
                stateRef.current = "UP";
                lastTransitionRef.current = now;
              } else if (stateRef.current === "UP" && smoothed > ANGLE_DOWN) {
                if (now - lastTransitionRef.current > MIN_REP_TIME) {
                  setRepCount((prev) => prev + 1);
                }
                stateRef.current = "DOWN";
                lastTransitionRef.current = now;
              }
              setStatusText(`Angle: ${smoothed.toFixed(1)}`);
            }
            break;
          }

          case "pushups": {
            const shoulder = results.poseLandmarks[11];
            const elbow = results.poseLandmarks[13];
            const wrist = results.poseLandmarks[15];
            if (shoulder && elbow && wrist) {
              let angle = calculateAngle(shoulder, elbow, wrist);
              if (emaRef.current == null) emaRef.current = angle;
              emaRef.current = ALPHA * angle + (1 - ALPHA) * emaRef.current;
              const smoothed = emaRef.current;

              if (stateRef.current === "UP" && smoothed < PUSHUP_DOWN) {
                stateRef.current = "DOWN";
                lastTransitionRef.current = now;
              } else if (stateRef.current === "DOWN" && smoothed > PUSHUP_UP) {
                if (now - lastTransitionRef.current > MIN_REP_TIME) {
                  setRepCount((prev) => prev + 1);
                }
                stateRef.current = "UP";
                lastTransitionRef.current = now;
              }
              setStatusText(`Elbow Angle: ${smoothed.toFixed(1)}`);
            }
            break;
          }

          case "running": {
            // Simple cadence estimate based on ankle Y oscillation
            const leftAnkle = results.poseLandmarks[27];
            const rightAnkle = results.poseLandmarks[28];
            if (leftAnkle && rightAnkle) {
              const avgY = (leftAnkle.y + rightAnkle.y) / 2;
              if (emaRef.current == null) emaRef.current = avgY;
              emaRef.current = ALPHA * avgY + (1 - ALPHA) * emaRef.current;
              const smoothed = emaRef.current;

              if (stateRef.current === "DOWN" && smoothed < avgY - 0.05) {
                stateRef.current = "UP";
                lastTransitionRef.current = now;
              } else if (stateRef.current === "UP" && smoothed > avgY + 0.05) {
                if (now - lastTransitionRef.current > 300) {
                  setRepCount((prev) => prev + 1);
                }
                stateRef.current = "DOWN";
                lastTransitionRef.current = now;
              }
              setStatusText(`Cadence count proxy`);
            }
            break;
          }

          case "jumping": {
            const hip = results.poseLandmarks[23];
            const ankle = results.poseLandmarks[27];
            if (hip && ankle) {
              const heightDiff = (hip.y - ankle.y) * canvas.height;
              if (stateRef.current === "GROUND" && heightDiff > JUMP_THRESHOLD) {
                stateRef.current = "AIR";
                lastTransitionRef.current = now;
              } else if (stateRef.current === "AIR" && heightDiff < JUMP_THRESHOLD) {
                if (now - lastTransitionRef.current > 400) {
                  setRepCount((prev) => prev + 1);
                }
                stateRef.current = "GROUND";
                lastTransitionRef.current = now;
              }
              setStatusText(`Jump height proxy: ${heightDiff.toFixed(1)}px`);
            }
            break;
          }

          default:
            setStatusText("Activity not implemented");
        }
      }
    });

    const camera = new Camera(videoRef.current!, {
      onFrame: async () => {
        await pose.send({ image: videoRef.current! });
      },
      width: 640,
      height: 480,
    });
    camera.start();
  }, [selectedActivity.id]);

  // recording
  const startRecording = async () => {
    if (!videoRef.current) return;
    setIsRecording(true);
    chunks.current = [];

    const stream = videoRef.current.srcObject as MediaStream;
    recorderRef.current = new MediaRecorder(stream, { mimeType: "video/webm" });

    recorderRef.current.ondataavailable = (e) => {
      if (e.data.size > 0) chunks.current.push(e.data);
    };

    recorderRef.current.onstop = () => {
      const blob = new Blob(chunks.current, { type: "video/webm" });
      onRecordingComplete(blob);
    };

    recorderRef.current.start();
  };

  const stopRecording = () => {
    setIsRecording(false);
    recorderRef.current?.stop();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-4xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b bg-gray-100">
          <h2 className="text-xl font-bold">
            {selectedActivity.name} Detection
          </h2>
          <Button variant="ghost" onClick={onClose}>
            Close
          </Button>
        </div>

        {/* Video + Canvas */}
        <div className="relative w-full aspect-video bg-black">
          <video ref={videoRef} autoPlay playsInline muted className="w-full h-full" />
          <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full" />
          <div className="absolute top-4 left-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded">
            {selectedActivity.name} Count: {repCount}
          </div>
          {statusText && (
            <div className="absolute top-12 left-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded text-xs">
              {statusText}
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="p-4 flex justify-center space-x-4">
          {!isRecording ? (
            <Button
              onClick={startRecording}
              className="bg-red-600 text-white px-6"
            >
              Start Recording
            </Button>
          ) : (
            <Button
              onClick={stopRecording}
              className="bg-red-800 text-white px-6"
            >
              Stop Recording
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
