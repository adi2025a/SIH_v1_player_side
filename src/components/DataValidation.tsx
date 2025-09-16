import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader } from './ui/card';
import { Badge } from './ui/badge';
import { AlertTriangle, CheckCircle, X, RefreshCw, Flag } from 'lucide-react';
import lakshyaLogo from 'figma:asset/36fb75903a838f0af1a1483d8f6c1d91ed546d46.png';

interface DataValidationProps {
  manualData: {
    runsScored: number;
    ballsFaced: number;
    strikeRate: number;
  };
  aiAnalysis: {
    runsScored: number;
    ballsFaced: number;
    strikeRate: number;
    confidence: number;
  };
  onAccept: () => void;
  onFlag: () => void;
  onResubmit: () => void;
  onClose: () => void;
}

export const DataValidation: React.FC<DataValidationProps> = ({
  manualData,
  aiAnalysis,
  onAccept,
  onFlag,
  onResubmit,
  onClose
}) => {
  const [selectedAction, setSelectedAction] = useState<string | null>(null);

  const calculateDifference = (manual: number, ai: number) => {
    const diff = Math.abs(manual - ai);
    const percentage = manual > 0 ? (diff / manual) * 100 : 0;
    return { diff, percentage };
  };

  const getVarianceColor = (manual: number, ai: number) => {
    const { percentage } = calculateDifference(manual, ai);
    if (percentage <= 5) return 'text-green-600';
    if (percentage <= 15) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getVarianceIcon = (manual: number, ai: number) => {
    const { percentage } = calculateDifference(manual, ai);
    if (percentage <= 5) return null;
    return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return 'from-green-500 to-emerald-600';
    if (confidence >= 70) return 'from-yellow-500 to-orange-600';
    return 'from-red-500 to-rose-600';
  };

  const getConfidenceLabel = (confidence: number) => {
    if (confidence >= 90) return 'Excellent Match';
    if (confidence >= 70) return 'Good Match';
    return 'Needs Review';
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b bg-gradient-to-r from-blue-50 to-orange-50 border-b-2 border-orange-500">
          <div className="flex items-center space-x-4">
            <img
              src={lakshyaLogo}
              alt="LAKSHYA Sports Portal"
              className="w-12 h-12 object-contain"
            />
            <div>
              <h2 className="text-xl font-bold text-gray-900">Government of India - Data Validation</h2>
              <p className="text-blue-600 font-medium text-sm">Ministry of Youth Affairs and Sports</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose} className="hover:bg-white/50">
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="p-6">
          {/* Data Comparison */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Manual Data */}
            <Card className="border-2 border-blue-200">
              <CardHeader className="bg-blue-50 pb-3">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                  <h3 className="text-lg font-semibold text-gray-900">Manual Data</h3>
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Runs Scored:</span>
                  <span className="text-2xl font-bold text-gray-900">{manualData.runsScored}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Balls Faced:</span>
                  <span className="text-2xl font-bold text-gray-900">{manualData.ballsFaced}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Strike Rate:</span>
                  <span className="text-2xl font-bold text-gray-900">{manualData.strikeRate}</span>
                </div>
              </CardContent>
            </Card>

            {/* AI Analysis */}
            <Card className="border-2 border-cyan-200">
              <CardHeader className="bg-cyan-50 pb-3">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-cyan-600 rounded-full"></div>
                  <h3 className="text-lg font-semibold text-gray-900">AI Analysis</h3>
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Runs Scored:</span>
                  <div className="flex items-center space-x-2">
                    <span className={`text-2xl font-bold ${getVarianceColor(manualData.runsScored, aiAnalysis.runsScored)}`}>
                      {aiAnalysis.runsScored}
                    </span>
                    {getVarianceIcon(manualData.runsScored, aiAnalysis.runsScored)}
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Balls Faced:</span>
                  <div className="flex items-center space-x-2">
                    <span className={`text-2xl font-bold ${getVarianceColor(manualData.ballsFaced, aiAnalysis.ballsFaced)}`}>
                      {aiAnalysis.ballsFaced}
                    </span>
                    {getVarianceIcon(manualData.ballsFaced, aiAnalysis.ballsFaced)}
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Strike Rate:</span>
                  <div className="flex items-center space-x-2">
                    <span className={`text-2xl font-bold ${getVarianceColor(manualData.strikeRate, aiAnalysis.strikeRate)}`}>
                      {aiAnalysis.strikeRate}
                    </span>
                    {getVarianceIcon(manualData.strikeRate, aiAnalysis.strikeRate)}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Confidence Score */}
          <Card className="mb-8">
            <CardContent className="p-6">
              <div className="text-center">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Overall Confidence Score</h3>
                
                <div className="relative w-full bg-gray-200 rounded-full h-6 mb-4">
                  <div 
                    className={`absolute top-0 left-0 h-6 rounded-full bg-gradient-to-r ${getConfidenceColor(aiAnalysis.confidence)} transition-all duration-1000`}
                    style={{ width: `${aiAnalysis.confidence}%` }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-sm font-semibold text-white drop-shadow-lg">
                      {aiAnalysis.confidence}%
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-lg font-medium text-green-600">
                    {getConfidenceLabel(aiAnalysis.confidence)}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Variance Analysis */}
          <Card className="mb-8 border-yellow-200 bg-yellow-50">
            <CardContent className="p-6">
              <h4 className="font-semibold text-yellow-900 mb-3 flex items-center">
                <AlertTriangle className="h-5 w-5 mr-2" />
                Variance Analysis
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <div className="font-medium text-yellow-800">Runs Scored</div>
                  <div className="text-yellow-700">
                    Difference: {calculateDifference(manualData.runsScored, aiAnalysis.runsScored).diff} 
                    ({calculateDifference(manualData.runsScored, aiAnalysis.runsScored).percentage.toFixed(1)}%)
                  </div>
                </div>
                <div>
                  <div className="font-medium text-yellow-800">Balls Faced</div>
                  <div className="text-yellow-700">
                    Difference: {calculateDifference(manualData.ballsFaced, aiAnalysis.ballsFaced).diff}
                    ({calculateDifference(manualData.ballsFaced, aiAnalysis.ballsFaced).percentage.toFixed(1)}%)
                  </div>
                </div>
                <div>
                  <div className="font-medium text-yellow-800">Strike Rate</div>
                  <div className="text-yellow-700">
                    Difference: {calculateDifference(manualData.strikeRate, aiAnalysis.strikeRate).diff.toFixed(2)}
                    ({calculateDifference(manualData.strikeRate, aiAnalysis.strikeRate).percentage.toFixed(1)}%)
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            <Button 
              onClick={onAccept}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3"
              size="lg"
            >
              <CheckCircle className="h-5 w-5 mr-2" />
              Accept Data
            </Button>
            
            <Button 
              onClick={onFlag}
              variant="outline"
              className="border-yellow-500 text-yellow-700 hover:bg-yellow-50 px-6 py-3"
              size="lg"
            >
              <Flag className="h-5 w-5 mr-2" />
              Flag for Review
            </Button>
            
            <Button 
              onClick={onResubmit}
              variant="outline"
              className="border-blue-500 text-blue-700 hover:bg-blue-50 px-6 py-3"
              size="lg"
            >
              <RefreshCw className="h-5 w-5 mr-2" />
              Re-submit
            </Button>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
};