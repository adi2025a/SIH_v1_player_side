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
  const [situpCount, setSitupCount] = useState(0);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);

  // --- Situp state machine refs ---
  const stateRef = useRef<"DOWN" | "UP">("DOWN");
  const lastTransitionRef = useRef<number>(performance.now());
  const emaRef = useRef<number | null>(null);

  // Thresholds
  const ANGLE_UP = 80; // torso folded (sitting up)
  const ANGLE_DOWN = 140; // torso extended (lying down)
  const MIN_REP_TIME = 500; // ms between reps
  const ALPHA = 0.2; // smoothing factor

  // --- Utility: angle between three points ---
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
        // ✅ Draw skeleton
        drawingUtils.drawConnectors(ctx, results.poseLandmarks, POSE_CONNECTIONS, {
          color: "#00ff22ff",
          lineWidth: 1,
        });
        drawingUtils.drawLandmarks(ctx, results.poseLandmarks, {
          color: "#ffffffff",
          radius: 1,
        });

        // Landmarks for hip angle
        const shoulder = results.poseLandmarks[11]; // left shoulder
        const hip = results.poseLandmarks[23]; // left hip
        const knee = results.poseLandmarks[25]; // left knee

        if (shoulder && hip && knee) {
          let angle = calculateAngle(shoulder, hip, knee);

          // --- Exponential smoothing ---
          if (emaRef.current == null) emaRef.current = angle;
          emaRef.current =
            ALPHA * angle + (1 - ALPHA) * emaRef.current;
          const smoothed = emaRef.current;

          const now = performance.now();

          // --- State machine ---
          if (stateRef.current === "DOWN" && smoothed < ANGLE_UP) {
            // Going UP
            stateRef.current = "UP";
            lastTransitionRef.current = now;
          } else if (stateRef.current === "UP" && smoothed > ANGLE_DOWN) {
            // Completed a rep
            if (now - lastTransitionRef.current > MIN_REP_TIME) {
              setSitupCount((prev) => prev + 1);
            }
            stateRef.current = "DOWN";
            lastTransitionRef.current = now;
          }

          // Debug: show current angle
          ctx.fillStyle = "white";
          ctx.font = "16px Arial";
          ctx.fillText(`Angle: ${smoothed.toFixed(1)}`, 10, 20);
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
  }, []);

  // Recording logic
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
          <h2 className="text-xl font-bold">Situp Detection</h2>
          <Button variant="ghost" onClick={onClose}>
            Close
          </Button>
        </div>

        {/* Video + Canvas */}
        <div className="relative w-full aspect-video bg-black">
          <video ref={videoRef} autoPlay playsInline muted className="w-full h-full" />
          <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full" />
          <div className="absolute top-4 left-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded">
            Situps: {situpCount}
          </div>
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
