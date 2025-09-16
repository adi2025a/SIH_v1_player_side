import React, { useState, useContext, createContext } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Globe, Check, ChevronDown } from 'lucide-react';

export interface Language {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
}

export const languages: Language[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिंदी', flag: '🇮🇳' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', flag: '🇮🇳' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी', flag: '🇮🇳' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', flag: '🇮🇳' },
];

// Language Context
interface LanguageContextType {
  currentLanguage: Language;
  setLanguage: (language: Language) => void;
  translate: (text: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

// Comprehensive Translation dictionary
const translations: Record<string, Record<string, string>> = {
  // Authentication Flow
  'Enter your mobile number': {
    hi: 'अपना मोबाइल नंबर दर्ज करें',
    ta: 'உங்கள் மொபைல் எண்ணை உள்ளிடவும்',
    mr: 'आपला मोबाइल नंबर प्रविष्ट करा',
    bn: 'আপনার মোবাইল নম্বর প্রবেশ করান'
  },
  'to access the Sports Athlete Portal': {
    hi: 'खेल एथलीट पोर्टल तक पहुंचने के लिए',
    ta: 'விளையாட்டு வீரர் போர்டலை அணுக',
    mr: 'क्रीडा खेळाडू पोर्टल ऍक्सेस करण्यासाठी',
    bn: 'স্পোর্টস অ্যাথলিট পোর্টাল অ্যাক্সেস করতে'
  },
  'Phone Number': {
    hi: 'फोन नंबर',
    ta: 'தொலைபேசி எண்',
    mr: 'फोन नंबर',
    bn: 'ফোন নম্বর'
  },
  'Enter phone number': {
    hi: 'फोन नंबर दर्ज करें',
    ta: 'தொலைபேசி எண்ணை உள்ளிடவும்',
    mr: 'फोन नंबर प्रविष्ट करा',
    bn: 'ফোন নম্বর প্রবেশ করান'
  },
  'Send OTP': {
    hi: 'ओटीपी भेजें',
    ta: 'OTP அனுப்பவும்',
    mr: 'OTP पाठवा',
    bn: 'OTP পাঠান'
  },
  'Verify Phone Number': {
    hi: 'फोन नंबर सत्यापित करें',
    ta: 'தொலைபேசி எண்ணை சரிபார்க்கவும்',
    mr: 'फोन नंबर सत्यापित करा',
    bn: 'ফোন নম্বর যাচাই করুন'
  },
  'Enter the 6-digit OTP sent to': {
    hi: 'भेजे गए 6-अंकीय ओटीपी दर्ज करें',
    ta: 'அனுப்பப்பட்ட 6 இலக்க OTP ஐ உள்ளிடவும்',
    mr: 'पाठवलेला 6-अंकी OTP प्रविष्ट करा',
    bn: 'পাঠানো 6-সংখ্যার OTP প্রবেশ করান'
  },
  'Enter OTP': {
    hi: 'ओटीपी दर्ज करें',
    ta: 'OTP உள்ளிடவும்',
    mr: 'OTP प्रविष्ट करा',
    bn: 'OTP প্রবেশ করান'
  },
  'Verify OTP': {
    hi: 'ओटीपी सत्यापित करें',
    ta: 'OTP ஐ சரிபார்க்கவும்',
    mr: 'OTP सत्यापित करा',
    bn: 'OTP যাচাই করুন'
  },
  'Resend OTP': {
    hi: 'ओटीपी पुनः भेजें',
    ta: 'OTP ஐ மீண்டும் அனுப்பவும்',
    mr: 'OTP पुन्हा पाठवा',
    bn: 'OTP পুনরায় পাঠান'
  },
  'Back': {
    hi: 'वापस',
    ta: 'பின்னால்',
    mr: 'परत',
    bn: 'পিছনে'
  },
  'Aadhaar Verification': {
    hi: 'आधार सत्यापन',
    ta: 'ஆதார் சரிபார்ப்பு',
    mr: 'आधार सत्यापन',
    bn: 'আধার যাচাইকরণ'
  },
  'Verify your identity with Aadhaar': {
    hi: 'आधार के साथ अपनी पहचान सत्यापित करें',
    ta: 'ஆதாருடன் உங்கள் அடையாளத்தை சரிபார்க்கவும்',
    mr: 'आधारसह आपली ओळख सत्यापित करा',
    bn: 'আধার দিয়ে আপনার পরিচয় যাচাই করুন'
  },
  'Full Name': {
    hi: 'पूरा नाम',
    ta: 'முழு பெயர்',
    mr: 'पूर्ण नाव',
    bn: 'পূর্ণ নাম'
  },
  'Enter your full name': {
    hi: 'अपना पूरा नाम दर्ज करें',
    ta: 'உங்கள் முழு பெயரை உள்ளிடவும்',
    mr: 'आपले पूर्ण नाव प्रविष्ट करा',
    bn: 'আপনার পূর্ণ নাম লিখুন'
  },
  'Aadhaar Number': {
    hi: 'आधार नंबर',
    ta: 'ஆதார் எண்',
    mr: 'आधार नंबर',
    bn: 'আধার নম্বর'
  },
  'Enter 12-digit Aadhaar number': {
    hi: '12-अंकीय आधार नंबर दर्ज करें',
    ta: '12 இலக்க ஆதார் எண்ணை உள்ளிடவும்',
    mr: '12-अंकी आधार नंबर प्रविष्ट करा',
    bn: '12-সংখ্যার আধার নম্বর প্রবেশ করান'
  },
  'Verify Aadhaar': {
    hi: 'आधार सत्यापित करें',
    ta: 'ஆதாரை சரிபார்க்கவும்',
    mr: 'आधार सत्यापित करा',
    bn: 'আধার যাচাই করুন'
  },
  'Face Verification': {
    hi: 'चेहरा सत्यापन',
    ta: 'முக சரிபார்ப்பு',
    mr: 'चेहरा सत्यापन',
    bn: 'মুখ যাচাইকরণ'
  },
  'Biometric face verification for': {
    hi: 'के लिए बायोमेट्रिक चेहरा सत्यापन',
    ta: 'க்கான பயோமெட்ரிக் முக சரிபார்ப்பு',
    mr: 'साठी बायोमेट्रिक चेहरा सत्यापन',
    bn: 'এর জন্য বায়োমেট্রিক মুখ যাচাইকরণ'
  },
  'Position your face in the center of the frame': {
    hi: 'अपने चेहरे को फ्रेम के केंद्र में रखें',
    ta: 'உங்கள் முகத்தை ஃப்ரேமின் மையத்தில் வைக்கவும்',
    mr: 'आपला चेहरा फ्रेमच्या मध्यभागी ठेवा',
    bn: 'আপনার মুখটি ফ্রেমের কেন্দ্রে রাখুন'
  },
  'Look directly at the camera': {
    hi: 'सीधे कैमरे को देखें',
    ta: 'நேராக கேமராவைப் பார்க்கவும்',
    mr: 'कॅमेऱ्याकडे थेट पहा',
    bn: 'সরাসরি ক্যামেরার দিকে তাকান'
  },
  'Ensure good lighting': {
    hi: 'अच्छी रोशनी सुनिश्चित करें',
    ta: 'நல்ல வெளிச்சம் உறுதி செய்யவும்',
    mr: 'चांगला प्रकाश सुनिश्चित करा',
    bn: 'ভাল আলো নিশ্চিত করুন'
  },
  'Start Verification': {
    hi: 'सत्यापन शुरू करें',
    ta: 'சரிபார்ப்பைத் தொடங்கவும்',
    mr: 'सत्यापन सुरू करा',
    bn: 'যাচাইকরণ শুরু করুন'
  },
  'Complete Your Profile': {
    hi: 'अपनी प्रोफ़ाइल पूरी करें',
    ta: 'உங்கள் சுயவிவரத்தை முடிக்கவும்',
    mr: 'आपले प्रोफाइल पूर्ण करा',
    bn: 'আপনার প্রোফাইল সম্পূর্ণ করুন'
  },
  'Provide additional information for your athlete profile': {
    hi: 'अपनी एथलीट प्रोफ़ाइल के लिए अतिरिक्त जानकारी प्रदान करें',
    ta: 'உங்கள் தடகள வீரர் சுயவிவரத்திற்கு கூடுதல் தகவல்களை வழங்கவும்',
    mr: 'आपल्या खेळाडू प्रोफाइलसाठी अतिरिक्त माहिती द्या',
    bn: 'আপনার অ্যাথলিট প্রোফাইলের জন্য অতিরিক্ত তথ্য প্রদান করুন'
  },
  'Date of Birth': {
    hi: 'जन्म तिथि',
    ta: 'பிறந்த தேதி',
    mr: 'जन्म तारीख',
    bn: 'জন্ম তারিখ'
  },
  'Gender': {
    hi: 'लिंग',
    ta: 'பாலினம்',
    mr: 'लिंग',
    bn: 'লিঙ্গ'
  },
  'Select gender': {
    hi: 'लिंग चुनें',
    ta: 'பாலினத்தைத் தேர்ந்தெடுக்கவும்',
    mr: 'लिंग निवडा',
    bn: 'লিঙ্গ নির্বাচন করুন'
  },
  'Male': {
    hi: 'पुरुष',
    ta: 'ஆண்',
    mr: 'पुरुष',
    bn: 'পুরুষ'
  },
  'Female': {
    hi: 'महिला',
    ta: 'பெண்',
    mr: 'महिला',
    bn: 'মহিলা'
  },
  'Other': {
    hi: 'अन्य',
    ta: 'மற்றவை',
    mr: 'इतर',
    bn: 'অন্যান্য'
  },
  'Weight (kg)': {
    hi: 'वजन (किलो)',
    ta: 'எடை (கிலோ)',
    mr: 'वजन (किलो)',
    bn: 'ওজন (কেজি)'
  },
  'Height (cm)': {
    hi: 'ऊंचाई (सेमी)',
    ta: 'உயரம் (செமீ)',
    mr: 'उंची (सेमी)',
    bn: 'উচ্চতা (সেমি)'
  },
  'Select your primary sport': {
    hi: 'अपना मुख्य खेल चुनें',
    ta: 'உங்கள் முதன்மை விளையாட்டைத் தேர்ந்தெடுக்கவும்',
    mr: 'आपला प्राथमिक खेळ निवडा',
    bn: 'আপনার প্রাথমিক খেলা নির্বাচন করুন'
  },
  'Continue': {
    hi: 'जारी रखें',
    ta: 'தொடரவும்',
    mr: 'सुरू ठेवा',
    bn: 'চালিয়ে যান'
  },
  'Cricket': {
    hi: 'क्रिकेट',
    ta: 'கிரிக்கெட்',
    mr: 'क्रिकेट',
    bn: 'ক্রিকেট'
  },
  'Football': {
    hi: 'फुटबॉल',
    ta: 'கால்பந்து',
    mr: 'फुटबॉल',
    bn: 'ফুটবল'
  },
  'Basketball': {
    hi: 'बास्केटबॉल',
    ta: 'கூடைப்பந்து',
    mr: 'बास्केटबॉल',
    bn: 'বাস্কেটবল'
  },
  'Swimming': {
    hi: 'तैराकी',
    ta: 'நீச்சல்',
    mr: 'पोहणे',
    bn: 'সাঁতার'
  },
  'Badminton': {
    hi: 'बैडमिंटन',
    ta: 'பேட்மிண்டன்',
    mr: 'बॅडमिंटन',
    bn: 'ব্যাডমিন্টন'
  },
  'Track and Field': {
    hi: 'ट्रैक और फील्ड',
    ta: 'ட்ராக் மற்றும் ஃபீல்டு',
    mr: 'ट्रॅक आणि फील्ड',
    bn: 'ট্র্যাক এবং ফিল্ড'
  },
  // Dashboard translations
  'Sports Athlete Portal': {
    hi: 'खेल एथलीट पोर्टल',
    ta: 'விளையாட்டு வீரர் போர்டல்',
    mr: 'क्रीडा खेळाडू पोर्टल',
    bn: 'ক্রীড়া অ্যাথলিট পোর্টাল'
  },
  'Welcome': {
    hi: 'स्वागत है',
    ta: 'வரவேற்கிறோம்',
    mr: 'स्वागत',
    bn: 'স্বাগতম'
  },
  'Dashboard': {
    hi: 'डैशबोर्ड',
    ta: 'டாஷ்போர்டு',
    mr: 'डॅशबोर्ड',
    bn: 'ড্যাশবোর্ড'
  },
  'Government Services': {
    hi: 'सरकारी सेवाएं',
    ta: 'அரசாங்க சேவைகள்',
    mr: 'सरकारी सेवा',
    bn: 'সরকারী সেবা'
  },
  'Record Performance Video': {
    hi: 'प्रदर्शन वीडियो रिकॉर्ड करें',
    ta: 'செயल்திறன் வீडியோவை பதிவு செய்யுங்கள்',
    mr: 'कामगिरी व्हिडिओ रेकॉर्ड करा',
    bn: 'পারফরমেন্স ভিডিও রেকর্ড করুন'
  },
  'File Technical Complaint': {
    hi: 'तकनीकी शिकायत दर्ज करें',
    ta: 'தொழில்நுட்ப புகார் பதिவு செய்யுங்கள்',
    mr: 'तांत्रिक तक्रार नोंदवा',
    bn: 'প্রযুক্তিগত অভিযোগ দাখিল করুন'
  },
  'Submit Anonymous Report': {
    hi: 'गुमनाम रिपोर्ट सबमिट करें',
    ta: 'அநாமதेய அறிக்कையை সমর্পিক্कবুম্',
    mr: 'निनावी अहवाल सादर करा',
    bn: 'বেনামী রিপোর্ট জমা দিন'
  },
  'Sports Excellence Community': {
    hi: 'खेल उत्कृष्टता समुदाय',
    ta: 'விளையাட்டু சিறপ্পুচ্ সমুদায়ম্',
    mr: 'क्रीडा उत्कृष्टता समुदाय',
    bn: 'ক্রীড়া শ্রেষ্ঠত্ব সম্প্রদায়'
  },
  'View Budget Information': {
    hi: 'बजट जानकारी देखें',
    ta: 'পদ্जেট् তকবলৈপ্ পার্ক্কবুম্',
    mr: 'अर्थसंकल्प माहिती पहा',
    bn: 'বাজেট তথ্য দেখুন'
  },
  'Sports Facilities': {
    hi: 'खेल सुविधाएं',
    ta: 'বিলায়াট্টু বসতিকল্',
    mr: 'क्रीडा सुविधा',
    bn: 'ক্রীড়া সুবিধা'
  },
  'View Leaderboard': {
    hi: 'लीडरबोर्ड देखें',
    ta: 'লীডর্বোর্ডৈপ্ পার্ক্কবুম্',
    mr: 'लीडरबोर्ड पहा',
    bn: 'লিডারবোর্ড দেখুন'
  },
  'Track Anonymous Reports': {
    hi: 'गुमनाम रिपोर्ट ट्रैक करें',
    ta: 'অনামতেয় অরিক্কৈকलৈক্ কন্কানিক্কবুম্',
    mr: 'निनावी अहवाल ट्रॅक करा',
    bn: 'বেনামী রিপোর্ট ট্র্যাক করুন'
  },
  'Logout': {
    hi: 'लॉग आउट',
    ta: 'বেলিয়েরু',
    mr: 'लॉग आउट',
    bn: 'লগ আউট'
  },
  'Notifications': {
    hi: 'सूचनाएं',
    ta: 'অরিবিপ্পুকল্',
    mr: 'सूचना',
    bn: 'বিজ্ঞপ্তি'
  },
  'Verified Athlete': {
    hi: 'सत्यापित एथलीट',
    ta: 'সরিপার্ক্কপ্পট্ট বীরর্',
    mr: 'सत्यापित खेळाडू',
    bn: 'যাচাইকৃত অ্যাথলিট'
  },
  'Government of India': {
    hi: 'भारत सरकार',
    ta: 'ইন্দিয় অরসু',
    mr: 'भारत सरकार',
    bn: 'ভারত সরকার'
  },
  'Ministry of Youth Affairs and Sports': {
    hi: 'युवा मामले और खेल मंत्रालय',
    ta: 'ইলাইঞর্ বিবকারঙ্গল্ মত্রুম্ বিলায়াট্টু অমৈচ্চকম্',
    mr: 'युवक व्यवहार आणि क्रीडा मंत्रालय',
    bn: 'যুব বিষয়ক ও ক্রীড়া মন্ত্রণালয়'
  },
  'Last Login': {
    hi: 'अंतिम लॉगिन',
    ta: 'কদৈসি উল্নুঝৈবু',
    mr: 'शेवटचे लॉगिन',
    bn: 'শেষ লগইন'
  },
  'Age (years)': {
    hi: 'आयु (वर्ष)',
    ta: 'বয়তু (বরুদঙ্গল্)',
    mr: 'वय (वर्षे)',
    bn: 'বয়স (বছর)'
  },
  'Primary Sport': {
    hi: 'मुख्य खेल',
    ta: 'মুদনমৈ বিলায়াট্টু',
    mr: 'प्राथमिक खेळ',
    bn: 'প্রাথমিক খেলা'
  },
  'Select your preferred language': {
    hi: 'अपनी पसंदीदा भाषा चुनें',
    ta: 'উঙ্গল্ বিরুপ্পমান মোলিয়ৈত্ তের্ন্দেদুক্কবুম্',
    mr: 'आपली पसंतीची भाषा निवडा',
    bn: 'আপনার পছন্দের ভাষা নির্বাচন করুন'
  }
};

interface LanguageProviderProps {
  children: React.ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState<Language>(languages[0]); // Default to English

  const setLanguage = (language: Language) => {
    setCurrentLanguage(language);
    // Store language preference in localStorage
    localStorage.setItem('preferred-language', language.code);
  };

  const translate = (text: string): string => {
    if (currentLanguage.code === 'en') return text;
    
    const translation = translations[text];
    if (translation && translation[currentLanguage.code]) {
      return translation[currentLanguage.code];
    }
    
    // Return original text if no translation found
    return text;
  };

  // Load saved language preference on mount
  React.useEffect(() => {
    const savedLanguage = localStorage.getItem('preferred-language');
    if (savedLanguage) {
      const language = languages.find(lang => lang.code === savedLanguage);
      if (language) {
        setCurrentLanguage(language);
      }
    }
  }, []);

  return (
    <LanguageContext.Provider value={{ currentLanguage, setLanguage, translate }}>
      {children}
    </LanguageContext.Provider>
  );
};

interface LanguageSelectorProps {
  className?: string;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ className = "" }) => {
  const { currentLanguage, setLanguage, translate } = useLanguage();
  const [open, setOpen] = useState(false);

  const handleLanguageSelect = (language: Language) => {
    setLanguage(language);
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button 
          variant="outline" 
          size="sm" 
          className={`border-gray-300 ${className}`}
          aria-label="Select Language"
        >
          <Globe className="h-4 w-4 mr-2" />
          <span className="hidden sm:inline">{currentLanguage.flag} {currentLanguage.nativeName}</span>
          <span className="sm:hidden">{currentLanguage.flag}</span>
          <ChevronDown className="h-3 w-3 ml-1" />
        </Button>
      </PopoverTrigger>
      
      <PopoverContent className="w-64 p-0" align="end">
        <Card>
          <CardContent className="p-0">
            <div className="p-3 border-b border-gray-200">
              <p className="text-sm font-medium text-gray-900">
                {translate('Select your preferred language')}
              </p>
            </div>
            <div className="py-2">
              {languages.map((language) => (
                <button
                  key={language.code}
                  onClick={() => handleLanguageSelect(language)}
                  className="w-full px-3 py-2 text-left hover:bg-gray-50 flex items-center justify-between transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-lg">{language.flag}</span>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{language.nativeName}</p>
                      <p className="text-xs text-gray-500">{language.name}</p>
                    </div>
                  </div>
                  {currentLanguage.code === language.code && (
                    <Check className="h-4 w-4 text-blue-600" />
                  )}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      </PopoverContent>
    </Popover>
  );
};