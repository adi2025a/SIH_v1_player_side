import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { X, FileText, CheckCircle } from 'lucide-react';

interface TechnicalComplaintProps {
  onClose: () => void;
}

export const TechnicalComplaint: React.FC<TechnicalComplaintProps> = ({ onClose }) => {
  const [category, setCategory] = useState('');
  const [priority, setPriority] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const categories = [
    'Application Performance',
    'Login Issues',
    'Data Sync Problems',
    'Video Recording Issues',
    'Profile Management',
    'Performance Analytics',
    'Mobile App Crashes',
    'Network Connectivity',
    'Other Technical Issues'
  ];

  const priorities = [
    'Low',
    'Medium', 
    'High',
    'Critical'
  ];

  const handleSubmit = async () => {
    if (!category || !priority || !description.trim()) {
      return;
    }

    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setLoading(false);
    setIsSubmitted(true);

    // Auto close after showing success
    setTimeout(() => {
      onClose();
    }, 2500);
  };

  if (isSubmitted) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg w-full max-w-md mx-4 p-8 text-center">
          <div className="mb-6">
            <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">Complaint Submitted Successfully!</h2>
            <p className="text-gray-600">
              Your technical complaint has been registered. Our support team will review it and respond within 24-48 hours.
            </p>
          </div>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-blue-800">
              <strong>Complaint ID:</strong> TC-{Date.now().toString().slice(-6)}
            </p>
            <p className="text-sm text-blue-800 mt-1">
              <strong>Status:</strong> Under Review
            </p>
          </div>

          <Button onClick={onClose} className="w-full">
            Back to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b bg-gray-50">
          <div className="flex items-center space-x-3">
            <FileText className="h-6 w-6 text-blue-600" />
            <h2 className="text-xl font-semibold text-gray-900">File Technical Complaint</h2>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="p-6 space-y-6">
          {/* Issue Category */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Issue Category</label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Description</label>
            <Textarea 
              placeholder="Describe the technical issue..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="min-h-32 resize-none"
            />
            <p className="text-xs text-gray-500">
              Please provide detailed information about the technical issue you're experiencing.
            </p>
          </div>

          {/* Priority */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Priority</label>
            <Select value={priority} onValueChange={setPriority}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select priority" />
              </SelectTrigger>
              <SelectContent>
                {priorities.map((p) => (
                  <SelectItem key={p} value={p}>
                    <div className="flex items-center space-x-2">
                      <div className={`w-2 h-2 rounded-full ${
                        p === 'Critical' ? 'bg-red-500' :
                        p === 'High' ? 'bg-orange-500' :
                        p === 'Medium' ? 'bg-yellow-500' : 'bg-green-500'
                      }`} />
                      <span>{p}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Information Notice */}
          <Card className="border-blue-200 bg-blue-50">
            <CardContent className="p-4">
              <h4 className="font-semibold text-blue-900 mb-2">Support Information</h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Technical complaints are reviewed within 24-48 hours</li>
                <li>• Critical issues are prioritized and addressed immediately</li>
                <li>• You will receive email updates on your complaint status</li>
                <li>• For urgent issues, contact: support@sportsministry.gov.in</li>
              </ul>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-4 pt-4">
            <Button 
              variant="outline" 
              onClick={onClose}
              disabled={loading}
            >
              Close
            </Button>
            <Button 
              onClick={handleSubmit}
              disabled={!category || !priority || !description.trim() || loading}
              className="bg-blue-600 hover:bg-blue-700"
            >
              {loading ? 'Submitting...' : 'Submit Complaint'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};