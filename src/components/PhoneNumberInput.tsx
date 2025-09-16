import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Phone, Shield, Loader2 } from 'lucide-react';
import lakshyaLogo from 'figma:asset/36fb75903a838f0af1a1483d8f6c1d91ed546d46.png';
import { useLanguage } from './LanguageSelector';

interface PhoneNumberInputProps {
  onSubmit: (phoneNumber: string) => void;
  loading: boolean;
  error: string | null;
}

export const PhoneNumberInput: React.FC<PhoneNumberInputProps> = ({ onSubmit, loading, error }) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const { translate } = useLanguage();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneNumber.length === 10) {
      onSubmit(phoneNumber);
    }
  };

  const isValidPhone = phoneNumber.length === 10 && /^\d{10}$/.test(phoneNumber);

  return (
    <div 
      className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4 relative"
      style={{
        backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.1), rgba(79, 70, 229, 0.1)), url('https://images.unsplash.com/photo-1692106456322-e588464bb37b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBnb3Zlcm5tZW50JTIwYnVpbGRpbmclMjB0cmljb2xvciUyMHNwb3J0cyUyMG1pbmlzdHJ5fGVufDF8fHx8MTc1Nzg1MjcxMXww&ixlib=rb-4.1.0&q=80&w=1080')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <Card className="w-full max-w-md shadow-2xl bg-white/95 backdrop-blur-sm border-white/20">
        <CardHeader className="text-center pb-4">
          {/* LAKSHYA Logo */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <img
                src={lakshyaLogo}
                alt="LAKSHYA Sports Portal"
                className="w-20 h-20 object-contain"
              />
            </div>
          </div>
          
          <CardTitle className="text-2xl text-gray-800 font-semibold">{translate('Sports Athlete Portal')}</CardTitle>
          <CardDescription className="text-gray-600 mt-2">
            {translate('Government of India')} - {translate('Ministry of Youth Affairs and Sports')}
          </CardDescription>
          <div className="w-16 h-1 bg-gradient-to-r from-orange-500 to-green-500 mx-auto mt-3 rounded-full"></div>
        </CardHeader>
        
        <CardContent className="pt-2">
          <div className="mb-6 p-4 bg-blue-50 border-l-4 border-blue-500 rounded-r-md">
            <div className="flex items-center">
              <Shield className="h-5 w-5 text-blue-600 mr-2" />
              <p className="text-sm text-blue-800">Secure authentication for sports registration</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="phone" className="text-sm font-medium text-gray-700">
                {translate('Phone Number')} <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="phone"
                  type="tel"
                  placeholder={translate('Enter phone number')}
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  className="pl-10 h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  maxLength={10}
                  disabled={loading}
                />
              </div>
              {phoneNumber && !isValidPhone && (
                <p className="text-sm text-red-600">Please enter a valid 10-digit mobile number</p>
              )}
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-md p-3">
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            <Button 
              type="submit" 
              className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-medium" 
              disabled={!isValidPhone || loading}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Sending OTP...
                </>
              ) : (
                translate('Send OTP')
              )}
            </Button>
          </form>

          <div className="mt-6 text-center border-t pt-4">
            <p className="text-xs text-gray-500">
              By proceeding, you agree to the Sports Athlete Portal's{' '}
              <span className="text-blue-600 cursor-pointer hover:underline">terms and conditions</span>
            </p>
            <p className="text-xs text-gray-400 mt-1">
              Secured by Digital India Initiative
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};