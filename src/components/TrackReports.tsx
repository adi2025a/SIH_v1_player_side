import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { X, Search, Shield, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

interface TrackReportsProps {
  onClose: () => void;
}

interface AnonymousReport {
  id: string;
  title: string;
  submittedDate: string;
  lastUpdated: string;
  status: 'Resolved' | 'Under Investigation' | 'In Progress' | 'Closed';
  progress: number;
  priority: 'High Priority' | 'Medium Priority' | 'Low Priority';
  estimatedResolution: string;
  statusColor: string;
  priorityColor: string;
}

export const TrackReports: React.FC<TrackReportsProps> = ({ onClose }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllReports, setShowAllReports] = useState(false);

  const sampleReports: AnonymousReport[] = [
    {
      id: 'AN-2025-1001',
      title: 'Fund Misappropriation',
      submittedDate: '15 Aug 2025',
      lastUpdated: '05 Sept 2025',
      status: 'Resolved',
      progress: 100,
      priority: 'High Priority',
      estimatedResolution: 'Completed',
      statusColor: 'bg-green-500',
      priorityColor: 'bg-red-500'
    },
    {
      id: 'AN-2025-1002',
      title: 'Bribery in Selection Process',
      submittedDate: '01 Sept 2025',
      lastUpdated: '09 Sept 2025',
      status: 'Under Investigation',
      progress: 40,
      priority: 'High Priority',
      estimatedResolution: 'Expected by 20 Sept 2025',
      statusColor: 'bg-orange-500',
      priorityColor: 'bg-red-500'
    },
    {
      id: 'AN-2025-1003',
      title: 'Equipment Procurement Irregularities',
      submittedDate: '28 Aug 2025',
      lastUpdated: '08 Sept 2025',
      status: 'In Progress',
      progress: 65,
      priority: 'Medium Priority',
      estimatedResolution: 'Expected by 15 Sept 2025',
      statusColor: 'bg-blue-500',
      priorityColor: 'bg-yellow-500'
    },
    {
      id: 'AN-2025-0987',
      title: 'Match Fixing Allegations',
      submittedDate: '20 Aug 2025',
      lastUpdated: '02 Sept 2025',
      status: 'Resolved',
      progress: 100,
      priority: 'High Priority',
      estimatedResolution: 'Completed',
      statusColor: 'bg-green-500',
      priorityColor: 'bg-red-500'
    },
    {
      id: 'AN-2025-0965',
      title: 'Training Facility Mismanagement',
      submittedDate: '12 Aug 2025',
      lastUpdated: '07 Sept 2025',
      status: 'Closed',
      progress: 100,
      priority: 'Low Priority',
      estimatedResolution: 'Closed - Insufficient Evidence',
      statusColor: 'bg-gray-500',
      priorityColor: 'bg-green-500'
    }
  ];

  const filteredReports = sampleReports.filter(report => 
    report.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    report.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const displayedReports = showAllReports ? filteredReports : filteredReports.slice(0, 3);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Resolved':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'Under Investigation':
        return <AlertTriangle className="h-4 w-4 text-orange-600" />;
      case 'In Progress':
        return <Clock className="h-4 w-4 text-blue-600" />;
      case 'Closed':
        return <X className="h-4 w-4 text-gray-600" />;
      default:
        return <Clock className="h-4 w-4 text-gray-600" />;
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-4xl mx-4 max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b bg-gray-50">
          <div className="flex items-center space-x-3">
            <Shield className="h-6 w-6 text-red-600" />
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Track Anonymous Reports</h2>
              <p className="text-sm text-gray-600">Monitor the status of your submitted anonymous reports</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="p-6 flex-1 overflow-y-auto">
          {/* Search Section */}
          <div className="mb-6">
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Enter tracking ID (e.g. AN-2025-1001)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-gray-50"
              />
            </div>
            <Button 
              variant="outline" 
              onClick={() => setShowAllReports(!showAllReports)}
              className="mb-4"
            >
              {showAllReports ? 'Show Recent Reports' : 'Show All My Reports'}
            </Button>
          </div>

          {/* Demo Notice */}
          <Card className="border-orange-200 bg-orange-50 mb-6">
            <CardContent className="p-4">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="h-5 w-5 text-orange-600 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-orange-900 mb-1">Sample Reports (Demo Data)</h4>
                  <p className="text-sm text-orange-800">
                    These are demonstration reports showing the tracking system functionality. 
                    Your actual submitted reports will appear here with real-time status updates.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Reports List */}
          <div className="space-y-4">
            {displayedReports.map((report) => (
              <Card key={report.id} className="border-2 hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  {/* Report Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="font-semibold text-lg text-gray-900">{report.id}</h3>
                        <Badge className={`${report.statusColor} text-white`}>
                          {report.status}
                        </Badge>
                      </div>
                      <h4 className="font-medium text-gray-800 mb-2">{report.title}</h4>
                    </div>
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(report.status)}
                      <Badge className={`${report.priorityColor} text-white text-xs`}>
                        {report.priority}
                      </Badge>
                    </div>
                  </div>

                  {/* Report Details */}
                  <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                    <div>
                      <span className="text-gray-600">Submitted:</span>
                      <span className="ml-2 font-medium">{report.submittedDate}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Last Updated:</span>
                      <span className="ml-2 font-medium">{report.lastUpdated}</span>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  {report.status !== 'Closed' && (
                    <div className="mb-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-gray-600">Investigation Progress</span>
                        <span className="text-sm font-medium">{report.progress}%</span>
                      </div>
                      <Progress value={report.progress} className="h-2" />
                    </div>
                  )}

                  {/* Estimated Resolution */}
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Estimated Resolution:</span>
                      <span className="text-sm font-medium text-gray-800">{report.estimatedResolution}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredReports.length === 0 && (
            <div className="text-center py-12">
              <Shield className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No reports found</h3>
              <p className="text-gray-600">
                {searchQuery ? 
                  'Try adjusting your search criteria.' : 
                  'You haven\'t submitted any anonymous reports yet.'
                }
              </p>
            </div>
          )}

          {/* Contact Information */}
          <Card className="border-blue-200 bg-blue-50 mt-6">
            <CardContent className="p-4">
              <h4 className="font-semibold text-blue-900 mb-2">Need Help?</h4>
              <div className="text-sm text-blue-800 space-y-1">
                <p><strong>Anti-Corruption Helpline:</strong> 1800-XXX-XXXX</p>
                <p><strong>Email:</strong> track.reports@sportsministry.gov.in</p>
                <p><strong>Working Hours:</strong> 24/7 for urgent matters</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="p-6 border-t bg-gray-50">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-600">
              All reports are handled confidentially by the Anti-Corruption Unit
            </p>
            <Button onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};