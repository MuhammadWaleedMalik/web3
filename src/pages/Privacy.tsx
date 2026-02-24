// Privacy.tsx
import React, { useMemo, useRef, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { motion } from 'framer-motion';

// Import language files
import enPrivacy from '../data/text/en/privacy.json';
import zhPrivacy from '../data/text/zh/privacy.json';
import jaPrivacy from '../data/text/ja/privacy.json';
import esPrivacy from '../data/text/es/privacy.json';

const languageMap = {
  en: enPrivacy,
  zh: zhPrivacy,
  ja: jaPrivacy,
  es: esPrivacy,
};

interface PrivacyContent {
  pageTitle?: string;
  lastUpdated?: string;
  sections?: Array<{
    title?: string;
    content?: string;
  }>;
  footer?: {
    question?: string;
    email?: string;
  };
}

// Purple Matrix rain effect component (same as Home)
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

const Privacy: React.FC = () => {
  const { currentLanguage } = useLanguage();
  const defaultContent = languageMap.en as PrivacyContent;

  const pageContent = useMemo(() => {
    return languageMap[currentLanguage?.code as keyof typeof languageMap] || defaultContent;
  }, [currentLanguage?.code]);

  const primaryColor = '#670F37'; // Changed to match the theme

  return (
    <div className="relative min-h-screen px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20 py-12" style={{ fontFamily: "Inter, sans-serif" }}>
      <MatrixRain />
      
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <NeonGlow>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              {pageContent.pageTitle || "Privacy Policy"}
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

        {/* Content Sections */}
        <div className="space-y-8">
          {pageContent.sections?.map((section, index) => (
            <GradientCard key={index} delay={index * 0.1}>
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
                
                <div className="prose max-w-none">
                  {section.content?.split('\n').map((paragraph, pIndex) => {
                    // Check if paragraph starts with a bullet point
                    if (paragraph.trim().startsWith('-')) {
                      return (
                        <div key={pIndex} className="flex items-start mb-3">
                          <span className="inline-block w-2 h-2 mt-2 mr-3 rounded-full" style={{ backgroundColor: primaryColor }}></span>
                          <p className="text-gray-300 text-lg flex-1">
                            {paragraph.replace('-', '').trim()}
                          </p>
                        </div>
                      );
                    }
                    
                    return (
                      <p key={pIndex} className="text-gray-300 mb-4 text-lg">
                        {paragraph}
                      </p>
                    );
                  })}
                </div>
              </div>
            </GradientCard>
          ))}
        </div>

        {/* Footer */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-16 pt-8 text-center"
          style={{ 
            borderTop: `1px solid ${primaryColor}`,
          }}
        >
          <p className="text-gray-400">
            {pageContent.footer?.question || "If you have any questions about these terms, please contact us at"}{' '}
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
          transition={{ duration: 0.5, delay: 0.9 }}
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
            <span>Back to Home</span>
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default Privacy;