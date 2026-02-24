// Cookie.tsx
import React, { useMemo, useRef, useEffect, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';

// Import language files
import enCookies from '../data/text/en/cookies.json';
import zhCookies from '../data/text/zh/cookies.json';
import jaCookies from '../data/text/ja/cookies.json';
import esCookies from '../data/text/es/cookies.json';

const languageMap = {
  en: enCookies,
  zh: zhCookies,
  ja: jaCookies,
  es: esCookies,
};

interface CookieContent {
  pageTitle?: string;
  lastUpdated?: string;
  introduction?: string;
  sections?: Array<{
    title?: string;
    content?: string;
    subsections?: Array<{
      title?: string;
      content?: string;
      examples?: string[];
    }>;
  }>;
  footer?: {
    question?: string;
    email?: string;
  };
  buttons?: {
    acceptAll?: string;
    rejectAll?: string;
    customize?: string;
    save?: string;
    backToHome?: string;
  };
}

// Purple Matrix rain effect component
const MatrixRain: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const matrixChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789@#$%^&*()*&^%+-/~{[|`]}";
    const chars = matrixChars.split("");
    
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    
    const drops: number[] = [];
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * -100;
    }

    const draw = () => {
      ctx.fillStyle = "rgba(22, 2, 10, 0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#9F3F6F";
      ctx.font = fontSize + "px monospace";
      ctx.shadowColor = "#670F37";
      ctx.shadowBlur = 10;

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 50);

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full -z-10 opacity-30" />;
};

// Neon Glow component
const NeonGlow: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => {
  return (
    <div className={`relative ${className || ''}`}>
      <div className="absolute inset-0 blur-3xl bg-[#a81b5b] opacity-40 animate-pulse"></div>
      <div className="relative text-white drop-shadow-[0_0_15px_#670F37]">{children}</div>
    </div>
  );
};

// Gradient Card component
const GradientCard: React.FC<{ children: React.ReactNode; className?: string; delay?: number }> = ({ children, className, delay = 0 }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className={`${className || ''}`}
      style={{
        background: "rgba(103, 15, 55, 0.1)",
        backdropFilter: "blur(10px)",
        border: "1px solid #670F37",
        borderRadius: "1rem",
        boxShadow: "0 0 20px rgba(103, 15, 55, 0.3)"
      }}
    >
      {children}
    </motion.div>
  );
};

// Cookie Banner Component (simulating the actual cookie consent banner)
const CookieBanner: React.FC<{ 
  onAccept: () => void; 
  onReject: () => void;
  onCustomize: () => void;
  buttons?: {
    acceptAll?: string;
    rejectAll?: string;
    customize?: string;
  };
}> = ({ onAccept, onReject, onCustomize, buttons }) => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 100, opacity: 0 }}
      className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:bottom-4 md:w-96 z-50"
    >
      <div
        className="p-6 rounded-xl border-2"
        style={{
          backgroundColor: "rgba(22, 2, 10, 0.95)",
          borderColor: "#670F37",
          backdropFilter: "blur(10px)",
          boxShadow: "0 0 30px rgba(103, 15, 55, 0.5)"
        }}
      >
        <h3 className="text-xl font-bold mb-3 text-white" style={{ color: "#670F37" }}>
          🍪 Cookie Preferences
        </h3>
        <p className="text-sm text-gray-300 mb-4">
          We use cookies to enhance your browsing experience and analyze our traffic. 
          Please choose your preferences below.
        </p>
        
        <div className="flex flex-col space-y-2">
          <button
            onClick={() => {
              onAccept();
              setIsVisible(false);
            }}
            className="w-full px-4 py-2 rounded-lg font-semibold transition-all duration-300 hover:shadow-[0_0_15px_#670F37]"
            style={{
              backgroundColor: "#670F37",
              color: "white"
            }}
          >
            {buttons?.acceptAll || "Accept All Cookies"}
          </button>
          
          <button
            onClick={() => {
              onCustomize();
              setIsVisible(false);
            }}
            className="w-full px-4 py-2 rounded-lg font-semibold transition-all duration-300 hover:shadow-[0_0_15px_#670F37]"
            style={{
              backgroundColor: "rgba(103, 15, 55, 0.2)",
              border: "1px solid #670F37",
              color: "white"
            }}
          >
            {buttons?.customize || "Customize Settings"}
          </button>
          
          <button
            onClick={() => {
              onReject();
              setIsVisible(false);
            }}
            className="w-full px-4 py-2 rounded-lg font-semibold transition-all duration-300 hover:shadow-[0_0_15px_#670F37]"
            style={{
              backgroundColor: "transparent",
              border: "1px solid #670F37",
              color: "white"
            }}
          >
            {buttons?.rejectAll || "Reject All"}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

// Cookie Settings Modal
const CookieSettings: React.FC<{ 
  isOpen: boolean; 
  onClose: () => void;
  onSave: (settings: any) => void;
  buttons?: {
    save?: string;
  };
}> = ({ isOpen, onClose, onSave, buttons }) => {
  const [settings, setSettings] = useState({
    essential: true,
    analytics: false,
    functional: false,
    advertising: false
  });

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        style={{ backgroundColor: "rgba(0, 0, 0, 0.8)" }}
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="max-w-md w-full p-6 rounded-xl border-2"
          style={{
            backgroundColor: "#16020A",
            borderColor: "#670F37",
            boxShadow: "0 0 40px rgba(103, 15, 55, 0.5)"
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <h3 className="text-2xl font-bold mb-4 text-white" style={{ color: "#670F37" }}>
            Cookie Settings
          </h3>
          
          <div className="space-y-4 mb-6">
            {/* Essential Cookies - Always enabled */}
            <div className="flex items-center justify-between p-3 rounded-lg" style={{ backgroundColor: "rgba(103, 15, 55, 0.1)" }}>
              <div>
                <p className="font-semibold text-white">Essential Cookies</p>
                <p className="text-xs text-gray-400">Required for basic site functionality</p>
              </div>
              <div className="w-12 h-6 rounded-full bg-[#670F37] flex items-center px-1">
                <div className="w-4 h-4 rounded-full bg-white ml-6"></div>
              </div>
            </div>
            
            {/* Analytics Cookies */}
            <div className="flex items-center justify-between p-3 rounded-lg" style={{ backgroundColor: "rgba(103, 15, 55, 0.1)" }}>
              <div>
                <p className="font-semibold text-white">Analytics Cookies</p>
                <p className="text-xs text-gray-400">Help us improve our website</p>
              </div>
              <button
                onClick={() => setSettings(prev => ({ ...prev, analytics: !prev.analytics }))}
                className={`w-12 h-6 rounded-full flex items-center px-1 transition-all duration-300 ${
                  settings.analytics ? 'bg-[#670F37]' : 'bg-gray-600'
                }`}
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-transform duration-300 ${
                  settings.analytics ? 'translate-x-6' : 'translate-x-0'
                }`}></div>
              </button>
            </div>
            
            {/* Functional Cookies */}
            <div className="flex items-center justify-between p-3 rounded-lg" style={{ backgroundColor: "rgba(103, 15, 55, 0.1)" }}>
              <div>
                <p className="font-semibold text-white">Functional Cookies</p>
                <p className="text-xs text-gray-400">Enable personalized features</p>
              </div>
              <button
                onClick={() => setSettings(prev => ({ ...prev, functional: !prev.functional }))}
                className={`w-12 h-6 rounded-full flex items-center px-1 transition-all duration-300 ${
                  settings.functional ? 'bg-[#670F37]' : 'bg-gray-600'
                }`}
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-transform duration-300 ${
                  settings.functional ? 'translate-x-6' : 'translate-x-0'
                }`}></div>
              </button>
            </div>
            
            {/* Advertising Cookies */}
            <div className="flex items-center justify-between p-3 rounded-lg" style={{ backgroundColor: "rgba(103, 15, 55, 0.1)" }}>
              <div>
                <p className="font-semibold text-white">Advertising Cookies</p>
                <p className="text-xs text-gray-400">Personalize your ad experience</p>
              </div>
              <button
                onClick={() => setSettings(prev => ({ ...prev, advertising: !prev.advertising }))}
                className={`w-12 h-6 rounded-full flex items-center px-1 transition-all duration-300 ${
                  settings.advertising ? 'bg-[#670F37]' : 'bg-gray-600'
                }`}
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-transform duration-300 ${
                  settings.advertising ? 'translate-x-6' : 'translate-x-0'
                }`}></div>
              </button>
            </div>
          </div>
          
          <div className="flex space-x-3">
            <button
              onClick={() => {
                onSave(settings);
                onClose();
              }}
              className="flex-1 px-4 py-2 rounded-lg font-semibold transition-all duration-300 hover:shadow-[0_0_15px_#670F37]"
              style={{
                backgroundColor: "#670F37",
                color: "white"
              }}
            >
              {buttons?.save || "Save Preferences"}
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg font-semibold transition-all duration-300 hover:shadow-[0_0_15px_#670F37]"
              style={{
                backgroundColor: "rgba(103, 15, 55, 0.2)",
                border: "1px solid #670F37",
                color: "white"
              }}
            >
              Cancel
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

const Cookie: React.FC = () => {
  const { currentLanguage } = useLanguage();
  const defaultContent = languageMap.en as CookieContent;

  const pageContent = useMemo(() => {
    return languageMap[currentLanguage?.code as keyof typeof languageMap] || defaultContent;
  }, [currentLanguage?.code]);

  const [showBanner, setShowBanner] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [cookiePreferences, setCookiePreferences] = useState<any>(null);

  const primaryColor = '#670F37';

  const handleAcceptAll = () => {
    setCookiePreferences({
      essential: true,
      analytics: true,
      functional: true,
      advertising: true
    });
    setShowBanner(false);
  };

  const handleRejectAll = () => {
    setCookiePreferences({
      essential: true,
      analytics: false,
      functional: false,
      advertising: false
    });
    setShowBanner(false);
  };

  const handleSaveSettings = (settings: any) => {
    setCookiePreferences(settings);
  };

  return (
    <div className="relative min-h-screen px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20 py-12" style={{ fontFamily: "Inter, sans-serif" }}>
      <MatrixRain />
      
      {/* Cookie Banner */}
      <AnimatePresence>
        {showBanner && (
          <CookieBanner
            onAccept={handleAcceptAll}
            onReject={handleRejectAll}
            onCustomize={() => {
              setShowSettings(true);
              setShowBanner(false);
            }}
            buttons={pageContent.buttons}
          />
        )}
      </AnimatePresence>
      
      {/* Cookie Settings Modal */}
      <CookieSettings
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        onSave={handleSaveSettings}
        buttons={pageContent.buttons}
      />
      
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <NeonGlow>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              {pageContent.pageTitle || "Cookie Policy"}
            </h1>
          </NeonGlow>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg"
            style={{ color: primaryColor }}
          >
            {pageContent.lastUpdated}
          </motion.p>
        </div>

        {/* Introduction */}
        <GradientCard delay={0.3}>
          <div className="p-8">
            <p className="text-gray-300 text-lg leading-relaxed">
              {pageContent.introduction}
            </p>
          </div>
        </GradientCard>

        {/* Content Sections */}
        <div className="space-y-8 mt-8">
          {pageContent.sections?.map((section, index) => (
            <GradientCard key={index} delay={0.4 + index * 0.1}>
              <div className="p-8">
                <h2 
                  className="text-2xl md:text-3xl font-bold mb-6 text-white"
                  style={{ 
                    borderBottom: `3px solid ${primaryColor}`,
                    display: 'inline-block',
                    paddingBottom: '0.5rem'
                  }}
                >
                  {section.title}
                </h2>
                
                {/* Main content */}
                {section.content && (
                  <div className="prose max-w-none mb-6">
                    {section.content.split('\n').map((paragraph, pIndex) => {
                      if (paragraph.trim()) {
                        return (
                          <p key={pIndex} className="text-gray-300 mb-4 text-lg">
                            {paragraph}
                          </p>
                        );
                      }
                      return null;
                    })}
                  </div>
                )}
                
                {/* Subsections */}
                {section.subsections && (
                  <div className="space-y-6 mt-6">
                    {section.subsections.map((subsection, sIndex) => (
                      <div key={sIndex}>
                        <h3 className="text-xl font-bold mb-3 text-white" style={{ color: primaryColor }}>
                          {subsection.title}
                        </h3>
                        <p className="text-gray-300 mb-3">{subsection.content}</p>
                        
                        {/* Examples/Types list */}
                        {subsection.examples && (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
                            {subsection.examples.map((example, eIndex) => (
                              <div 
                                key={eIndex}
                                className="flex items-center space-x-2 p-2 rounded-lg"
                                style={{ backgroundColor: "rgba(103, 15, 55, 0.1)" }}
                              >
                                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: primaryColor }}></span>
                                <span className="text-gray-300 text-sm">{example}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </GradientCard>
          ))}
        </div>

        {/* Footer */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.2 }}
          className="mt-16 pt-8 text-center"
          style={{ 
            borderTop: `1px solid ${primaryColor}`,
          }}
        >
          <p className="text-gray-400">
            {pageContent.footer?.question || "If you have any questions about our use of cookies, please contact us at"}{' '}
            <a 
              href={`mailto:${pageContent.footer?.email || 'privacy@stib-mivb.brussels'}`} 
              className="font-medium hover:underline transition-colors duration-300"
              style={{ color: primaryColor }}
            >
              {pageContent.footer?.email || 'privacy@stib-mivb.brussels'}
            </a>
          </p>
        </motion.div>

        {/* Back to Home Button */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.3 }}
          className="text-center mt-8"
        >
          <a 
            href="/"
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-lg transition-all duration-300 hover:shadow-[0_0_20px_#670F37]"
            style={{ 
              backgroundColor: "rgba(103, 15, 55, 0.2)",
              border: "1px solid #670F37",
              color: "white"
            }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>{pageContent.buttons?.backToHome || "Back to Home"}</span>
          </a>
        </motion.div>

        {/* Current Preferences Display */}
        {cookiePreferences && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.4 }}
            className="mt-8 p-4 rounded-lg text-center"
            style={{ backgroundColor: "rgba(103, 15, 55, 0.1)" }}
          >
            <p className="text-sm text-gray-400">
              Your cookie preferences have been saved. 
              <button 
                onClick={() => setShowSettings(true)}
                className="ml-2 font-medium hover:underline"
                style={{ color: primaryColor }}
              >
                Change preferences
              </button>
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Cookie;