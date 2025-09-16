import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Input } from './ui/input';
import { X, Shield, CheckCircle, AlertTriangle } from 'lucide-react';

interface AnonymousReportProps {
  onClose: () => void;
}

export const AnonymousReport: React.FC<AnonymousReportProps> = ({ onClose }) => {
  const [reportType, setReportType] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const reportTypes = [
    'Corruption in Sports Administration',
    'Bribery in Player Selection',
    'Match Fixing',
    'Illegal Betting',
    'Misuse of Sports Funds',
    'Favoritism in Team Selection',
    'Fake Performance Enhancement',
    'Equipment Procurement Scam',
    'Training Program Fraud',
    'Other Misconduct'
  ];

  const handleSubmit = async () => {
    if (!reportType || !description.trim()) {
      return;
    }

    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setLoading(false);
    setIsSubmitted(true);

    // Auto close after showing success
    setTimeout(() => {
      onClose();
    }, 3000);
  };

  if (isSubmitted) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg w-full max-w-md mx-4 p-8 text-center">
          <div className="mb-6">
            <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">Report Registered Successfully!</h2>
            <p className="text-gray-600">
              Your anonymous report has been securely submitted to the Anti-Corruption Unit. Your identity is fully protected.
            </p>
          </div>
          
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-green-800">
              <strong>Reference ID:</strong> AR-{Date.now().toString().slice(-8)}
            </p>
            <p className="text-sm text-green-800 mt-1">
              <strong>Status:</strong> Under Investigation
            </p>
            <p className="text-xs text-green-700 mt-2">
              Save this reference ID for future inquiries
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
            <Shield className="h-6 w-6 text-red-600" />
            <h2 className="text-xl font-semibold text-gray-900">Anonymous Report</h2>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="p-6 space-y-6">
          {/* Privacy Notice */}
          <Card className="border-green-200 bg-green-50">
            <CardContent className="p-4">
              <div className="flex items-start space-x-3">
                <Shield className="h-5 w-5 text-green-600 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-green-900 mb-1">Your Identity is Protected</h4>
                  <p className="text-sm text-green-800">
                    Report any misconduct, corruption, or unfair practices anonymously. Your identity will 
                    be protected and no personal information will be shared.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Report Type */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Report Type</label>
            <Select value={reportType} onValueChange={setReportType}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                {reportTypes.map((type) => (
                  <SelectItem key={type} value={type}>{type}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Description</label>
            <Textarea 
              placeholder="Describe the incident (do not include your personal information)..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="min-h-36 resize-none"
            />
            <p className="text-xs text-gray-500">
              Provide as much detail as possible without revealing your identity. Include dates, locations, and people involved if known.
            </p>
          </div>

          {/* Location/Region */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Location/Region</label>
            <Input 
              placeholder="General location (optional)"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
            <p className="text-xs text-gray-500">
              General area where the incident occurred (e.g., "Delhi", "Mumbai Stadium", "Regional Training Center")
            </p>
          </div>

          {/* Warning Notice */}
          <Card className="border-amber-200 bg-amber-50">
            <CardContent className="p-4">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="h-5 w-5 text-amber-600 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-amber-900 mb-1">Important Guidelines</h4>
                  <ul className="text-sm text-amber-800 space-y-1">
                    <li>• Only report genuine cases of misconduct or corruption</li>
                    <li>• False reports may lead to legal consequences</li>
                    <li>• Do not include any personal identifying information</li>
                    <li>• Serious cases are forwarded to law enforcement agencies</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="border-blue-200 bg-blue-50">
            <CardContent className="p-4">
              <h4 className="font-semibold text-blue-900 mb-2">Anti-Corruption Helpline</h4>
              <div className="text-sm text-blue-800 space-y-1">
                <p><strong>Phone:</strong> 1800-XXX-XXXX (Toll Free)</p>
                <p><strong>Email:</strong> anticorruption@sportsministry.gov.in</p>
                <p><strong>Available:</strong> 24/7 for urgent cases</p>
              </div>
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
              disabled={!reportType || !description.trim() || loading}
              className="bg-red-600 hover:bg-red-700"
            >
              {loading ? 'Submitting Report...' : 'Submit Report'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};