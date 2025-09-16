import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { MessageSquare, ArrowLeft, Loader2, Clock, Shield } from 'lucide-react';
import lakshyaLogo from 'figma:asset/36fb75903a838f0af1a1483d8f6c1d91ed546d46.png';
import { useLanguage } from './LanguageSelector';

interface OTPVerificationProps {
  phoneNumber: string;
  onSubmit: (otp: string) => void;
  onBack: () => void;
  onResend: () => void;
  loading: boolean;
  error: string | null;
  demoOtp?: string;
}

export const OTPVerification: React.FC<OTPVerificationProps> = ({ 
  phoneNumber, 
  onSubmit, 
  onBack, 
  onResend, 
  loading, 
  error,
  demoOtp 
}) => {
  const [otp, setOtp] = useState('');
  const { translate } = useLanguage();
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [timeLeft]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length === 6) {
      onSubmit(otp);
    }
  };

  const handleResend = () => {
    setTimeLeft(300);
    setCanResend(false);
    setOtp('');
    onResend();
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const isValidOtp = otp.length === 6 && /^\d{6}$/.test(otp);

  return (
    <div 
      className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4 relative"
      style={{
        backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.1), rgba(79, 70, 229, 0.1)), url('https://images.unsplash.com/photo-1569653402334-2e98fbaa80ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBnb3Zlcm5tZW50JTIwb2ZmaWNlJTIwZGlnaXRhbCUyMGluZGlhJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NTc4NTI3MjN8MA&ixlib=rb-4.1.0&q=80&w=1080')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <Card className="w-full max-w-md shadow-2xl bg-white/95 backdrop-blur-sm border-white/20">
        <CardHeader className="text-center pb-4">
          {/* LAKSHYA Logo */}
          <div className="flex justify-center mb-4">
            <img
              src={lakshyaLogo}
              alt="LAKSHYA Sports Portal"
              className="w-16 h-16 object-contain"
            />
          </div>
          
          <CardTitle className="text-2xl text-gray-800 font-semibold">{translate('Verify OTP')}</CardTitle>
          <CardDescription className="text-gray-600 mt-2">
            {translate('Enter the 6-digit OTP sent to')} +91 {phoneNumber}
          </CardDescription>
          <div className="w-16 h-1 bg-gradient-to-r from-orange-500 to-green-500 mx-auto mt-3 rounded-full"></div>
        </CardHeader>
        
        <CardContent className="pt-2">
          {demoOtp && (
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6 rounded-r-md">
              <div className="flex items-center">
                <Shield className="h-5 w-5 text-yellow-600 mr-2" />
                <div>
                  <p className="text-sm text-yellow-800 font-medium">Demo Mode</p>
                  <p className="text-sm text-yellow-700">OTP: <span className="font-mono font-bold">{demoOtp}</span></p>
                </div>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-3">
              <label htmlFor="otp" className="text-sm font-medium text-gray-700 block">
                {translate('Enter OTP')} <span className="text-red-500">*</span>
              </label>
              <Input
                id="otp"
                type="tel"
                placeholder="000000"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                className="text-center text-2xl tracking-[0.5em] h-14 border-2 border-gray-300 focus:border-blue-500 focus:ring-blue-500 font-mono"
                maxLength={6}
                disabled={loading}
              />
              {otp && !isValidOtp && (
                <p className="text-sm text-red-600">Please enter a valid 6-digit OTP</p>
              )}
            </div>

            <div className="flex items-center justify-center space-x-2 text-sm py-2">
              <Clock className="h-4 w-4 text-gray-500" />
              <span className={`${timeLeft <= 60 ? 'text-red-600' : 'text-gray-600'}`}>
                {timeLeft > 0 ? (
                  `OTP expires in ${formatTime(timeLeft)}`
                ) : (
                  'OTP expired'
                )}
              </span>
            </div>

            {error && (
              <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-r-md">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            <div className="space-y-3">
              <Button 
                type="submit" 
                className="w-full h-12 bg-green-600 hover:bg-green-700 text-white font-medium" 
                disabled={!isValidOtp || loading || timeLeft === 0}
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Verifying...
                  </>
                ) : (
                  translate('Verify OTP')
                )}
              </Button>

              <Button 
                type="button" 
                variant="outline" 
                className="w-full h-12 border-gray-300 text-gray-700 hover:bg-gray-50" 
                onClick={handleResend}
                disabled={!canResend || loading}
              >
                {canResend ? translate('Resend OTP') : `Resend in ${formatTime(timeLeft)}`}
              </Button>
            </div>
          </form>

          <div className="mt-6 flex justify-center">
            <Button 
              variant="ghost" 
              onClick={onBack}
              className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
              disabled={loading}
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              {translate('Back')}
            </Button>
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