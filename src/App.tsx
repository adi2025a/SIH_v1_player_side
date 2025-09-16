import React, { useState } from 'react';
import { PhoneNumberInput } from './components/PhoneNumberInput';
import { OTPVerification } from './components/OTPVerification';
import { AadhaarVerification } from './components/AadhaarVerification';
import { FaceVerification } from './components/FaceVerification';
import { ProfileCompletion } from './components/ProfileCompletion';
import { PerformanceInput } from './components/PerformanceInput';
import { Dashboard } from './components/Dashboard';
import { VideoRecording } from './components/VideoRecording';
import { VideoAnalysis } from './components/VideoAnalysis';
import { DataValidation } from './components/DataValidation';
import { TechnicalComplaint } from './components/TechnicalComplaint';
import { AnonymousReport } from './components/AnonymousReport';
import { BudgetInfo } from './components/BudgetInfo';
import { TrackReports } from './components/TrackReports';
import { SportsFacilities } from './components/SportsFacilities';
import { Leaderboard } from './components/Leaderboard';
import { ActivitySelection } from './components/ActivitySelection';
import { PerformanceImprovementCommunity } from './components/PerformanceImprovementCommunity';
import { LanguageProvider } from './components/LanguageSelector';

type AuthStep = 'phone' | 'otp' | 'aadhaar' | 'face-verification' | 'profile' | 'performance' | 'dashboard' | 'activity-selection' | 'video-recording' | 'video-analysis' | 'data-validation' | 'technical-complaint' | 'anonymous-report' | 'budget-info' | 'track-reports' | 'sports-facilities' | 'leaderboard' | 'sports-community';

interface UserData {
  name: string;
  phoneNumber: string;
  verifiedAt: number;
  dateOfBirth?: string;
  gender?: string;
  weight?: number;
  height?: number;
  primarySport?: string;
  performanceData?: any;
}

export default function App() {
  const [currentStep, setCurrentStep] = useState<AuthStep>('phone');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [demoOtp, setDemoOtp] = useState<string>('');
  const [userData, setUserData] = useState<UserData | null>(null);
  const [videoBlob, setVideoBlob] = useState<Blob | null>(null);
  const [analysisData, setAnalysisData] = useState<any>(null);
  const [manualPerformanceData, setManualPerformanceData] = useState<any>(null);
  const [selectedActivity, setSelectedActivity] = useState<any>(null);

  const apiCall = async (endpoint: string, method: string = 'GET', body?: any) => {
    // Use demo mode for all API calls
    return await simulateApiCall(endpoint, method, body);
  };

  const simulateApiCall = async (endpoint: string, method: string, body?: any) => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));

    switch (endpoint) {
      case '/send-otp':
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        return { success: true, message: 'OTP sent successfully (Demo Mode)', demoOtp: otp };
      
      case '/verify-otp':
        return { success: true, message: 'OTP verified successfully (Demo Mode)' };
      
      case '/verify-aadhaar':
        return { 
          success: true, 
          message: 'Aadhaar verified successfully (Demo Mode)',
          userData: {
            name: body.name,
            phoneNumber: body.phoneNumber,
            verifiedAt: Date.now()
          }
        };
      
      case '/verify-face':
        return { 
          success: true, 
          message: 'Face verification completed successfully (Demo Mode)'
        };
      
      case '/complete-profile':
        return { 
          success: true, 
          message: 'Profile completed successfully (Demo Mode)',
          userData: body
        };
      
      case '/submit-performance':
        return { 
          success: true, 
          message: 'Performance data submitted successfully (Demo Mode)'
        };
      
      case '/resend-otp':
        const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
        return { success: true, message: 'New OTP sent successfully (Demo Mode)', demoOtp: newOtp };
      
      default:
        return { success: false, error: 'Endpoint not found' };
    }
  };

  const handlePhoneSubmit = async (phone: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await apiCall('/send-otp', 'POST', { phoneNumber: phone });
      
      if (response.success) {
        setPhoneNumber(phone);
        setDemoOtp(response.demoOtp || '');
        setCurrentStep('otp');
      } else {
        setError(response.error || 'Failed to send OTP');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleOTPSubmit = async (otp: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await apiCall('/verify-otp', 'POST', { phoneNumber, otp });
      
      if (response.success) {
        setCurrentStep('aadhaar');
      } else {
        setError(response.error || 'Invalid OTP');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'OTP verification failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleOTPResend = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await apiCall('/send-otp', 'POST', { phoneNumber });
      
      if (response.success) {
        setDemoOtp(response.demoOtp || '');
      } else {
        setError(response.error || 'Failed to resend OTP');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to resend OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleAadhaarSubmit = async (aadhaarNumber: string, name: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await apiCall('/verify-aadhaar', 'POST', { 
        phoneNumber, 
        aadhaarNumber, 
        name 
      });
      
      if (response.success) {
        setUserData(response.userData);
        setCurrentStep('face-verification');
      } else {
        setError(response.error || 'Aadhaar verification failed');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Aadhaar verification failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleProfileSubmit = async (profileData: any) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await apiCall('/complete-profile', 'POST', { 
        phoneNumber,
        ...profileData
      });
      
      if (response.success) {
        setUserData(prev => ({ ...prev, ...profileData }));
        setCurrentStep('performance');
      } else {
        setError(response.error || 'Profile completion failed');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Profile completion failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handlePerformanceSubmit = async (performanceData: any) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await apiCall('/submit-performance', 'POST', { 
        phoneNumber,
        performanceData
      });
      
      if (response.success) {
        setUserData(prev => ({ ...prev, performanceData }));
        setCurrentStep('dashboard');
      } else {
        setError(response.error || 'Performance submission failed');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Performance submission failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setCurrentStep('phone');
    setPhoneNumber('');
    setUserData(null);
    setDemoOtp('');
    setError(null);
    setVideoBlob(null);
    setAnalysisData(null);
    setManualPerformanceData(null);
    setSelectedActivity(null);
  };

  const handleRecordVideo = () => {
    setCurrentStep('activity-selection');
  };

  const handleTechnicalComplaint = () => {
    setCurrentStep('technical-complaint');
  };

  const handleAnonymousReport = () => {
    setCurrentStep('anonymous-report');
  };

  const handleViewBudget = () => {
    setCurrentStep('budget-info');
  };

  const handleTrackReports = () => {
    setCurrentStep('track-reports');
  };

  const handleSportsFacilities = () => {
    setCurrentStep('sports-facilities');
  };

  const handleLeaderboard = () => {
    setCurrentStep('leaderboard');
  };

  const handleSportsCommunity = () => {
    setCurrentStep('sports-community');
  };

  const handleCloseModal = () => {
    setCurrentStep('dashboard');
  };

  const handleActivitySelect = (activity: any) => {
    setSelectedActivity(activity);
    setCurrentStep('video-recording');
  };

  const handleActivityBack = () => {
    setCurrentStep('dashboard');
  };

  const handleRecordingComplete = (blob: Blob) => {
    console.log('Recording complete, moving to analysis');
    setVideoBlob(blob);
    setCurrentStep('video-analysis');
  };

  const handleAnalysisComplete = (data: any) => {
    console.log('Analysis complete, moving to validation with data:', data);
    setAnalysisData(data);
    // Get manual data from previous performance input
    const manual = userData?.performanceData || {
      runsScored: 88,
      ballsFaced: 44,
      strikeRate: 200
    };
    setManualPerformanceData(manual);
    setCurrentStep('data-validation');
  };

  const handleDataValidationAccept = () => {
    // Save the validated data
    setCurrentStep('dashboard');
  };

  const handleDataValidationFlag = () => {
    // Handle flagging for review
    alert('Data flagged for manual review by sports officials.');
    setCurrentStep('dashboard');
  };

  const handleDataValidationResubmit = () => {
    // Go back to recording
    setCurrentStep('video-recording');
  };

  const handleVideoClose = () => {
    setCurrentStep('dashboard');
  };

  const handleFaceVerificationSubmit = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await apiCall('/verify-face', 'POST', { phoneNumber });
      
      if (response.success) {
        setCurrentStep('profile');
      } else {
        setError(response.error || 'Face verification failed');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Face verification failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    setError(null);
    if (currentStep === 'otp') {
      setCurrentStep('phone');
    } else if (currentStep === 'aadhaar') {
      setCurrentStep('otp');
    } else if (currentStep === 'face-verification') {
      setCurrentStep('aadhaar');
    } else if (currentStep === 'profile') {
      setCurrentStep('face-verification');
    } else if (currentStep === 'performance') {
      setCurrentStep('profile');
    }
  };

  return (
    <LanguageProvider>
      <div className="app">
      {currentStep === 'phone' && (
        <PhoneNumberInput
          onSubmit={handlePhoneSubmit}
          loading={loading}
          error={error}
        />
      )}

      {currentStep === 'otp' && (
        <OTPVerification
          phoneNumber={phoneNumber}
          onSubmit={handleOTPSubmit}
          onBack={handleBack}
          onResend={handleOTPResend}
          loading={loading}
          error={error}
          demoOtp={demoOtp}
        />
      )}

      {currentStep === 'aadhaar' && (
        <AadhaarVerification
          phoneNumber={phoneNumber}
          onSubmit={handleAadhaarSubmit}
          onBack={handleBack}
          loading={loading}
          error={error}
        />
      )}

      {currentStep === 'face-verification' && userData && (
        <FaceVerification
          userName={userData.name}
          phoneNumber={phoneNumber}
          onSubmit={handleFaceVerificationSubmit}
          onBack={handleBack}
          loading={loading}
          error={error}
        />
      )}

      {currentStep === 'profile' && userData && (
        <ProfileCompletion
          initialName={userData.name}
          onSubmit={handleProfileSubmit}
          onBack={handleBack}
          loading={loading}
          error={error}
        />
      )}

      {currentStep === 'performance' && userData && (
        <PerformanceInput
          sport={userData.primarySport || 'General'}
          onSubmit={handlePerformanceSubmit}
          onBack={handleBack}
          loading={loading}
          error={error}
        />
      )}

      {currentStep === 'dashboard' && userData && (
        <Dashboard
          userData={userData}
          onLogout={handleLogout}
          onRecordVideo={handleRecordVideo}
          onTechnicalComplaint={handleTechnicalComplaint}
          onAnonymousReport={handleAnonymousReport}
          onViewBudget={handleViewBudget}
          onTrackReports={handleTrackReports}
          onSportsFacilities={handleSportsFacilities}
          onLeaderboard={handleLeaderboard}
          onSportsCommunity={handleSportsCommunity}
        />
      )}

      {currentStep === 'activity-selection' && (
        <ActivitySelection
          onActivitySelect={handleActivitySelect}
          onBack={handleActivityBack}
        />
      )}

      {currentStep === 'video-recording' && selectedActivity && (
        <VideoRecording
          selectedActivity={selectedActivity}
          onClose={handleVideoClose}
          onRecordingComplete={handleRecordingComplete}
        />
      )}

      {currentStep === 'video-analysis' && videoBlob && (
        <VideoAnalysis
          videoBlob={videoBlob}
          onAnalysisComplete={handleAnalysisComplete}
        />
      )}

      {currentStep === 'data-validation' && analysisData && manualPerformanceData && (
        <DataValidation
          manualData={manualPerformanceData}
          aiAnalysis={analysisData.aiAnalysis}
          onAccept={handleDataValidationAccept}
          onFlag={handleDataValidationFlag}
          onResubmit={handleDataValidationResubmit}
          onClose={handleVideoClose}
        />
      )}

      {currentStep === 'technical-complaint' && (
        <TechnicalComplaint
          onClose={handleCloseModal}
        />
      )}

      {currentStep === 'anonymous-report' && (
        <AnonymousReport
          onClose={handleCloseModal}
        />
      )}

      {currentStep === 'budget-info' && (
        <BudgetInfo
          onClose={handleCloseModal}
        />
      )}

      {currentStep === 'track-reports' && (
        <TrackReports
          onClose={handleCloseModal}
        />
      )}

      {currentStep === 'sports-facilities' && (
        <SportsFacilities
          onClose={handleCloseModal}
        />
      )}

      {currentStep === 'leaderboard' && (
        <Leaderboard
          onClose={handleCloseModal}
          userSport={userData?.primarySport}
        />
      )}

      {currentStep === 'sports-community' && (
        <PerformanceImprovementCommunity
          onClose={handleCloseModal}
        />
      )}
      </div>
    </LanguageProvider>
  );
}