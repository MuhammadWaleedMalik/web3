// Home.tsx
import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

// Import language files
import enHome from '../data/text/en/home.json';
import zhHome from '../data/text/zh/home.json';
import jaHome from '../data/text/ja/home.json';
import esHome from '../data/text/es/home.json';

const languageMap = {
  en: enHome,
  zh: zhHome,
  ja: jaHome,
  es: esHome,
};

interface HomeContent {
  page1?: {
    heading1?: string;
    heading2?: string;
    description?: string;
    subText?: string;
    partnerText?: string;
    mainImage?: string;
  };
  page2?: {
    tags?: string[];
  };
  page3?: {
    leftColumn?: Array<{
      time?: string;
      location?: string;
      tags?: string[];
      company?: string;
      role?: string;
      salary?: string;
      description?: string;
    }>;
    rightColumn?: {
      jobDescription?: string;
      applyButton?: string;
    };
  };
  page4?: {
    sections?: Array<{
      title?: string;
      description?: string;
      items?: string[];
    }>;
  };
  page5?: {
    title?: string;
    products?: Array<{
      name?: string;
      price?: string;
      image?: string;
    }>;
  };
  page6?: {
    title?: string;
    description?: string;
    image?: string;
  };
  page7?: {
    title?: string;
    items?: Array<{
      title?: string;
      subtitle?: string;
      buttonText?: string;
    }>;
  };
  page8?: {
    title?: string;
    description?: string;
    backgroundImage?: string;
  };
  page9?: {
    title?: string;
    description?: string;
    image?: string;
  };
  page10?: {
    title?: string;
    mapUrl?: string;
  };
  page11?: {
    title?: string;
    testimonials?: Array<{
      name?: string;
      role?: string;
      testimonial?: string;
      image?: string;
      rating?: number;
    }>;
  };
  page12?: {
    title?: string;
    faqs?: Array<{
      question?: string;
      answer?: string;
    }>;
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

  return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full -z-10" />;
};

// Typing effect component
const TypingEffect: React.FC<{ texts: string[]; className?: string }> = ({ texts, className }) => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!isDeleting && currentText.length < texts[currentTextIndex].length) {
        setCurrentText(texts[currentTextIndex].slice(0, currentText.length + 1));
      } else if (isDeleting && currentText.length > 0) {
        setCurrentText(currentText.slice(0, -1));
      } else if (!isDeleting && currentText.length === texts[currentTextIndex].length) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && currentText.length === 0) {
        setIsDeleting(false);
        setCurrentTextIndex((prev) => (prev + 1) % texts.length);
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [currentText, currentTextIndex, isDeleting, texts]);

  return <span className={className}>{currentText}</span>;
};

// Neon glowing effect component for headings
const NeonGlow: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => {
  return (
    <div className={`relative ${className || ''}`}>
      <div className="absolute inset-0 blur-3xl bg-[#a81b5b] opacity-40 animate-pulse"></div>
      <div className="relative text-white drop-shadow-[0_0_15px_#670F37]">{children}</div>
    </div>
  );
};

// Gradient circular background component
const GradientCircle: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="relative">
      <div className="absolute inset-0 -m-20 rounded-full bg-gradient-to-r from-[#1b020d] via-[#ad098a] to-[#670F37] blur-3xl opacity-30 animate-pulse"></div>
      <div className="relative">{children}</div>
    </div>
  );
};

// Pagination component
const Pagination: React.FC<{ currentPage: number; totalPages: number; onPageChange: (page: number) => void }> = ({ 
  currentPage, 
  totalPages, 
  onPageChange 
}) => {
  return (
    <div className="flex justify-center items-center space-x-4 mt-8">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-4 py-2 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-[0_0_15px_#670F37] transition-all duration-300"
        style={{ backgroundColor: "rgba(103, 15, 55, 0.2)", color: "white", border: "1px solid #670F37" }}
      >
        Previous
      </button>
      <span className="text-white">
        Page {currentPage} of {totalPages}
      </span>
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-4 py-2 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-[0_0_15px_#670F37] transition-all duration-300"
        style={{ backgroundColor: "rgba(103, 15, 55, 0.2)", color: "white", border: "1px solid #670F37" }}
      >
        Next
      </button>
    </div>
  );
};

// Testimonial Slider Component
const TestimonialSlider: React.FC<{ testimonials?: Array<{ name?: string; role?: string; testimonial?: string; image?: string; rating?: number; }> }> = ({ testimonials }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const defaultTestimonials = [
    {
      name: "Sarah Johnson",
      role: "Blockchain Developer",
      testimonial: "This platform helped me find my dream job in web3 within weeks. The job listings are always up-to-date and the filtering options are fantastic!",
      image: "https://images.unsplash.com/photo-1494790108777-466d5e6e7e3a?q=80&w=200",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Smart Contract Engineer",
      testimonial: "The quality of jobs on this platform is exceptional. I've found opportunities with top-tier blockchain projects that I couldn't find anywhere else.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200",
      rating: 5
    },
    {
      name: "Elena Rodriguez",
      role: "DeFi Protocol Manager",
      testimonial: "As someone transitioning into web3, this platform was invaluable. The salary information and company reviews helped me make informed decisions.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200",
      rating: 5
    },
    {
      name: "David Okonkwo",
      role: "Web3 Community Lead",
      testimonial: "I've recommended this job board to all my colleagues. The remote job filters and crypto payment options make it perfect for the web3 space.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200",
      rating: 4
    }
  ];

  const displayTestimonials = testimonials || defaultTestimonials;

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % displayTestimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + displayTestimonials.length) % displayTestimonials.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const renderStars = (rating: number = 5) => {
    return Array(5).fill(0).map((_, i) => (
      <svg 
        key={i} 
        className={`w-5 h-5 ${i < rating ? 'text-[#670F37]' : 'text-gray-400'}`} 
        fill="currentColor" 
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ));
  };

  return (
    <section className="py-20 px-4" style={{ backgroundColor: "#16020A" }}>
      <div className="container mx-auto">
        <NeonGlow>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-12">
            What Our Community Says
          </h2>
        </NeonGlow>

        <div className="relative max-w-4xl mx-auto">
          {/* Main testimonial card */}
          <div 
            className="p-8 rounded-2xl border-2 transition-all duration-500"
            style={{ 
              borderColor: "#670F37",
              backgroundColor: "rgba(103, 15, 55, 0.1)",
              backdropFilter: "blur(10px)"
            }}
          >
            <div className="flex flex-col items-center text-center">
              {/* Profile Image */}
              <div className="w-24 h-24 rounded-full overflow-hidden border-4 mb-6" style={{ borderColor: "#670F37" }}>
                <img 
                  src={displayTestimonials[currentIndex].image} 
                  alt={displayTestimonials[currentIndex].name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Rating Stars */}
              <div className="flex space-x-1 mb-4">
                {renderStars(displayTestimonials[currentIndex].rating)}
              </div>

              {/* Testimonial Text */}
              <p className="text-lg sm:text-xl text-white mb-6 italic">
                "{displayTestimonials[currentIndex].testimonial}"
              </p>

              {/* Name and Role */}
              <h3 className="text-xl font-bold" style={{ color: "#670F37" }}>
                {displayTestimonials[currentIndex].name}
              </h3>
              <p className="text-gray-400">{displayTestimonials[currentIndex].role}</p>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button 
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 w-10 h-10 rounded-full flex items-center justify-center hover:shadow-[0_0_15px_#670F37] transition-all duration-300"
            style={{ 
              backgroundColor: "rgba(103, 15, 55, 0.2)",
              border: "1px solid #670F37",
              color: "white"
            }}
          >
            ←
          </button>
          <button 
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 w-10 h-10 rounded-full flex items-center justify-center hover:shadow-[0_0_15px_#670F37] transition-all duration-300"
            style={{ 
              backgroundColor: "rgba(103, 15, 55, 0.2)",
              border: "1px solid #670F37",
              color: "white"
            }}
          >
            →
          </button>

          {/* Dots Navigation */}
          <div className="flex justify-center space-x-2 mt-8">
            {displayTestimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'w-8' : ''
                }`}
                style={{ 
                  backgroundColor: index === currentIndex ? '#670F37' : 'rgba(103, 15, 55, 0.3)',
                  boxShadow: index === currentIndex ? '0 0 10px #670F37' : 'none'
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// FAQ Accordion Component
const FAQAccordion: React.FC<{ faqs?: Array<{ question?: string; answer?: string; }> }> = ({ faqs }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const defaultFaqs = [
    {
      question: "What is Web3 and why should I consider a career in it?",
      answer: "Web3 represents the next evolution of the internet, built on blockchain technology. It offers decentralized applications, digital ownership, and new economic models. Careers in Web3 are growing rapidly with opportunities in development, design, community management, marketing, and more. The industry offers competitive salaries, remote work options, and the chance to be at the forefront of technological innovation."
    },
    {
      question: "How do I find legitimate Web3 jobs?",
      answer: "Our platform curates jobs from verified Web3 companies and projects. We manually review each listing to ensure legitimacy. You can filter by company reputation, salary range, and job type. Always research the company, check their online presence, and never pay for job applications. Our platform provides company profiles and reviews from community members to help you make informed decisions."
    },
    {
      question: "What skills do I need to work in Web3?",
      answer: "Web3 careers span both technical and non-technical roles. For developers: Solidity, Rust, JavaScript, Python, and blockchain fundamentals. For non-tech: community management, content creation, marketing, project management, and understanding of crypto economics. Soft skills like adaptability, continuous learning, and communication are equally important. Many resources are available online to learn these skills."
    },
    {
      question: "Are Web3 jobs really remote?",
      answer: "Yes, most Web3 jobs are remote-first or fully remote. The decentralized nature of blockchain technology aligns perfectly with distributed work. Companies in this space often have teams spread across the globe, embracing async communication and flexible schedules. Some positions may require occasional travel for conferences or team meetups."
    },
    {
      question: "How much can I earn in Web3?",
      answer: "Salaries in Web3 vary widely based on role, experience, and location. Entry-level positions typically start from $50k-$80k, while senior roles can range from $120k-$300k+. Executive positions and specialized roles can command even higher compensation. Many positions also include token allocations or equity. Our platform provides transparent salary information for most listings."
    },
    {
      question: "Do I need to be a developer to work in Web3?",
      answer: "Absolutely not! While developer roles are abundant, Web3 needs professionals in marketing, community management, design, legal, finance, operations, and more. Projects need people to build communities, create content, handle partnerships, manage operations, and navigate regulatory landscapes. Non-technical roles are equally important for project success."
    },
    {
      question: "How do I get started with no experience?",
      answer: "Start by learning the basics of blockchain and cryptocurrency. Join communities on Discord and Twitter, participate in discussions, and contribute to open-source projects. Take online courses, attend virtual meetups, and build a portfolio. Many projects welcome enthusiastic contributors who can grow into paid roles. Internships and entry-level positions are also available on our platform."
    },
    {
      question: "What's the hiring process like for Web3 jobs?",
      answer: "The hiring process varies but typically includes: initial screening, technical or skills assessment, team interviews, and sometimes a paid trial task. Many companies value passion and cultural fit alongside technical skills. The process may be faster than traditional tech companies, and you'll often interact directly with founders or core team members."
    }
  ];

  const displayFaqs = faqs || defaultFaqs;

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 px-4" style={{ backgroundColor: "#16020A" }}>
      <div className="container mx-auto max-w-4xl">
        <NeonGlow>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-12">
            Frequently Asked Questions
          </h2>
        </NeonGlow>

        <div className="space-y-4">
          {displayFaqs.map((faq, index) => (
            <div
              key={index}
              className="rounded-lg border transition-all duration-300"
              style={{ 
                borderColor: "#670F37",
                backgroundColor: "rgba(103, 15, 55, 0.05)"
              }}
            >
              {/* Question Button */}
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 flex justify-between items-center text-left hover:shadow-[0_0_10px_#670F37] transition-all duration-300 rounded-lg"
              >
                <span className="text-lg font-semibold text-white pr-8">
                  {faq.question}
                </span>
                <span 
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xl transition-transform duration-300"
                  style={{ 
                    backgroundColor: "rgba(103, 15, 55, 0.2)",
                    color: "#670F37",
                    transform: openIndex === index ? 'rotate(45deg)' : 'rotate(0)'
                  }}
                >
                  +
                </span>
              </button>

              {/* Answer Panel */}
              <div 
                className="overflow-hidden transition-all duration-300"
                style={{ 
                  maxHeight: openIndex === index ? '500px' : '0',
                  opacity: openIndex === index ? 1 : 0
                }}
              >
                <div className="px-6 pb-4 text-gray-300 border-t" style={{ borderColor: "#670F37" }}>
                  <p className="pt-4">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Footer Component
const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: 'Twitter', icon: '𝕏', url: 'https://twitter.com' },
    { name: 'Discord', icon: '💬', url: 'https://discord.com' },
    { name: 'LinkedIn', icon: '🔗', url: 'https://linkedin.com' },
    { name: 'GitHub', icon: '⌨️', url: 'https://github.com' },
    { name: 'Telegram', icon: '📱', url: 'https://telegram.org' },
  ];

  const footerLinks = [
    {
      title: "Platform",
      links: [
        { name: "Browse Jobs", url: "#" },
        { name: "Companies", url: "#" },
        { name: "Salaries", url: "#" },
        { name: "Resources", url: "#" },
      ]
    },
    {
      title: "For Candidates",
      links: [
        { name: "Create Profile", url: "#" },
        { name: "Job Alerts", url: "#" },
        { name: "Career Advice", url: "#" },
        { name: "Web3 Courses", url: "#" },
      ]
    },
    {
      title: "For Employers",
      links: [
        { name: "Post a Job", url: "#" },
        { name: "Pricing", url: "#" },
        { name: "Hire Developers", url: "#" },
        { name: "Enterprise", url: "#" },
      ]
    },
    {
      title: "Company",
      links: [
        { name: "About Us", url: "#" },
        { name: "Blog", url: "#" },
        { name: "Press", url: "#" },
        { name: "Contact", url: "#" },
      ]
    }
  ];

  return (
    <footer className="relative pt-20 pb-8 px-4" style={{ backgroundColor: "#0f0208" }}>
      <div className="container mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold mb-4" style={{ color: "#670F37" }}>
              Web3<span className="text-white">Career</span>
            </h3>
            <p className="text-gray-400 mb-4">
              The leading job platform for Web3 professionals. Find your dream role in the decentralized future.
            </p>
            <div className="flex space-x-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:shadow-[0_0_15px_#670F37]"
                  style={{ 
                    backgroundColor: "rgba(103, 15, 55, 0.2)",
                    border: "1px solid #670F37",
                    color: "white"
                  }}
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {footerLinks.map((column, index) => (
            <div key={index}>
              <h4 className="text-lg font-bold mb-4" style={{ color: "#670F37" }}>
                {column.title}
              </h4>
              <ul className="space-y-2">
                {column.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href={link.url}
                      className="text-gray-400 hover:text-[#670F37] transition-colors duration-300"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div 
          className="p-8 rounded-lg mb-8 border"
          style={{ 
            borderColor: "#670F37",
            background: "linear-gradient(135deg, rgba(103, 15, 55, 0.1) 0%, rgba(22, 2, 10, 0.9) 100%)"
          }}
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="text-xl font-bold text-white mb-2">Stay Updated</h4>
              <p className="text-gray-400">Get the latest Web3 jobs delivered to your inbox</p>
            </div>
            <div className="flex w-full md:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 md:w-64 px-4 py-3 rounded-l-lg focus:outline-none"
                style={{ 
                  backgroundColor: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid #670F37",
                  borderRight: "none",
                  color: "white"
                }}
              />
              <button
                className="px-6 py-3 rounded-r-lg font-semibold transition-all duration-300 hover:shadow-[0_0_20px_#670F37]"
                style={{ 
                  backgroundColor: "#670F37",
                  color: "white"
                }}
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t" style={{ borderColor: "rgba(103, 15, 55, 0.3)" }}>
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            © {currentYear} Web3Career. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-500 hover:text-[#670F37] text-sm transition-colors duration-300">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-500 hover:text-[#670F37] text-sm transition-colors duration-300">
              Terms of Service
            </a>
            <a href="#" className="text-gray-500 hover:text-[#670F37] text-sm transition-colors duration-300">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const Home: React.FC = () => {
  const { currentLanguage } = useLanguage();
  const defaultContent = languageMap.en as HomeContent;
  const pageContent = languageMap[currentLanguage?.code as keyof typeof languageMap] || defaultContent;
  
  // State for slider and pagination
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentJobPage, setCurrentJobPage] = useState(1);
  const productsRef = useRef<HTMLDivElement>(null);

  // Images arrays
  const productImages = [
    "https://bronnrocks.co.za/wp-content/uploads/2025/12/f58b5e31-e61a-4f84-abb0-724753a5a04e-300x300.png",
    "https://bronnrocks.co.za/wp-content/uploads/2025/11/Photoroom-20251120_085530_1-300x225.jpg",
    "https://bronnrocks.co.za/wp-content/uploads/2026/02/IMG_20260204_110209-Photoroom-300x300.jpg",
    "https://bronnrocks.co.za/wp-content/uploads/2025/11/Photoroom-20251125_085402_15-300x225.jpg",
    "https://bronnrocks.co.za/wp-content/uploads/2026/02/IMG_20260204_105012-Photoroom-300x300.jpg",
    "https://bronnrocks.co.za/wp-content/uploads/2025/11/Photoroom-20251125_095722_3-300x225.jpg",
    "https://bronnrocks.co.za/wp-content/uploads/2024/04/IMG-20240404-WA0173-150x150.jpg",
    "https://bronnrocks.co.za/wp-content/uploads/2025/06/WhatsApp-Image-2025-06-09-at-16.24.39_b3393471-225x300.jpg"
  ];

  const sliderImages = [
    "https://bronnrocks.co.za/wp-content/uploads/2025/08/The-Kyanite-Crystal-Meaning-1536x1152-1-400x250.webp",
    "https://bronnrocks.co.za/wp-content/uploads/2025/07/Article5_Blogpage_Rectangle-400x250.jpg",
    "https://bronnrocks.co.za/wp-content/uploads/2019/07/pexels-photo-634548.jpeg"
  ];

  const ovalImages = [
    "https://bronnrocks.co.za/wp-content/uploads/2025/07/brace-480x480.png",
    "https://bronnrocks.co.za/wp-content/uploads/2025/07/pea-480x480.png",
    "https://bronnrocks.co.za/wp-content/uploads/2025/07/chi-480x480.png",  
    "https://bronnrocks.co.za/wp-content/uploads/2025/07/silver-480x480.png",  
    "https://bronnrocks.co.za/wp-content/uploads/2025/05/WhatsApp-Image-2025-05-29-at-12.01.59_dbf12858-600x800.jpg",  
    "https://bronnrocks.co.za/wp-content/uploads/2025/06/aven-crown-300x300.png"
  ];

  // Page 2 tags from JSON
  const tags = pageContent.page2?.tags || [
    "ai analyst", "backend", "bitcoin", "blockchain", "community manager", "crypto", "cryptography", "cto", 
    "customer support", "dao", "data science", "defi", "design", "developer relations", "devops", "discord", 
    "economy designer", "entry level", "erc", "erc 20", "evm", "front end", "full stack", "gaming", 
    "ganache", "golang", "hardhat", "intern", "java", "javascript", "layer 2", "marketing", "mobile", 
    "moderator", "nft", "node", "non tech", "open source", "openzeppelin", "pay in crypto", "product manager", 
    "project manager", "react", "refi", "research", "ruby", "rust", "sales", "smart contract", "solana", 
    "solidity", "truffle", "web3 py", "web3js", "zero knowledge"
  ];

  // Updated Page 3 left side job cards as per your requirement
  const jobCards = [
    {
      time: "1d",
      location: "Europe (remote-first, with frequent regional travel)",
      tags: ["remote", "bitcoin"],
      company: "by Metana",
      role: "Web3 Solidity Bootcamp - Job Guaranteed 💯",
      description: "Learn job-ready web3 skills on your schedule with 1-on-1 support & get a job, or your money back.",
      salary: ""
    },
    {
      time: "",
      location: "",
      tags: [],
      company: "by Metana",
      role: "Bootcamp Info",
      description: "",
      salary: ""
    },
    {
      time: "",
      location: "",
      tags: [],
      company: "Fedi, Inc.",
      role: "Knight",
      description: "",
      salary: ""
    },
    {
      time: "1d",
      location: "Remote, but must be located in Brazil, Argentina, India, Thailand, Nigeria, or Kenya",
      tags: ["bitcoin", "remote"],
      company: "Fedi, Inc.",
      role: "Senior Blockchain Developer",
      description: "",
      salary: ""
    },
    {
      time: "5d",
      location: "Canada, the U.S., LATAM, Europe, Asia, Oceania",
      tags: ["dev", "senior", "blockchain", "angular", "golang"],
      company: "Lemon.io",
      role: "Senior Blockchain Developer",
      salary: "$70k - $172k"
    },
    {
      time: "6d",
      location: "Remote from within Europe",
      tags: ["engineer", "security", "remote", "aws", "blockchain"],
      company: "Hashgraph",
      role: "Product Security Engineer",
      salary: ""
    },
    {
      time: "6d",
      location: "Remote",
      tags: ["executive", "remote", "rust", "solana", "typescript"],
      company: "Genius",
      role: "VP Engineering",
      salary: "$200k - $300k"
    },
    {
      time: "10d",
      location: "Remote",
      tags: ["remote", "lead", "tech lead", "backend", "defi"],
      company: "Tether",
      role: "Technical Lead - Wallets (100% remote)",
      salary: ""
    },
    {
      time: "18d",
      location: "Remote",
      tags: ["community manager", "non tech", "lead", "bitcoin", "remote"],
      company: "Fedi, Inc.",
      role: "Community Spaces Lead",
      salary: ""
    },
    {
      time: "18d",
      location: "Remote",
      tags: ["lead", "bitcoin", "remote", "crypto"],
      company: "Fedi, Inc.",
      role: "On & Off Ramps Lead",
      salary: ""
    },
    {
      time: "20d",
      location: "Remote",
      tags: ["engineer", "blockchain", "architecture", "cosmos", "python"],
      company: "ZIGChain",
      role: "ZIGChain Blockchain Engineer",
      salary: "$120k - $150k"
    },
    {
      time: "21d",
      location: "Williamsburg, Brooklyn (Hybrid)",
      tags: ["backend", "engineer", "crypto", "defi", "golang"],
      company: "Blackwing",
      role: "Backend Engineer",
      salary: "$150k - $250k"
    },
    {
      time: "21d",
      location: "Williamsburg, Brooklyn (Hybrid)",
      tags: ["engineer", "front end", "crypto", "defi", "nextjs"],
      company: "Blackwing",
      role: "Front End Engineer",
      salary: "$130k - $250k"
    },
    {
      time: "23d",
      location: "Remote",
      tags: ["brand", "executive", "brand marketing", "crypto", "developer relations"],
      company: "RUNX",
      role: "Chief Brand & Industry Representative / Speaker (APAC)",
      salary: "$140k - $280k"
    },
    {
      time: "27d",
      location: "Remote",
      tags: ["brand", "design", "non tech", "lead", "senior"],
      company: "ZIGCHAIN",
      role: "Senior Brand & Design Systems Lead",
      salary: "$80k"
    },
    {
      time: "2h",
      location: "Taipei, Taiwan",
      tags: ["devops", "engineer", "aws", "blockchain", "docker"],
      company: "Binance",
      role: "DevOps Engineer Futures",
      salary: ""
    },
    {
      time: "3h",
      location: "Chicago, IL, United States",
      tags: ["accounting", "senior", "blockchain", "crypto", "solana"],
      company: "Coinflow Labs",
      role: "Senior Accountant",
      salary: "$82k - $86k"
    },
    {
      time: "6h",
      location: "New York, NY, United States",
      tags: ["business development", "sales", "non tech", "blockchain", "crypto"],
      company: "Fun.xyz",
      role: "Business Development iGaming",
      salary: "$155k - $205k"
    },
    {
      time: "6h",
      location: "Los Angeles, CA, United States",
      tags: ["vc", "analyst", "blockchain", "crypto"],
      company: "Lewis Hamilton Investments, LLC",
      role: "Crypto Venture Analyst",
      salary: "$105k - $120k"
    },
    {
      time: "6h",
      location: "New York, NY, United States",
      tags: ["sales", "non tech", "crypto", "remote"],
      company: "Staffings.ai",
      role: "Sales Development Representative",
      salary: "$20k - $80k"
    },
    {
      time: "6h",
      location: "New York, NY, United States",
      tags: ["finance", "non tech", "blockchain", "crypto", "defi"],
      company: "UEX Capital Holdings Inc",
      role: "Investment Associate",
      salary: "$54k - $95k"
    },
    {
      time: "7h",
      location: "London, United Kingdom",
      tags: ["executive", "quality assurance", "blockchain", "crypto", "defi"],
      company: "1inch",
      role: "Head of QA",
      salary: "$105k - $161k"
    },
    {
      time: "9h",
      location: "Remote",
      tags: ["executive", "blockchain", "crypto", "remote"],
      company: "ChainGPT",
      role: "Chief Executive Officer CEO AIVM Blockchain Americas",
      salary: "$105k - $163k"
    },
    {
      time: "9h",
      location: "Remote",
      tags: ["engineer", "senior", "ethereum", "blockchain", "hardhat"],
      company: "MLabs",
      role: "Senior Solidity Engineer",
      salary: "$81k - $96k"
    },
    {
      time: "9h",
      location: "Remote",
      tags: ["engineer", "blockchain", "crypto", "defi", "golang"],
      company: "MLabs",
      role: "Blockchain Engineer Indexers",
      salary: "$84k - $90k"
    },
    {
      time: "9h",
      location: "Remote",
      tags: ["compliance", "non tech", "engineer", "full stack", "dev"],
      company: "Coinbase",
      role: "Software Engineer Full Stack EAA Compliance",
      salary: "$147k - $174k"
    },
    {
      time: "11h",
      location: "Tysons Corner, VIRGINIA",
      tags: ["executive", "bitcoin", "blockchain"],
      company: "microstrategy1",
      role: "Government Affairs Director",
      salary: "$122k - $163k"
    },
    {
      time: "11h",
      location: "New York, NY, United States",
      tags: ["business development", "sales", "non tech", "partnership", "finance"],
      company: "Nasdaq",
      role: "Business Development and Partnerships Director Digital Assets",
      salary: "$112k - $207k"
    },
    {
      time: "23h",
      location: "Abu Dhabi, United Arab Emirates",
      tags: ["analyst", "data science", "blockchain", "java"],
      company: "Binance",
      role: "Business Intelligence Data Analyst MENA Region",
      salary: ""
    },
    {
      time: "1d",
      location: "New York, NY, United States",
      tags: ["finance", "non tech", "executive", "aws", "crypto"],
      company: "Kast",
      role: "Product Director Business Banking",
      salary: "$126k - $180k"
    }
  ];

  // Page 3 right side job description from JSON
  const jobDescription = pageContent.page3?.rightColumn?.jobDescription || `Job Description
We're seeking a Master for Europe to join the Fedi Order and help scale our mission of empowering communities worldwide through Freedom Technologies.
This is a senior regional leadership role responsible for building and operationalizing Fedi's European ecosystem. You will own execution across community growth, partnerships, and team development — working closely with global leadership to drive adoption and cultivate a high-performing network of Knights, Ambassadors, and partners across Europe.
You are accountable for outcomes.
You will set strategy, align teams, track performance, and ensure regional activity translates into measurable growth.
This role combines strategic leadership with operational ownership.

About the Fedi Order
The Fedi Order is a group of highly motivated, passionate individuals working to support Fedi in bringing hyperbitcoinization to their regions. United by a belief in the freedom of money and communication, we empower communities through hands-on support, real-world education, and expertise with everyday use of Freedom Technologies, helping build resilient local economies and better tools that help freedom scale.

AI-Enabled Leadership
Fedi is evolving toward more AI-augmented ways of operating. We value leaders who think in systems and proactively increase leverage through technology.

We expect you to be comfortable using AI tools to improve research, reporting, planning, and coordination. Experience building structured AI workflows, including automated reporting systems, research systems, or agentic setups, is a strong advantage.

Key Responsibilities
Regional Strategy & Growth
Define and execute Fedi's European growth strategy in alignment with global objectives and core GTM framework.
Identify priority markets and lead regional expansion efforts.
Drive outcomes through leadership of Knights and Ambassadors — setting goals, tracking performance, and ensuring accountability.
Recruit, onboard, and manage Knights while providing mentorship and leadership development.
Support Knights in coaching Ambassadors and translating strategy into local execution.
Community & Ecosystem Development
Establish and manage strategic partnerships with Bitcoin communities, organizers, educators, and ecosystem partners.
Support onboarding of communities and organizers into Fedi.
Lead regional collaborations, pilots, and special initiatives.
Represent Fedi at conferences, meetups, and ecosystem events.
Organize and host regional activations, workshops, and Fedi Sessions.
Cross-Functional Execution
Partner with Business Development to localize and implement GTM strategies.
Provide Marketing & Comms with regional content, success stories, use cases, and community insights.
Deliver structured feedback to Product & Engineering based on on-the-ground usage, friction, and emerging needs.
Support Operations in sourcing and coordinating local talent.
Performance & Operations
Own regional quarterly planning, budgeting, and performance reporting.
Track KPIs related to user acquisition, community engagement, retention, and conversion.
Maintain strong activity tracking and visibility across Knights and Ambassadors.
Provide regular strategic updates to global leadership.
Requirements
7+ years in senior community, ecosystem, growth, or regional leadership roles.
2-3+ years in Bitcoin, open-source, or decentralized ecosystems.
Experience leading multi-country or regional teams.
Strong European Bitcoin/tech network.
Proven ability to drive results through others.
Experience managing partnerships and cross-functional stakeholders.
Comfort owning planning, budgets, and reporting.
Experience using AI tools to enhance productivity and operational effectiveness.
Fluent English; additional European languages preferred.
Willingness to travel across Europe.
Strong alignment with financial sovereignty and freedom technologies.
Benefits
Salary: We offer a competitive salary package based on your skills, experience, and expertise, as well as stock options.

Paid Vacation: We believe in a healthy work-life balance, so we offer employees the flexibility to take as much vacation time as they need to recharge and return refreshed.

Travel: As a global company, we offer opportunities to travel to different parts of the world to attend conferences, events, and industry-related activities—an opportunity to expand your knowledge and professional network.

Training and Mentorship: At Fedi, we invest in your personal and professional growth. We offer financial resources for personal development and leadership training sessions to help you continuously improve and advance your career.

Equipment: We contribute to work-related expenses, ensuring you have the tools you need to perform your job effectively.

Join Us
If you're excited about building community-powered financial infrastructure and believe independent communities can create a better world, we'd love to hear from you.

Please send your CV to job@fedi.xyz.

About Fedi
Fedi empowers communities to secure and use their money and data with Fedimint. We connect community with freedom technologies like Bitcoin to help build decentralized, community-owned financial infrastructure.`;

  const applyButton = pageContent.page3?.rightColumn?.applyButton || "Apply Now";

  // Page 4 sections from JSON
  const page4Sections = pageContent.page4?.sections || [
    {
      title: "Remote Web3 Jobs",
      description: "Find remote crypto jobs. We offer a variety of remote crypto jobs, including web3 developer, front-end, and back-end developers and customer support. Apply from anywhere in the world and join this exciting industry.",
      items: [
        "Backend Remote Web3 Jobs", "Customer Support Remote Web3 Jobs", "Defi Remote Web3 Jobs", 
        "Design Remote Web3 Jobs", "Dev Entry Level Remote Web3 Jobs", "Dev Remote Web3 Jobs",
        "Front End Remote Web3 Jobs", "Full Stack Remote Web3 Jobs", "Golang Remote Web3 Jobs",
        "Javascript Remote Web3 Jobs", "Junior Dev Remote Web3 Jobs", "Mobile Remote Web3 Jobs",
        "Nft Remote Web3 Jobs", "React Remote Web3 Jobs", "Remote Smart Contract Web3 Jobs",
        "Remote Solidity Web3 Jobs", "Remote Tech Lead Web3 Jobs", "Rust Remote Web3 Jobs",
        "Solana Remote Web3 Jobs"
      ]
    },
    {
      title: "Remote Non-Tech Web3 Jobs",
      description: "Start your remote non-tech crypto careers in web3 projects. We offer a range of exciting opportunities for professionals with a passion for crypto. Marketing, sales, design, and other remote non-tech web3 jobs.",
      items: [
        "Community Manager Remote Web3 Jobs", "Copywriting Remote Web3 Jobs", 
        "Entry Level Non Tech Remote Web3 Jobs", "Entry Level Non Tech Remote Web3 Jobs",
        "Hr Remote Web3 Jobs", "Junior Non Tech Remote Web3 Jobs", "Marketing Remote Web3 Jobs",
        "Product Manager Remote Web3 Jobs", "Project Manager Remote Web3 Jobs",
        "Recruiter Remote Web3 Jobs", "Sales Remote Web3 Jobs", "Social Media Remote Web3 Jobs"
      ]
    },
    {
      title: "Web3 Developer Salaries",
      description: "Check cryptocurrency jobs salary base by location, job role, seniority, and company. Our data is updated every hour to ensure that you have the most accurate and up-to-date information possible. Know if you are getting paid fairly according to the market and find the best blockchain developer job.",
      items: [
        "Crypto Salaries", "Ethereum Developer Salaries", "NFT Salaries", "Cryptography Salaries",
        "Python Developer Salaries", "Unity Developer Salaries", "Solana Developer Salaries",
        "iOS Developer Salaries", "C Plus Plus Developer Salaries", "C Developer Salaries",
        "Android Developer Salaries", "Solidity Developer Salaries", "Flutter Developer Salaries",
        "Blockchain Developer Salaries", "Javascript Developer Salaries",
        "Smart Contract Developer Salaries", "Backend Developer Salaries", "CTO Salaries",
        "Front-end Developer Salaries", "Full Stack Developer Salaries", "Lead Developer Salaries",
        "Senior Developer Salaries", "Junior Developer Salaries", "Architect Developer Salaries",
        "Rust Developer Salaries", "Golang Developer Salaries", "React Developer Salaries",
        "Node.js Developer Salaries", "Java Developer Salaries", "Mobile Developer Salaries",
        "DevOps Engineer Salaries", "Machine Learning Engineer Salaries", "QA Engineer Salaries",
        "AI Engineer Salaries", "Quantitative Developer Salaries", "Solana Developer Salaries",
        "Ethereum Developer Salaries"
      ]
    },
    {
      title: "Web3 Non-Tech Salaries",
      description: "Find out what your earning potential could be in web3 non-technical roles in our crypto job board. We feature a comprehensive database of web3 non-tech salaries, including salaries for positions in sales, marketing, project management, and more.",
      items: [
        "Legal Salaries", "HR Salaries", "Community Manager Salaries", "Marketing Salaries",
        "Sales Salaries", "Product Manager Salaries", "Project Manager Salaries",
        "Social Media Salaries", "Design Salaries", "Finance Salaries", "Lead Salaries",
        "Senior Salaries", "Junior Salaries", "Recruiter Salaries"
      ]
    },
    {
      title: "Top Web3 Cities",
      description: "Our website makes it easy to find cryptocurrency jobs near you. Simply enter your location and browse through a range of cryptocurrency jobs in your area. Check jobs web3 jobs at your city and a country.",
      items: [
        "Web3 Jobs in Amsterdam", "Web3 Jobs in Atlanta", "Web3 Jobs in Austin",
        "Web3 Jobs in Bangkok", "Web3 Jobs in Berlin", "Web3 Jobs in Boston",
        "Web3 Jobs in Chicago", "Web3 Jobs in Dubai", "Web3 Jobs in Dublin",
        "Web3 Jobs in Hong Kong", "Web3 Jobs in Lisbon", "Web3 Jobs in London",
        "Web3 Jobs in Los Angeles", "Web3 Jobs in New York", "Web3 Jobs in San Francisco",
        "Web3 Jobs in Singapore", "Web3 Jobs in Sydney", "Web3 Jobs in Tel Aviv",
        "Web3 Jobs in Toronto", "Web3 Jobs in Vancouver"
      ]
    },
    {
      title: "Top Regions for Web3 Careers",
      description: "We feature a comprehensive database of the top regions for jobs in cryptocurrency companies. You can easily explore your options and find the perfect location for your career in crypto.",
      items: ["Asia", "Europe", "Africa", "Oceania", "North America", "South America"]
    },
    {
      title: "Learn With Our Web3 Job Platform",
      description: "Want to learn web3 and how it's changing the world? Our website features a variety of resources and learning materials to help you get up to speed. From beginner's guides to more advanced topics. Start your career in web3.",
      items: [
        "Article", "Book", "Bootcamp", "Challenge", "Course", "Interview", "News", "Open Source",
        "Tutorial", "Video", "Whitepaper", "Advanced", "Beginner", "Intermediate", "A16z", "Ai",
        "Bitcoin", "Blockchain", "Blockchain Engineer", "Btc", "Career Advice", "Clojure",
        "Community Manager", "Computer Science", "Crypto", "Cryptography", "Css", "Dao", "Dapp",
        "Defi", "Discord", "Eos", "Erc", "Erc 20", "Ethereum", "Finance", "Ganache", "Gpt",
        "Hardhat", "Hr", "Interview Questions", "Java", "Javascript", "Machine Learning",
        "Nextjs", "Nft", "Nlp", "Node", "Non Tech", "Openzeppelin", "Php", "Polygon", "Prompt",
        "Python", "React", "Recruiter", "Remix", "Ruby", "Rust", "Security", "Smart Contract",
        "Solana", "Solidity", "Sql", "Tezos", "Truffle", "Typescript", "Web3", "Web3 Py",
        "Web3js", "Zero Knowledge", "Zk Snark"
      ]
    },
    {
      title: "Hire Web3 Developers",
      description: "Find experienced and skilled Web3 developers ready to bring their expertise to your team. Browse through profiles and view portfolios. Filter by location, experience and the salary. Hire the best web3 developers ready to work in hiring crypto companies.",
      items: [
        "Web3 AI Developers", "Web3 Analysts", "Web3 Android Developers", "Blockchain Developers",
        "Web3 C++ Developers", "Web3 Community Managers", "Web3 Copywriting Experts", "Web3 CTO",
        "Web3 Customer Support Representatives", "Web3 Data Scientists", "Web3 Designers",
        "Web3 DevOps", "Web3 .Net Developers", "economy-designers", "Web3 Event Managers",
        "Web3 Flutter Developers", "Web3 Front End Developers", "Web3 Full Stack Developers",
        "Web3 Game Developers", "Web3 Golang Developers", "Web3 HRs", "Web3 iOS Developers",
        "Web3 Java Developers", "Web3 KYC Experts", "Web3 Legal Experts", "Web3 Marketers",
        "Men in Web3", "Web3 Node.js Developers", "Others in Web3", "Web3 PHP Developers",
        "Web3 Product Managers", "Web3 Project Managers", "Web3 Prompt Engineers",
        "Web3 Python Developers", "Web3 QA Engineers", "Web3 React Native Developers",
        "Web3 Recruiters", "Web3 Ruby Developers", "Web3 Rust Developers",
        "Web3 Sales Representatives", "Web3 Scala Developers", "Web3 Security Experts",
        "Web3 SEO Experts", "Web3 Social Media Experts", "Solana Developers",
        "Solidity Developers", "Web3 Ux Researcher Experts", "Web3 Developers", "Women in Web3"
      ]
    },
    {
      title: "Benefits",
      description: "With employment benefits filter you can easily search for jobs in blockchain that are aligns with your priorities. From flexible hours and to pay in crypto to healthcare and retirement.",
      items: [
        "4 Day Work Week", "401(k) plan", "Async", "Company retreats", "Coworking budget",
        "Dental insurance", "Distributed team", "Equity compensation", "Free gym membership",
        "FSA", "Home office budget", "HSA", "Learning budget", "Medical insurance",
        "Mental wellness budget", "Pay in crypto", "Profit sharing", "Pseudonymous", "PTO",
        "Unlimited vacation", "Vision insurance"
      ]
    },
    {
      title: "More",
      description: "Explore exciting career opportunities in the world of blockchain technology. Join a team at the forefront of innovation and shape the future with careers in blockchain.",
      items: [
        "Laser eyes generator", "What is Web3?", "FAQ", "Web3 Companies", "Top Growing Web3 Companies",
        "Twitter", "Discord", "Hire Web3 Developers", "Advertise", "Podcast", "Web3 Jobs API", "Post"
      ]
    }
  ];

  // Pagination logic
  const jobsPerPage = 10;
  const totalJobPages = Math.ceil(jobCards.length / jobsPerPage);
  const paginatedJobs = jobCards.slice(
    (currentJobPage - 1) * jobsPerPage,
    currentJobPage * jobsPerPage
  );

  const scrollToProduct = (index: number) => {
    if (productsRef.current) {
      const scrollAmount = index * 320;
      productsRef.current.scrollTo({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20" style={{ fontFamily: "Inter, sans-serif", backgroundColor: "transparent" }}>
      <MatrixRain />

      {/* Page 1: Web3 Hero with typing effect and gradient background */}
      <section className="min-h-screen relative px-4 sm:px-6 md:px-8 py-20 flex items-center" style={{ backgroundColor: "rgba(22, 2, 10, 0.85)" }}>
        <div className="container mx-auto text-center">
          <NeonGlow>
            <h1 className="text-5xl sm:text-5xl md:text-3xl lg:text-5xl xl:text-8xl font-bold mb-8">
              {pageContent.page1?.heading1 || "WEB3 IS"}{" "}
              <TypingEffect 
                texts={[pageContent.page1?.heading2 || "GOING", "HIRING", "GROWING", "CHANGING", "FUTURE"]}
                className="border-r-4 pr-2" 
              />
            </h1>
          </NeonGlow>
          
          <GradientCircle>
            <div className="space-y-6 max-w-4xl mx-auto">
              <p className="text-lg sm:text-xl md:text-2xl text-white">
                {pageContent.page1?.description || "Browse 71,822 blockchain jobs in web3 at 7,116 projects. Filter the best remote crypto jobs by salary, location, and skills."}
              </p>
              
              <p className="text-base sm:text-lg text-gray-300">{pageContent.page1?.subText || "web3.career is now part of the"}</p>
              <p className="text-2xl sm:text-3xl font-bold" style={{ color: "#670F37" }}>Bondex Ecosystem</p>
              
              <p className="text-base sm:text-lg text-gray-300">{pageContent.page1?.partnerText || "Receive emails of new Web3 Jobs"}</p>
            </div>
          </GradientCircle>
          
          {/* Image at the end of page 1 */}
          <div className="mt-0 w-full h-full">
            <img 
              src={pageContent.page1?.mainImage || "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2065"}
              alt="Web3 Career"
              className="w-full h-full rounded-xl shadow-2xl border-4"
              style={{ borderColor: "#670F37" }}
            />
          </div>
        </div>
      </section>

      {/* Page 2: Tags - Grid layout */}
      <section className="py-20 px-4" style={{ backgroundColor: "#16020A" }}>
        <div className="container mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-10 xl:grid-cols-12 gap-4">
            {tags.map((tag, index) => (
              <span
                key={index}
                className="px-4 py-1 border bg-transparent text-center rounded-lg text-[10px] sm:text-[13px] hover:shadow-[0_0_15px_#670F37] transition-all duration-300 cursor-pointer"
                style={{ 
                  borderColor: "white", 
                  color: "white",
                  backgroundColor: "transparent",
                  backdropFilter: "blur(5px)" ,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Page 3: Two column scrollable sections with pagination */}
      <section className="py-20 px-4" style={{ backgroundColor: "#16020A" }}>
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left column - Job cards with pagination */}
            <div>
              <div className="h-[800px] overflow-y-auto pr-4 space-y-4 scrollbar-thin" style={{ scrollbarColor: "#670F37 #16020A" }}>
                {paginatedJobs.map((job, index) => (
                  <div
                    key={index}
                    className="p-4 sm:p-6 rounded-lg transition-all duration-300 hover:scale-105 cursor-pointer hover:shadow-[0_0_20px_#670F37]"
                    style={{ 
                      backgroundColor: "#16020A",
                      borderLeft: `4px solid #670F37`,
                      backdropFilter: "blur(5px)"
                    }}
                  >
                    <div className="flex flex-col space-y-2">
                      <div className="flex justify-between items-start">
                        <span className="text-xs sm:text-sm text-gray-400">{job.time}</span>
                        {job.salary && <span className="text-xs sm:text-sm font-bold" style={{ color: "#670F37" }}>{job.salary}</span>}
                      </div>
                      <p className="text-xs sm:text-sm text-gray-300">{job.location}</p>
                      <div className="flex flex-wrap gap-1 sm:gap-2 my-1 sm:my-2">
                        {job.tags?.map((tag, i) => (
                          <span 
                            key={i} 
                            className="px-1.5 sm:px-2 py-0.5 sm:py-1 rounded text-xs"
                            style={{ 
                              backgroundColor: "#670F37",
                              color: "white"
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <p className="text-xs text-gray-400">{job.company}</p>
                      <h3 className="text-sm sm:text-base md:text-lg font-bold text-white">{job.role}</h3>
                      {job.description && (
                        <p className="text-xs sm:text-lg text-gray-300 mt-1">{job.description}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Pagination */}
              <Pagination 
                currentPage={currentJobPage}
                totalPages={totalJobPages}
                onPageChange={setCurrentJobPage}
              />
            </div>

            {/* Right column - Job description */}
            <div className="h-[800px] overflow-y-auto pl-4 scrollbar-thin" style={{ scrollbarColor: "#670F37 #16020A" }}>
              <div className="prose prose-invert max-w-none">
                <div 
                  className="whitespace-pre-wrap font-sans p-4 sm:p-6 rounded-lg border text-base"
                  style={{ 
                    color: "white",
                    backgroundColor: "rgba(103, 15, 55, 0.05)",
                    borderColor: "#670F37"
                  }}
                >
                  {jobDescription}
                </div>
                <button 
                  className="mt-4 sm:mt-6 px-6 sm:px-8 py-2 sm:py-3 rounded-full font-bold w-full transition-all duration-300 hover:shadow-[0_0_20px_#670F37]"
                  style={{ 
                    backgroundColor: "#670F37",
                    color: "white"
                  }}
                >
                  {applyButton}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Page 4: Vertical cards with all sections */}
      <section className="py-20 px-4" style={{ backgroundColor: "#16020A" }}>
        <div className="container mx-auto">
          <div className="space-y-6 sm:space-y-8">
            {page4Sections.map((section, index) => (
              <div
                key={index}
                className="p-4 sm:p-6 md:p-8 rounded-lg border hover:shadow-[0_0_30px_#670F37] transition-all duration-500"
                style={{ 
                  backgroundColor: "rgba(103, 15, 55, 0.05)",
                  borderColor: "#670F37"
                }}
              >
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 sm:mb-4" style={{ color: "lightgray" }}>{section.title}</h2>
                <p className="text-sm sm:text-base text-gray-300 mb-4 sm:mb-6">{section.description}</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-3">
                  {section.items?.map((item, itemIndex) => (
                    <span 
                      key={itemIndex}
                      className="px-2 sm:px-3 py-1.5 sm:py-2 rounded text-xs sm:text-sm hover:shadow-[0_0_10px_#670F37] transition-all duration-300 cursor-pointer truncate"
                      style={{ 
                        backgroundColor: "rgba(255, 255, 255, 0.05)",
                        color: "white",
                        borderLeft: `2px solid #670F37`
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Page 5: Testimonials Slider */}
      <TestimonialSlider testimonials={pageContent.page11?.testimonials} />

      {/* Page 6: FAQ Accordion */}
      <FAQAccordion faqs={pageContent.page12?.faqs} />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;