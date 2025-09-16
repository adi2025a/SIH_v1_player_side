import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { ArrowLeft } from 'lucide-react';

interface ActivitySelectionProps {
  onActivitySelect: (activity: ActivityType) => void;
  onBack: () => void;
}

interface ActivityType {
  id: string;
  name: string;
  description: string;
  metrics: string[];
  duration: string;
  icon: string;
}

export const ActivitySelection: React.FC<ActivitySelectionProps> = ({ onActivitySelect, onBack }) => {
  const activities: ActivityType[] = [
    {
      id: 'running',
      name: 'Running',
      description: 'Track your running performance and form analysis',
      metrics: ['Speed', 'Form', 'Stride Length', 'Cadence'],
      duration: '30 seconds',
      icon: '🏃'
    },
    {
      id: 'situps',
      name: 'Sit-ups',
      description: 'Record your sit-up count and technique assessment',
      metrics: ['Repetitions', 'Form', 'Speed', 'Range of Motion'],
      duration: '60 seconds',
      icon: '💪'
    },
    {
      id: 'jumping',
      name: 'Jumping',
      description: 'Measure your jump height and form evaluation',
      metrics: ['Jump Height', 'Form', 'Landing', 'Explosiveness'],
      duration: '30 seconds',
      icon: '🤸'
    },
    {
      id: 'pushups',
      name: 'Push-ups',
      description: 'Count push-ups and analyze your technique',
      metrics: ['Repetitions', 'Form', 'Speed', 'Range of Motion'],
      duration: '60 seconds',
      icon: '🤲'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Government Header */}
      <div className="bg-white border-b-2 border-orange-500 shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="text-4xl">🇮🇳</div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Government of India</h1>
                <p className="text-blue-600 font-medium">Ministry of Youth Affairs and Sports</p>
              </div>
            </div>
            <Button 
              variant="outline" 
              onClick={onBack}
              className="border-blue-600 text-blue-600 hover:bg-blue-50"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-8">
        {/* Page Title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
              <div className="text-2xl">🎯</div>
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Select Athletic Activity</h2>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Choose the athletic activity you want to record and analyze. Our AI-powered system will provide detailed performance metrics.
          </p>
        </div>

        {/* Activity Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 max-w-6xl mx-auto mb-8">
          {activities.map((activity) => (
            <Card 
              key={activity.id} 
              className="border-2 border-gray-200 hover:border-blue-500 hover:shadow-lg transition-all duration-200 cursor-pointer group bg-white"
              onClick={() => onActivitySelect(activity)}
            >
              <CardContent className="p-6">
                {/* Activity Icon */}
                <div className="bg-gradient-to-br from-blue-50 to-orange-50 rounded-lg p-8 mb-4 flex items-center justify-center group-hover:from-blue-100 group-hover:to-orange-100 transition-colors">
                  <div className="text-6xl">{activity.icon}</div>
                </div>

                {/* Activity Info */}
                <div className="mb-4">
                  <h3 className="font-bold text-lg text-gray-900 mb-2">{activity.name}</h3>
                  <p className="text-sm text-gray-600 mb-4">{activity.description}</p>
                </div>

                {/* Metrics */}
                <div className="mb-4">
                  <p className="text-xs font-medium text-gray-700 mb-2">Analyzed Metrics:</p>
                  <div className="flex flex-wrap gap-1">
                    {activity.metrics.map((metric, index) => (
                      <span 
                        key={index}
                        className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full font-medium"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Duration */}
                <div className="mb-4">
                  <p className="text-sm text-orange-600 font-medium">⏱️ Duration: {activity.duration}</p>
                </div>

                {/* Select Button */}
                <Button 
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-medium"
                  onClick={(e) => {
                    e.stopPropagation();
                    onActivitySelect(activity);
                  }}
                >
                  Select Activity
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Instructions */}
        <Card className="border-2 border-green-200 bg-green-50 max-w-4xl mx-auto">
          <CardContent className="p-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">ℹ️</span>
              </div>
              <h3 className="text-xl font-bold text-green-900">Recording Instructions</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-bold text-green-800 mb-3 flex items-center">
                  <span className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center text-white text-sm mr-2">1</span>
                  Before Recording:
                </h4>
                <ul className="space-y-2 text-green-700">
                  <li className="flex items-start space-x-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span>Ensure good lighting conditions</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span>Position camera at appropriate distance</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span>Wear appropriate athletic clothing</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span>Clear the recording area of obstacles</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-green-800 mb-3 flex items-center">
                  <span className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center text-white text-sm mr-2">2</span>
                  During Recording:
                </h4>
                <ul className="space-y-2 text-green-700">
                  <li className="flex items-start space-x-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span>Stay within camera frame</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span>Perform activity with proper form</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span>Complete the full duration</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span>AI will analyze your performance in real-time</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};