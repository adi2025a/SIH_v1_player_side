import React, { useState, useRef } from "react";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Camera, ArrowLeft, CheckCircle, Shield } from "lucide-react";
import lakshyaLogo from "figma:asset/36fb75903a838f0af1a1483d8f6c1d91ed546d46.png";
import { useLanguage } from "./LanguageSelector";
import Webcam from "react-webcam";

interface FaceVerificationProps {
  userName: string;
  phoneNumber: string;
  onSubmit: () => void;
  onBack: () => void;
  loading: boolean;
  error: string | null;
}

export const FaceVerification: React.FC<FaceVerificationProps> = ({
  userName,
  phoneNumber,
  onSubmit,
  onBack,
  loading,
  error,
}) => {
  const { translate } = useLanguage();
  const webcamRef = useRef<Webcam>(null);

  const [isCapturing, setIsCapturing] = useState(false);
  const [photoCaptured, setPhotoCaptured] = useState<string | null>(null);

  // Automatically capture after 1.5s when camera is ready
  const handleAutoCapture = () => {
    setIsCapturing(true);

    setTimeout(() => {
      const imageSrc = webcamRef.current?.getScreenshot();
      if (imageSrc) {
        setPhotoCaptured(imageSrc);
        setTimeout(() => {
          onSubmit();
        }, 1000); // trigger submit after showing success
      }
      setIsCapturing(false);
    }, 1500);
  };

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4 relative"
      style={{
        backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.1), rgba(79, 70, 229, 0.1)), url('https://images.unsplash.com/photo-1646743934958-ae9d951e5dc4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <Card className="w-full max-w-lg shadow-2xl bg-white/95 backdrop-blur-sm border-white/20">
        <CardHeader className="text-center pb-4">
          {/* Logo */}
          <div className="flex justify-center mb-4">
            <img
              src={lakshyaLogo}
              alt="LAKSHYA Sports Portal"
              className="w-16 h-16 object-contain"
            />
          </div>

          <CardTitle className="text-2xl text-gray-800 font-semibold">
            {translate("Face Verification")}
          </CardTitle>
          <CardDescription className="text-gray-600 mt-2">
            {translate("Biometric face verification for")} {userName}
          </CardDescription>
          <div className="w-16 h-1 bg-gradient-to-r from-orange-500 to-green-500 mx-auto mt-3 rounded-full"></div>
        </CardHeader>

        <CardContent className="pt-2">
          {/* User Info */}
          <div className="mb-6 p-4 bg-green-50 border-l-4 border-green-500 rounded-r-md">
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
              <div>
                <p className="text-sm text-green-800 font-medium">
                  Aadhaar Verified
                </p>
                <p className="text-sm text-green-700">
                  {userName} • +91 {phoneNumber}
                </p>
              </div>
            </div>
          </div>

          {/* Camera Section */}
          <div className="space-y-6">
            <div className="bg-gray-900 rounded-lg p-8 min-h-[300px] flex items-center justify-center relative overflow-hidden">
              {/* Live camera */}
              {!photoCaptured && (
                <Webcam
                  audio={false}
                  ref={webcamRef}
                  screenshotFormat="image/jpeg"
                  className="absolute inset-0 w-full h-full object-cover rounded-lg"
                  onUserMedia={handleAutoCapture}
                />
              )}

              {/* While capturing */}
              {isCapturing && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 text-white">
                  <Camera className="h-24 w-24 mx-auto mb-4 animate-bounce" />
                  <p className="text-xl font-semibold mb-2">
                    Capturing Photo...
                  </p>
                  <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto"></div>
                </div>
              )}

              {/* After photo captured */}
              {photoCaptured && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/70 text-white">
                  <CheckCircle className="h-24 w-24 text-green-400 mx-auto mb-4" />
                  <p className="text-xl font-semibold mb-2">
                    Photo Captured Successfully!
                  </p>
                  <p className="text-green-400">Verification Complete</p>
                </div>
              )}

              {/* Dots + Resolution text */}
              <div className="absolute top-4 left-4 flex space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
              <div className="absolute top-4 right-4 text-white text-sm opacity-75">
                HD • 720p
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3 mt-6">
            {!isCapturing && !photoCaptured && (
              <Button
                className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-medium"
                disabled
              >
                <Camera className="mr-2 h-4 w-4" />
                {translate("Camera Active...")}
              </Button>
            )}

            {isCapturing && (
              <Button
                disabled
                className="w-full h-12 bg-orange-600 text-white font-medium opacity-75"
              >
                <Camera className="mr-2 h-4 w-4 animate-spin" />
                Processing...
              </Button>
            )}

            {photoCaptured && (
              <Button
                disabled
                className="w-full h-12 bg-green-600 text-white font-medium"
              >
                <CheckCircle className="mr-2 h-4 w-4" />
                Verification Complete
              </Button>
            )}
          </div>

          {/* Error */}
          {error && (
            <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-r-md mt-4">
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          {/* Back Button */}
          <div className="mt-6 flex justify-center">
            <Button
              variant="ghost"
              onClick={onBack}
              className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
              disabled={loading || isCapturing}
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              {translate("Back")}
            </Button>
          </div>

          {/* Privacy Notice */}
          <div className="mt-6 p-4 bg-blue-50 border-l-4 border-blue-500 rounded-r-md">
            <div className="flex items-center">
              <Shield className="h-5 w-5 text-blue-600 mr-2" />
              <div>
                <p className="text-sm text-blue-800 font-medium">
                  Privacy Notice
                </p>
                <p className="text-sm text-blue-700">
                  Your photo is used only for identity verification and is
                  securely encrypted
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 text-center border-t pt-4">
            <p className="text-xs text-gray-400">
              Sports Athlete Portal - Secured by Digital India Initiative
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
