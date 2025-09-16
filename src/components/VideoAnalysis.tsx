import React, { useState, useEffect } from 'react';
import { Card, CardContent } from './ui/card';
import { CheckCircle, Upload, Eye, Activity, BarChart3, Calculator, Target } from 'lucide-react';
import lakshyaLogo from 'figma:asset/36fb75903a838f0af1a1483d8f6c1d91ed546d46.png';

interface AnalysisStep {
  id: string;
  title: string;
  icon: React.ReactNode;
  status: 'waiting' | 'processing' | 'complete';
  progress: number;
}

interface VideoAnalysisProps {
  videoBlob: Blob;
  onAnalysisComplete: (analysisData: any) => void;
}

export const VideoAnalysis: React.FC<VideoAnalysisProps> = ({ videoBlob, onAnalysisComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [steps, setSteps] = useState<AnalysisStep[]>([
    {
      id: 'upload',
      title: 'Uploading...',
      icon: <Upload className="h-5 w-5" />,
      status: 'processing',
      progress: 0
    },
    {
      id: 'analyze',
      title: 'Analyzing frames...',
      icon: <Eye className="h-5 w-5" />,
      status: 'waiting',
      progress: 0
    },
    {
      id: 'detect',
      title: 'Detecting movements...',
      icon: <Activity className="h-5 w-5" />,
      status: 'waiting',
      progress: 0
    },
    {
      id: 'extract',
      title: 'Extracting data...',
      icon: <BarChart3 className="h-5 w-5" />,
      status: 'waiting',
      progress: 0
    },
    {
      id: 'calculate',
      title: 'Calculating metrics...',
      icon: <Calculator className="h-5 w-5" />,
      status: 'waiting',
      progress: 0
    },
    {
      id: 'results',
      title: 'Results...',
      icon: <Target className="h-5 w-5" />,
      status: 'waiting',
      progress: 0
    }
  ]);

  useEffect(() => {
    simulateAnalysis();
  }, []);

  const simulateAnalysis = async () => {
    // Simulate upload
    await updateStep(0, 'processing', 100, 2000);
    await updateStep(0, 'complete', 100, 500);

    // Simulate analyzing frames
    await updateStep(1, 'processing', 100, 2000);
    await updateStep(1, 'complete', 100, 500);

    // Simulate detecting movements
    await updateStep(2, 'processing', 100, 1500);
    await updateStep(2, 'complete', 100, 500);

    // Simulate extracting data
    await updateStep(3, 'processing', 43, 2000);
    await updateStep(3, 'processing', 100, 1000);
    await updateStep(3, 'complete', 100, 500);

    // Simulate calculating metrics
    await updateStep(4, 'processing', 0, 1000);
    await updateStep(4, 'complete', 100, 500);

    // Simulate results
    await updateStep(5, 'processing', 0, 800);
    await updateStep(5, 'complete', 100, 500);

    // Complete analysis
    setTimeout(() => {
      const mockAnalysisData = {
        aiAnalysis: {
          runsScored: 84,
          ballsFaced: 66,
          strikeRate: 127.58,
          boundaries: 12,
          sixes: 3,
          confidence: 94.5
        },
        performanceMetrics: {
          avgSpeed: 145.2,
          accuracy: 87.3,
          consistency: 91.7
        }
      };
      console.log('Analysis complete, calling onAnalysisComplete with:', mockAnalysisData);
      onAnalysisComplete(mockAnalysisData);
    }, 1000);
  };

  const updateStep = (stepIndex: number, status: 'waiting' | 'processing' | 'complete', progress: number, duration: number) => {
    return new Promise<void>((resolve) => {
      setCurrentStep(stepIndex);
      
      if (status === 'processing' && progress < 100) {
        // Animate progress
        let currentProgress = 0;
        const increment = progress / (duration / 50);
        const interval = setInterval(() => {
          currentProgress += increment;
          if (currentProgress >= progress) {
            currentProgress = progress;
            clearInterval(interval);
            setSteps(prev => prev.map((step, index) => 
              index === stepIndex 
                ? { ...step, status, progress: currentProgress }
                : step
            ));
            resolve();
          } else {
            setSteps(prev => prev.map((step, index) => 
              index === stepIndex 
                ? { ...step, status, progress: currentProgress }
                : step
            ));
          }
        }, 50);
      } else {
        setSteps(prev => prev.map((step, index) => 
          index === stepIndex 
            ? { ...step, status, progress }
            : step
        ));
        setTimeout(resolve, duration);
      }
    });
  };

  const getStepIcon = (step: AnalysisStep) => {
    if (step.status === 'complete') {
      return <CheckCircle className="h-5 w-5 text-green-600" />;
    }
    return <div className="text-blue-600">{step.icon}</div>;
  };

  const getStepBorderColor = (step: AnalysisStep) => {
    switch (step.status) {
      case 'complete': return 'border-green-500';
      case 'processing': return 'border-blue-500';
      default: return 'border-gray-300';
    }
  };

  const getStepBgColor = (step: AnalysisStep) => {
    switch (step.status) {
      case 'complete': return 'bg-green-50';
      case 'processing': return 'bg-blue-50';
      default: return 'bg-gray-50';
    }
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-blue-50 to-white flex items-center justify-center z-50">
      <div className="max-w-2xl mx-4 w-full max-h-[90vh] overflow-y-auto">
        {/* Government Header */}
        <div className="bg-white border-b-2 border-orange-500 shadow-sm rounded-t-lg">
          <div className="px-6 py-4">
            <div className="flex items-center space-x-4 mb-2">
              <img
                src={lakshyaLogo}
                alt="LAKSHYA Sports Portal"
                className="w-12 h-12 object-contain"
              />
              <div>
                <h2 className="text-xl font-bold text-gray-900">Government of India</h2>
                <p className="text-blue-600 font-medium text-sm">Ministry of Youth Affairs and Sports</p>
              </div>
            </div>
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">AI Performance Analysis</h3>
              <p className="text-gray-600 text-sm">Processing your video for detailed insights...</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-b-lg p-6 shadow-lg">
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {steps.map((step, index) => (
              <Card 
                key={step.id} 
                className={`${getStepBgColor(step)} ${getStepBorderColor(step)} border-2 transition-all duration-300`}
              >
                <CardContent className="p-4">
                  <div className="flex items-center space-x-4">
                    <div className="flex-shrink-0">
                      {getStepIcon(step)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-gray-900">{step.title}</h4>
                        {step.status === 'complete' && (
                          <span className="text-sm text-green-600 font-medium">Complete ✓</span>
                        )}
                        {step.status === 'processing' && step.progress < 100 && (
                          <span className="text-sm text-blue-600 font-medium">{Math.round(step.progress)}%</span>
                        )}
                      </div>
                      
                      {/* Progress Bar */}
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full transition-all duration-300 ${
                            step.status === 'complete' 
                              ? 'bg-green-500' 
                              : step.status === 'processing' 
                              ? 'bg-blue-500' 
                              : 'bg-gray-300'
                          }`}
                          style={{ 
                            width: step.status === 'waiting' ? '0%' : `${step.progress}%` 
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Processing Animation */}
          <div className="text-center mt-6">
            <div className="inline-flex items-center space-x-2 text-blue-600">
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
              <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
            </div>
            <p className="text-sm text-gray-600 mt-2">Government AI Analysis in Progress</p>
          </div>
        </div>
      </div>
    </div>
  );
};