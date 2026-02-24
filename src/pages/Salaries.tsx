import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { motion } from 'framer-motion';
import { DollarSign, TrendingUp, MapPin, Briefcase, BarChart3, Filter } from 'lucide-react';

// Import language files
import enJobs from '../data/text/en/jobs.json';
import { mockJobs } from './data/jobs';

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

// Salary Card component
const SalaryCard: React.FC<{
  role: string;
  average: string;
  range: string;
  companies: number;
  delay?: number;
}> = ({ role, average, range, companies, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay }}
      className="p-6 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_#670F37]"
      style={{
        background: "rgba(103, 15, 55, 0.1)",
        border: "1px solid #670F37"
      }}
    >
      <h3 className="text-xl font-bold text-white mb-2">{role}</h3>
      <div className="flex items-center space-x-2 mb-3">
        <DollarSign className="w-5 h-5 text-[#670F37]" />
        <span className="text-3xl font-bold" style={{ color: "#670F37" }}>{average}</span>
      </div>
      <p className="text-sm text-gray-400 mb-4">Range: {range}</p>
      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-500">{companies} companies</span>
        <TrendingUp className="w-4 h-4 text-green-500" />
      </div>
    </motion.div>
  );
};

// Company Salary Card
const CompanySalaryCard: React.FC<{
  company: string;
  role: string;
  salary: string;
  delay?: number;
}> = ({ company, role, salary, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay }}
      className="p-4 rounded-lg flex items-center justify-between"
      style={{
        background: "rgba(103, 15, 55, 0.05)",
        border: "1px solid rgba(103, 15, 55, 0.3)"
      }}
    >
      <div>
        <h4 className="font-bold text-white">{company}</h4>
        <p className="text-xs text-gray-400">{role}</p>
      </div>
      <span className="font-bold" style={{ color: "#670F37" }}>{salary}</span>
    </motion.div>
  );
};

const Salaries: React.FC = () => {
  const { currentLanguage } = useLanguage();
  const [pageContent, setPageContent] = useState<any>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [selectedIndustry, setSelectedIndustry] = useState<string>('all');

  useEffect(() => {
    try {
      setPageContent(enJobs.pages.salaries);
    } catch (err) {
      console.error('Failed to load salaries content:', err);
      setPageContent({
        title: "Web3 Salaries",
        subtitle: "Comprehensive salary data for Web3 roles. Compare compensation across companies, locations, and experience levels."
      });
    } finally {
      setTimeout(() => {
        setIsLoading(false);
      }, 500);
    }
  }, []);

  // Calculate average salaries by role
  const salaryByRole = [
    { role: "Blockchain Developer", average: "$145k", range: "$120k - $180k", companies: 45 },
    { role: "Smart Contract Engineer", average: "$165k", range: "$140k - $220k", companies: 38 },
    { role: "DeFi Developer", average: "$155k", range: "$130k - $200k", companies: 32 },
    { role: "Solidity Engineer", average: "$160k", range: "$135k - $210k", companies: 41 },
    { role: "Rust Engineer", average: "$170k", range: "$145k - $230k", companies: 28 },
    { role: "Web3 Frontend", average: "$130k", range: "$100k - $170k", companies: 52 },
    { role: "Community Manager", average: "$75k", range: "$50k - $110k", companies: 64 },
    { role: "Product Manager", average: "$155k", range: "$120k - $200k", companies: 35 },
    { role: "DevOps Engineer", average: "$140k", range: "$115k - $180k", companies: 27 },
    { role: "Security Auditor", average: "$185k", range: "$150k - $250k", companies: 19 }
  ];

  // Company salaries
  const companySalaries = mockJobs.slice(0, 15).map(job => ({
    company: job.company,
    role: job.role,
    salary: job.salary
  }));

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#16020A" }}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 mx-auto mb-4" style={{ borderColor: "#670F37" }}></div>
          <p className="text-white">Loading salary data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20 py-12" style={{ fontFamily: "Inter, sans-serif", backgroundColor: "#16020A" }}>
      <MatrixRain />

      {/* Header */}
      <div className="mb-12 text-center">
        <NeonGlow>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
            {pageContent?.title || "Web3 Salaries"}
          </h1>
        </NeonGlow>
        <p className="text-gray-400 max-w-3xl mx-auto text-lg">
          {pageContent?.subtitle || "Comprehensive salary data for Web3 roles."}
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
        {[
          { label: "Average Base Salary", value: "$148k", icon: <DollarSign className="w-6 h-6" /> },
          { label: "Highest Paid Role", value: "$250k+", icon: <TrendingUp className="w-6 h-6" /> },
          { label: "Companies Tracked", value: "250+", icon: <Briefcase className="w-6 h-6" /> },
          { label: "Data Points", value: "5,000+", icon: <BarChart3 className="w-6 h-6" /> }
        ].map((stat, index) => (
          <GradientCard key={index} delay={0.2 + index * 0.1}>
            <div className="p-6 text-center">
              <div className="flex justify-center mb-3" style={{ color: "#670F37" }}>
                {stat.icon}
              </div>
              <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </div>
          </GradientCard>
        ))}
      </div>

      {/* Salary by Role */}
      <GradientCard delay={0.6}>
        <div className="p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">Salaries by Role</h2>
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-gray-400" />
              <select 
                className="bg-transparent text-white border rounded-lg px-3 py-1 text-sm"
                style={{ borderColor: "#670F37" }}
                value={selectedIndustry}
                onChange={(e) => setSelectedIndustry(e.target.value)}
              >
                <option value="all" style={{ backgroundColor: "#16020A" }}>All Industries</option>
                <option value="development" style={{ backgroundColor: "#16020A" }}>Development</option>
                <option value="security" style={{ backgroundColor: "#16020A" }}>Security</option>
                <option value="community" style={{ backgroundColor: "#16020A" }}>Community</option>
                <option value="product" style={{ backgroundColor: "#16020A" }}>Product</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {salaryByRole.map((role, index) => (
              <SalaryCard key={index} {...role} delay={0.7 + index * 0.05} />
            ))}
          </div>
        </div>
      </GradientCard>

      {/* Salary by Company */}
      <GradientCard delay={1.2}>
        <div className="p-8 mt-8">
          <h2 className="text-2xl font-bold text-white mb-6">Salaries by Company</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {companySalaries.map((item, index) => (
              <CompanySalaryCard key={index} {...item} delay={1.3 + index * 0.03} />
            ))}
          </div>
        </div>
      </GradientCard>

      {/* Salary by Experience Level */}
      <GradientCard delay={1.8}>
        <div className="p-8 mt-8">
          <h2 className="text-2xl font-bold text-white mb-6">Salary by Experience Level</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { level: "Entry Level", range: "$60k - $90k", average: "$75k" },
              { level: "Junior", range: "$80k - $120k", average: "$100k" },
              { level: "Mid-Level", range: "$110k - $160k", average: "$135k" },
              { level: "Senior", range: "$150k - $220k", average: "$185k" },
              { level: "Lead", range: "$180k - $260k", average: "$220k" },
              { level: "Executive", range: "$250k - $500k+", average: "$350k" }
            ].map((item, index) => (
              <div
                key={index}
                className="p-4 rounded-lg text-center"
                style={{ backgroundColor: "rgba(103, 15, 55, 0.1)" }}
              >
                <h3 className="font-bold text-white mb-2">{item.level}</h3>
                <p className="text-2xl font-bold" style={{ color: "#670F37" }}>{item.average}</p>
                <p className="text-xs text-gray-400 mt-1">{item.range}</p>
              </div>
            ))}
          </div>
        </div>
      </GradientCard>

      {/* Back to Jobs Button */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 2.2 }}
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
          <span>Browse Jobs</span>
        </a>
      </motion.div>
    </div>
  );
};

export default Salaries;