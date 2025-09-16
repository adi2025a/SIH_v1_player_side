import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Activity, Loader2, ArrowLeft } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface PerformanceInputProps {
  sport: string;
  onSubmit: (performanceData: any) => void;
  onBack: () => void;
  loading: boolean;
  error: string | null;
}

export const PerformanceInput: React.FC<PerformanceInputProps> = ({ 
  sport, 
  onSubmit, 
  onBack, 
  loading, 
  error 
}) => {
  const [performanceData, setPerformanceData] = useState<any>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const hasValidData = Object.values(performanceData).some(value => 
      value !== '' && value !== null && value !== undefined && value !== 0
    );
    if (hasValidData) {
      onSubmit(performanceData);
    }
  };

  const handleInputChange = (field: string, value: string | number) => {
    setPerformanceData((prev: any) => ({ ...prev, [field]: value }));
  };

  const getPerformanceFields = () => {
    switch (sport.toLowerCase()) {
      case 'cricket':
        return [
          { key: 'runsScored', label: 'Runs Scored', type: 'number', placeholder: '85' },
          { key: 'ballsFaced', label: 'Balls Faced', type: 'number', placeholder: '65' },
          { key: 'strikeRate', label: 'Strike Rate', type: 'number', step: '0.01', placeholder: '130.77' },
          { key: 'wicketsTaken', label: 'Wickets Taken', type: 'number', placeholder: '3' },
          { key: 'oversBowled', label: 'Overs Bowled', type: 'number', step: '0.1', placeholder: '10.0' }
        ];
      case 'football':
        return [
          { key: 'goalsScored', label: 'Goals Scored', type: 'number', placeholder: '2' },
          { key: 'assists', label: 'Assists', type: 'number', placeholder: '1' },
          { key: 'passAccuracy', label: 'Pass Accuracy (%)', type: 'number', step: '0.1', placeholder: '85.5' },
          { key: 'distanceCovered', label: 'Distance Covered (km)', type: 'number', step: '0.1', placeholder: '11.2' },
          { key: 'saves', label: 'Saves (Goalkeeper)', type: 'number', placeholder: '5' }
        ];
      case 'basketball':
        return [
          { key: 'pointsScored', label: 'Points Scored', type: 'number', placeholder: '24' },
          { key: 'rebounds', label: 'Rebounds', type: 'number', placeholder: '8' },
          { key: 'assists', label: 'Assists', type: 'number', placeholder: '6' },
          { key: 'fieldGoalPercentage', label: 'Field Goal %', type: 'number', step: '0.1', placeholder: '45.5' },
          { key: 'minutesPlayed', label: 'Minutes Played', type: 'number', placeholder: '32' }
        ];
      case 'swimming':
        return [
          { key: 'eventDistance', label: 'Event Distance (m)', type: 'number', placeholder: '100' },
          { key: 'timeTaken', label: 'Time Taken (seconds)', type: 'number', step: '0.01', placeholder: '58.45' },
          { key: 'strokeType', label: 'Stroke Type', type: 'text', placeholder: 'Freestyle' },
          { key: 'lapsCompleted', label: 'Laps Completed', type: 'number', placeholder: '4' }
        ];
      case 'athletics':
      case 'running':
        return [
          { key: 'eventDistance', label: 'Event Distance (m)', type: 'number', placeholder: '1500' },
          { key: 'timeTaken', label: 'Time Taken (mm:ss)', type: 'text', placeholder: '4:15' },
          { key: 'personalBest', label: 'Personal Best (mm:ss)', type: 'text', placeholder: '4:10' },
          { key: 'eventType', label: 'Event Type', type: 'text', placeholder: 'Track/Road/Cross Country' }
        ];
      case 'badminton':
      case 'tennis':
        return [
          { key: 'matchesWon', label: 'Matches Won', type: 'number', placeholder: '2' },
          { key: 'matchesLost', label: 'Matches Lost', type: 'number', placeholder: '1' },
          { key: 'setsWon', label: 'Sets Won', type: 'number', placeholder: '4' },
          { key: 'setsLost', label: 'Sets Lost', type: 'number', placeholder: '2' },
          { key: 'winnerShots', label: 'Winner Shots', type: 'number', placeholder: '25' }
        ];
      case 'weightlifting':
        return [
          { key: 'snatchWeight', label: 'Snatch (kg)', type: 'number', placeholder: '85' },
          { key: 'cleanJerkWeight', label: 'Clean & Jerk (kg)', type: 'number', placeholder: '105' },
          { key: 'totalWeight', label: 'Total Weight (kg)', type: 'number', placeholder: '190' },
          { key: 'bodyweightCategory', label: 'Bodyweight Category', type: 'text', placeholder: '73kg' }
        ];
      default:
        return [
          { key: 'performanceScore', label: 'Performance Score', type: 'number', placeholder: '85' },
          { key: 'timeSpent', label: 'Training Time (minutes)', type: 'number', placeholder: '120' },
          { key: 'skillLevel', label: 'Skill Level (1-10)', type: 'number', min: '1', max: '10', placeholder: '7' },
          { key: 'notes', label: 'Performance Notes', type: 'text', placeholder: 'Good session today' }
        ];
    }
  };

  const fields = getPerformanceFields();
  const hasValidData = Object.values(performanceData).some(value => 
    value !== '' && value !== null && value !== undefined && value !== 0
  );

  return (
    <div 
      className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4 relative"
      style={{
        backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.1), rgba(79, 70, 229, 0.1)), url('https://images.unsplash.com/photo-1698306642516-9841228dcff3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjB0ZWNobm9sb2d5JTIwZGFzaGJvYXJkJTIwYW5hbHl0aWNzJTIwbW9uaXRvcnxlbnwxfHx8fDE3NTc4NTI3NjV8MA&ixlib=rb-4.1.0&q=80&w=1080')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <Card className="w-full max-w-md shadow-2xl bg-white/95 backdrop-blur-sm border-white/20">
        <CardHeader className="text-center pb-4">
          <div className="flex justify-center mb-4">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1739460677746-7aec1b70a3f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3Zlcm5tZW50JTIwaW5kaWElMjBsb2dvJTIwZW1ibGVtfGVufDF8fHx8MTc1NzUwNjI3M3ww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Government of India Emblem"
              className="w-14 h-14 object-contain"
            />
          </div>
          
          <CardTitle className="text-2xl text-gray-800 font-semibold">Record Performance Manually</CardTitle>
          <CardDescription className="text-gray-600 mt-2">
            Enter your {sport} performance data
          </CardDescription>
          <div className="w-16 h-1 bg-gradient-to-r from-orange-500 to-green-500 mx-auto mt-3 rounded-full"></div>
        </CardHeader>
        
        <CardContent className="pt-2">
          <form onSubmit={handleSubmit} className="space-y-4">
            {fields.map((field) => (
              <div key={field.key} className="space-y-2">
                <label htmlFor={field.key} className="text-sm font-medium text-gray-700">
                  {field.label}
                </label>
                <Input
                  id={field.key}
                  type={field.type}
                  placeholder={field.placeholder}
                  value={performanceData[field.key] || ''}
                  onChange={(e) => handleInputChange(field.key, field.type === 'number' ? parseFloat(e.target.value) || 0 : e.target.value)}
                  className="h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  disabled={loading}
                  step={field.step}
                  min={field.min}
                  max={field.max}
                />
              </div>
            ))}

            {error && (
              <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-r-md">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            <Button 
              type="submit" 
              className="w-full h-12 bg-green-600 hover:bg-green-700 text-white font-medium" 
              disabled={!hasValidData || loading}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Submitting Performance...
                </>
              ) : (
                'Submit Performance Data'
              )}
            </Button>

            <Button 
              type="button"
              variant="outline" 
              className="w-full h-12 border-gray-300 text-gray-700 hover:bg-gray-50" 
              onClick={() => onSubmit({})}
              disabled={loading}
            >
              Skip Performance Entry
            </Button>
          </form>

          <div className="mt-6 flex justify-center">
            <Button 
              variant="ghost" 
              onClick={onBack}
              className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
              disabled={loading}
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Profile
            </Button>
          </div>

          <div className="mt-4 text-center border-t pt-4">
            <p className="text-xs text-gray-400">
              Secured by Digital India Initiative
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};