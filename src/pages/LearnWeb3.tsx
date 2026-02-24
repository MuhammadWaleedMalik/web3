import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { motion } from 'framer-motion';
import { BookOpen, Video, Code, GraduationCap, ExternalLink, ChevronRight } from 'lucide-react';

// Import language files
import enJobs from '../data/text/en/jobs.json';

// Matrix Rain effect component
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

// Resource Card component
const ResourceCard: React.FC<{
  title: string;
  description: string;
  icon: React.ReactNode;
  level: string;
  duration?: string;
  link: string;
  delay?: number;
}> = ({ title, description, icon, level, duration, link, delay = 0 }) => {
  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="block p-6 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_#670F37] cursor-pointer"
      style={{
        background: "rgba(103, 15, 55, 0.1)",
        border: "1px solid #670F37"
      }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="p-3 rounded-lg" style={{ backgroundColor: "rgba(103, 15, 55, 0.3)" }}>
          {icon}
        </div>
        <ExternalLink className="w-5 h-5 text-gray-400" />
      </div>
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-gray-400 text-sm mb-4">{description}</p>
      <div className="flex items-center justify-between">
        <span className="text-xs px-2 py-1 rounded" style={{ backgroundColor: "#670F37", color: "white" }}>
          {level}
        </span>
        {duration && (
          <span className="text-xs text-gray-500">{duration}</span>
        )}
      </div>
    </motion.a>
  );
};

// Category Section component
const CategorySection: React.FC<{
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}> = ({ title, icon, children }) => {
  return (
    <div className="mb-12">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 rounded-lg" style={{ backgroundColor: "rgba(103, 15, 55, 0.3)" }}>
          {icon}
        </div>
        <h2 className="text-2xl font-bold text-white">{title}</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {children}
      </div>
    </div>
  );
};

const LearnWeb3: React.FC = () => {
  const { currentLanguage } = useLanguage();
  const [pageContent, setPageContent] = useState<any>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    try {
      setPageContent(enJobs.pages.learnWeb3);
    } catch (err) {
      console.error('Failed to load learn content:', err);
      setPageContent({
        title: "Learn Web3",
        subtitle: "Resources, courses, and guides to help you start or advance your Web3 career."
      });
    } finally {
      setTimeout(() => {
        setIsLoading(false);
      }, 500);
    }
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#16020A" }}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 mx-auto mb-4" style={{ borderColor: "#670F37" }}></div>
          <p className="text-white">Loading resources...</p>
        </div>
      </div>
    );
  }

  const beginnerResources = [
    {
      title: "Blockchain Fundamentals",
      description: "Learn the basics of blockchain technology, how it works, and why it matters.",
      icon: <BookOpen className="w-6 h-6 text-white" />,
      level: "Beginner",
      duration: "2 hours",
      link: "https://ethereum.org/en/developers/docs/"
    },
    {
      title: "Intro to Smart Contracts",
      description: "Understand what smart contracts are and how they power decentralized applications.",
      icon: <Code className="w-6 h-6 text-white" />,
      level: "Beginner",
      duration: "1.5 hours",
      link: "https://ethereum.org/en/smart-contracts/"
    },
    {
      title: "Web3 Explained",
      description: "A comprehensive introduction to the decentralized web and its potential.",
      icon: <GraduationCap className="w-6 h-6 text-white" />,
      level: "Beginner",
      duration: "1 hour",
      link: "https://www.youtube.com/watch?v=w9hQ8L5e6uU"
    }
  ];

  const intermediateResources = [
    {
      title: "Solidity Programming",
      description: "Master Solidity, the primary language for Ethereum smart contracts.",
      icon: <Code className="w-6 h-6 text-white" />,
      level: "Intermediate",
      duration: "10 hours",
      link: "https://cryptozombies.io/"
    },
    {
      title: "DeFi Deep Dive",
      description: "Explore decentralized finance protocols, lending, borrowing, and yield farming.",
      icon: <BookOpen className="w-6 h-6 text-white" />,
      level: "Intermediate",
      duration: "5 hours",
      link: "https://finematics.com/"
    },
    {
      title: "Build a DApp",
      description: "Create your first decentralized application from scratch.",
      icon: <Video className="w-6 h-6 text-white" />,
      level: "Intermediate",
      duration: "8 hours",
      link: "https://www.youtube.com/watch?v=coQ5dg8wM2o"
    }
  ];

  const advancedResources = [
    {
      title: "Smart Contract Security",
      description: "Learn how to write secure smart contracts and avoid common vulnerabilities.",
      icon: <Code className="w-6 h-6 text-white" />,
      level: "Advanced",
      duration: "15 hours",
      link: "https://consensys.github.io/smart-contract-best-practices/"
    },
    {
      title: "ZK-Proofs Explained",
      description: "Dive into zero-knowledge proofs and their applications in blockchain.",
      icon: <GraduationCap className="w-6 h-6 text-white" />,
      level: "Advanced",
      duration: "20 hours",
      link: "https://www.youtube.com/watch?v=fG0xiD7FfX4"
    },
    {
      title: "Layer 2 Scaling",
      description: "Understand rollups, sidechains, and other scaling solutions.",
      icon: <Video className="w-6 h-6 text-white" />,
      level: "Advanced",
      duration: "12 hours",
      link: "https://ethereum.org/en/developers/docs/scaling/"
    }
  ];

  const courses = [
    {
      title: "CryptoZombies",
      description: "Learn Solidity by building your own zombie game.",
      icon: <GraduationCap className="w-6 h-6 text-white" />,
      level: "All Levels",
      link: "https://cryptozombies.io/"
    },
    {
      title: "Buildspace",
      description: "Build and ship Web3 projects in weeks, not months.",
      icon: <Code className="w-6 h-6 text-white" />,
      level: "All Levels",
      link: "https://buildspace.so/"
    },
    {
      title: "Alchemy University",
      description: "Free Web3 development courses from Alchemy.",
      icon: <BookOpen className="w-6 h-6 text-white" />,
      level: "All Levels",
      link: "https://www.alchemy.com/university"
    },
    {
      title: "Chainlink Labs",
      description: "Learn about oracles and connecting smart contracts to real-world data.",
      icon: <Video className="w-6 h-6 text-white" />,
      level: "Intermediate",
      link: "https://chain.link/education"
    },
    {
      title: "Ethereum.org",
      description: "Official Ethereum documentation and learning resources.",
      icon: <BookOpen className="w-6 h-6 text-white" />,
      level: "All Levels",
      link: "https://ethereum.org/en/learn/"
    },
    {
      title: "Patrick Collins",
      description: "Comprehensive YouTube tutorials on blockchain development.",
      icon: <Video className="w-6 h-6 text-white" />,
      level: "All Levels",
      link: "https://www.youtube.com/c/PatrickCollins"
    }
  ];

  return (
    <div className="relative min-h-screen px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20 py-12" style={{ fontFamily: "Inter, sans-serif", backgroundColor: "#16020A" }}>
      <MatrixRain />

      {/* Header */}
      <div className="mb-12 text-center">
        <NeonGlow>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
            {pageContent?.title || "Learn Web3"}
          </h1>
        </NeonGlow>
        <p className="text-gray-400 max-w-3xl mx-auto text-lg">
          {pageContent?.subtitle || "Resources, courses, and guides to help you start or advance your Web3 career."}
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto">
        {/* Beginner Section */}
        <CategorySection title="Beginner Resources" icon={<BookOpen className="w-5 h-5 text-white" />}>
          {beginnerResources.map((resource, index) => (
            <ResourceCard key={index} {...resource} delay={0.2 + index * 0.1} />
          ))}
        </CategorySection>

        {/* Intermediate Section */}
        <CategorySection title="Intermediate Resources" icon={<Code className="w-5 h-5 text-white" />}>
          {intermediateResources.map((resource, index) => (
            <ResourceCard key={index} {...resource} delay={0.5 + index * 0.1} />
          ))}
        </CategorySection>

        {/* Advanced Section */}
        <CategorySection title="Advanced Resources" icon={<GraduationCap className="w-5 h-5 text-white" />}>
          {advancedResources.map((resource, index) => (
            <ResourceCard key={index} {...resource} delay={0.8 + index * 0.1} />
          ))}
        </CategorySection>

        {/* Full Courses Section */}
        <CategorySection title="Full Courses & Platforms" icon={<Video className="w-5 h-5 text-white" />}>
          {courses.map((course, index) => (
            <ResourceCard key={index} {...course} delay={1.1 + index * 0.05} />
          ))}
        </CategorySection>

        {/* Additional Learning Paths */}
        <GradientCard delay={1.5}>
          <div className="p-8">
            <h2 className="text-2xl font-bold text-white mb-4">Learning Paths</h2>
            <p className="text-gray-400 mb-6">
              Follow these curated learning paths to become a Web3 professional:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                "Blockchain Developer",
                "Smart Contract Engineer",
                "DeFi Specialist",
                "Web3 Frontend Dev",
                "Blockchain Security",
                "Crypto Community Manager"
              ].map((path, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="p-4 rounded-lg flex items-center justify-between cursor-pointer"
                  style={{ backgroundColor: "rgba(103, 15, 55, 0.2)" }}
                >
                  <span className="text-white">{path}</span>
                  <ChevronRight className="w-4 h-4 text-[#670F37]" />
                </motion.div>
              ))}
            </div>
          </div>
        </GradientCard>

        {/* Back to Jobs Button */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.8 }}
          className="text-center mt-12"
        >
          <a 
            href="/jobs"
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-lg transition-all duration-300 hover:shadow-[0_0_20px_#670F37]"
            style={{ 
              backgroundColor: "rgba(103, 15, 55, 0.2)",
              border: "1px solid #670F37",
              color: "white"
            }}
          >
            <span>Browse All Jobs</span>
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default LearnWeb3;