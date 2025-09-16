import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { CreditCard, ArrowLeft, Loader2, User, Phone, CheckCircle, Shield } from 'lucide-react';
import lakshyaLogo from 'figma:asset/36fb75903a838f0af1a1483d8f6c1d91ed546d46.png';
import { useLanguage } from './LanguageSelector';

interface AadhaarVerificationProps {
  phoneNumber: string;
  onSubmit: (aadhaarNumber: string, name: string) => void;
  onBack: () => void;
  loading: boolean;
  error: string | null;
}

export const AadhaarVerification: React.FC<AadhaarVerificationProps> = ({ 
  phoneNumber, 
  onSubmit, 
  onBack, 
  loading, 
  error 
}) => {
  const [aadhaarNumber, setAadhaarNumber] = useState('');
  const { translate } = useLanguage();
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isValidAadhaar && name.trim()) {
      onSubmit(aadhaarNumber, name.trim());
    }
  };

  const formatAadhaar = (value: string) => {
    // Remove all non-digits and add spaces
    const digits = value.replace(/\D/g, '');
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  const handleAadhaarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 12);
    setAadhaarNumber(value);
  };

  const isValidAadhaar = aadhaarNumber.length === 12 && /^\d{12}$/.test(aadhaarNumber);
  const isValidName = name.trim().length >= 2;

  return (
    <div 
      className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4 relative"
      style={{
        backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.1), rgba(79, 70, 229, 0.1)), url('https://images.unsplash.com/photo-1667918135450-e8f2c1abd480?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBmbGFnJTIwdHJpY29sb3IlMjBzcG9ydHMlMjBhY2hpZXZlbWVudCUyMG1lZGFsfGVufDF8fHx8MTc1Nzg1MjcyMHww&ixlib=rb-4.1.0&q=80&w=1080')`,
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
          
          <CardTitle className="text-2xl text-gray-800 font-semibold">{translate('Aadhaar Verification')}</CardTitle>
          <CardDescription className="text-gray-600 mt-2">
            {translate('Verify your identity with Aadhaar')}
          </CardDescription>
          <div className="w-16 h-1 bg-gradient-to-r from-orange-500 to-green-500 mx-auto mt-3 rounded-full"></div>
        </CardHeader>
        
        <CardContent className="pt-2">
          {/* Phone Verification Status */}
          <div className="mb-6 p-4 bg-green-50 border-l-4 border-green-500 rounded-r-md">
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
              <div>
                <p className="text-sm text-green-800 font-medium">Phone Verified</p>
                <p className="text-sm text-green-700">+91 {phoneNumber}</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium text-gray-700">
                {translate('Full Name')} <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="name"
                  type="text"
                  placeholder={translate('Enter your full name')}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="pl-10 h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  disabled={loading}
                />
              </div>
              {name && !isValidName && (
                <p className="text-sm text-red-600">Name must be at least 2 characters long</p>
              )}
            </div>

            <div className="space-y-2">
              <label htmlFor="aadhaar" className="text-sm font-medium text-gray-700">
                {translate('Aadhaar Number')} <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <CreditCard className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="aadhaar"
                  type="text"
                  placeholder={translate('Enter 12-digit Aadhaar number')}
                  value={formatAadhaar(aadhaarNumber)}
                  onChange={handleAadhaarChange}
                  className="pl-10 h-12 tracking-widest font-mono border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  maxLength={14} // 12 digits + 2 spaces
                  disabled={loading}
                />
              </div>
              {aadhaarNumber && !isValidAadhaar && (
                <p className="text-sm text-red-600">Please enter a valid 12-digit Aadhaar number</p>
              )}
            </div>

            {error && (
              <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-r-md">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            <Button 
              type="submit" 
              className="w-full h-12 bg-orange-600 hover:bg-orange-700 text-white font-medium" 
              disabled={!isValidAadhaar || !isValidName || loading}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Verifying Aadhaar...
                </>
              ) : (
                translate('Verify Aadhaar')
              )}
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
              {translate('Back')}
            </Button>
          </div>

          <div className="mt-6 p-4 bg-blue-50 border-l-4 border-blue-500 rounded-r-md">
            <div className="flex items-center">
              <Shield className="h-5 w-5 text-blue-600 mr-2" />
              <div>
                <p className="text-sm text-blue-800 font-medium">Security Notice</p>
                <p className="text-sm text-blue-700">Your Aadhaar information is encrypted and secure</p>
              </div>
            </div>
          </div>

          <div className="mt-4 text-center border-t pt-4">
            <p className="text-xs text-gray-400">
              Sports Athlete Portal - Secured by Digital India Initiative
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Demo Aadhaar: <span className="font-mono">1234 5678 9012</span>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};