// components/Shared/JobCategoryPage.tsx
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronLeft, ChevronRight, Filter, X, Briefcase, MapPin, Clock, DollarSign } from 'lucide-react';
import { Job, JobCategoryPageProps, PaginationProps } from '../../types/jobs';
import { getJobsByCategory } from '../../pages/data/jobs';
import ApplicationModal from './ApplicationModal';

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

// Pagination Component
const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  const getPageNumbers = (): number[] => {
    const pages: number[] = [];

    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else if (currentPage <= 3) {
      for (let i = 1; i <= 5; i++) {
        pages.push(i);
      }
    } else if (currentPage >= totalPages - 2) {
      for (let i = totalPages - 4; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      for (let i = currentPage - 2; i <= currentPage + 2; i++) {
        pages.push(i);
      }
    }

    return pages;
  };

  return (
    <div className="flex justify-center items-center space-x-4 mt-8">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-4 py-2 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-[0_0_15px_#670F37] transition-all duration-300"
        style={{ backgroundColor: "rgba(103, 15, 55, 0.2)", color: "white", border: "1px solid #670F37" }}
      >
        <ChevronLeft className="w-4 h-4" />
      </button>
      
      <div className="flex space-x-2">
        {getPageNumbers().map((pageNum) => (
          <button
            key={pageNum}
            onClick={() => onPageChange(pageNum)}
            className={`w-10 h-10 rounded-lg transition-all duration-300 ${
              currentPage === pageNum ? 'shadow-[0_0_15px_#670F37]' : ''
            }`}
            style={{ 
              backgroundColor: currentPage === pageNum ? '#670F37' : 'rgba(103, 15, 55, 0.2)',
              border: '1px solid #670F37',
              color: 'white'
            }}
          >
            {pageNum}
          </button>
        ))}
      </div>

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-4 py-2 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-[0_0_15px_#670F37] transition-all duration-300"
        style={{ backgroundColor: "rgba(103, 15, 55, 0.2)", color: "white", border: "1px solid #670F37" }}
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
};

// Job Card Component
const JobCard: React.FC<{ 
  job: Job; 
  isSelected: boolean;
  onClick: () => void;
}> = ({ job, isSelected, onClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      onClick={onClick}
      className="p-4 sm:p-6 rounded-lg transition-all duration-300 cursor-pointer"
      style={{ 
        backgroundColor: "#16020A",
        borderLeft: `4px solid ${isSelected ? '#670F37' : 'rgba(103, 15, 55, 0.3)'}`,
        border: isSelected ? '1px solid #670F37' : 'none',
        boxShadow: isSelected ? '0 0 20px rgba(103, 15, 55, 0.5)' : 'none'
      }}
    >
      <div className="flex flex-col space-y-2">
        <div className="flex justify-between items-start">
          <span className="text-xs sm:text-sm text-gray-400 flex items-center">
            <Clock className="w-3 h-3 mr-1" />
            {job.time}
          </span>
          {job.salary && (
            <span className="text-xs sm:text-sm font-bold flex items-center" style={{ color: "#670F37" }}>
              <DollarSign className="w-3 h-3 mr-1" />
              {job.salary}
            </span>
          )}
        </div>
        
        <p className="text-xs sm:text-sm text-gray-300 flex items-start">
          <MapPin className="w-3 h-3 mr-1 mt-0.5 flex-shrink-0" />
          <span>{job.location}</span>
        </p>
        
        <div className="flex flex-wrap gap-1 sm:gap-2 my-1 sm:my-2">
          {job.tags?.slice(0, 4).map((tag, i) => (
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
          {job.tags?.length > 4 && (
            <span className="px-1.5 sm:px-2 py-0.5 sm:py-1 rounded text-xs bg-gray-700 text-white">
              +{job.tags.length - 4}
            </span>
          )}
        </div>
        
        <p className="text-xs text-gray-400 flex items-center">
          <Briefcase className="w-3 h-3 mr-1" />
          {job.company}
        </p>
        
        <h3 className="text-sm sm:text-base md:text-lg font-bold text-white">{job.role}</h3>
        
        {job.description && (
          <p className="text-xs sm:text-sm text-gray-300 mt-1 line-clamp-2">{job.description}</p>
        )}
      </div>
    </motion.div>
  );
};

// Job Detail Component
const JobDetail: React.FC<{ 
  job: Job | null; 
  onApply: () => void;
  applyButtonText: string;
}> = ({ job, onApply, applyButtonText }) => {
  if (!job) {
    return (
      <div 
        className="h-[800px] flex items-center justify-center p-8 rounded-lg border"
        style={{ 
          backgroundColor: "rgba(103, 15, 55, 0.05)",
          borderColor: "#670F37"
        }}
      >
        <p className="text-gray-400 text-center">
          Select a job to view details
        </p>
      </div>
    );
  }

  return (
    <div className="h-[800px] overflow-y-auto pr-2 scrollbar-thin" style={{ scrollbarColor: "#670F37 #16020A" }}>
      <div className="prose prose-invert max-w-none">
        <div 
          className="p-6 rounded-lg border"
          style={{ 
            backgroundColor: "rgba(103, 15, 55, 0.05)",
            borderColor: "#670F37"
          }}
        >
          {/* Job Header */}
          <div className="mb-6 pb-4 border-b" style={{ borderColor: "#670F37" }}>
            <h2 className="text-2xl font-bold text-white mb-2">{job.role}</h2>
            <p className="text-lg" style={{ color: "#670F37" }}>{job.company}</p>
            
            <div className="flex flex-wrap gap-4 mt-4">
              <div className="flex items-center text-sm text-gray-400">
                <MapPin className="w-4 h-4 mr-1" />
                {job.location}
              </div>
              <div className="flex items-center text-sm text-gray-400">
                <Clock className="w-4 h-4 mr-1" />
                Posted {job.time} ago
              </div>
              {job.salary && (
                <div className="flex items-center text-sm font-bold" style={{ color: "#670F37" }}>
                  <DollarSign className="w-4 h-4 mr-1" />
                  {job.salary}
                </div>
              )}
            </div>
          </div>

          {/* Tags/Skills */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-white mb-3">Required Skills</h3>
            <div className="flex flex-wrap gap-2">
              {job.tags?.map((tag, i) => (
                <span 
                  key={i}
                  className="px-3 py-1 rounded-full text-sm"
                  style={{ 
                    backgroundColor: "#670F37",
                    color: "white"
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Job Description */}
          {job.description && (
            <div className="mb-6">
              <h3 className="text-lg font-bold text-white mb-3">Job Description</h3>
              <div className="whitespace-pre-wrap text-gray-300 text-sm leading-relaxed">
                {job.description}
              </div>
            </div>
          )}

          {/* Requirements */}
          {job.requirements && job.requirements.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-bold text-white mb-3">Requirements</h3>
              <ul className="list-disc pl-5 space-y-1">
                {job.requirements.map((req, i) => (
                  <li key={i} className="text-gray-300 text-sm">{req}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Benefits */}
          {job.benefits && job.benefits.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-bold text-white mb-3">Benefits</h3>
              <ul className="list-disc pl-5 space-y-1">
                {job.benefits.map((benefit, i) => (
                  <li key={i} className="text-gray-300 text-sm">{benefit}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Apply Button */}
          <button 
            onClick={onApply}
            className="mt-6 px-8 py-3 rounded-full font-bold w-full transition-all duration-300 hover:shadow-[0_0_20px_#670F37]"
            style={{ 
              backgroundColor: "#670F37",
              color: "white"
            }}
          >
            {applyButtonText}
          </button>
        </div>
      </div>
    </div>
  );
};

// Filter Sidebar Component
const FilterSidebar: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onFilterChange: (filters: any) => void;
  content: any;
}> = ({ isOpen, onClose, onFilterChange, content }) => {
  const [filters, setFilters] = useState({
    jobType: [] as string[],
    experience: [] as string[],
    remote: false,
    salary: [0, 300000]
  });

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, x: -300 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -300 }}
        className="fixed left-0 top-0 h-full w-80 z-50 p-6 overflow-y-auto"
        style={{
          backgroundColor: "#16020A",
          borderRight: "1px solid #670F37",
          boxShadow: "5px 0 30px rgba(103, 15, 55, 0.5)"
        }}
      >
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-white">Filters</h3>
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-gray-800 transition-colors"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Job Type Filter */}
        <div className="mb-6">
          <h4 className="text-white font-semibold mb-3">Job Type</h4>
          <div className="space-y-2">
            {['fullTime', 'partTime', 'contract', 'internship'].map((type) => (
              <label key={type} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  className="form-checkbox"
                  style={{ accentColor: "#670F37" }}
                  onChange={(e) => {
                    const newTypes = e.target.checked
                      ? [...filters.jobType, type]
                      : filters.jobType.filter(t => t !== type);
                    setFilters({ ...filters, jobType: newTypes });
                    onFilterChange({ ...filters, jobType: newTypes });
                  }}
                />
                <span className="text-gray-300 text-sm">
                  {content[type] || type}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Experience Level */}
        <div className="mb-6">
          <h4 className="text-white font-semibold mb-3">Experience Level</h4>
          <div className="space-y-2">
            {['entry', 'junior', 'mid', 'senior', 'lead', 'executive'].map((level) => (
              <label key={level} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  className="form-checkbox"
                  style={{ accentColor: "#670F37" }}
                />
                <span className="text-gray-300 text-sm capitalize">{level}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Remote Only */}
        <div className="mb-6">
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              className="form-checkbox"
              style={{ accentColor: "#670F37" }}
              onChange={(e) => {
                setFilters({ ...filters, remote: e.target.checked });
                onFilterChange({ ...filters, remote: e.target.checked });
              }}
            />
            <span className="text-gray-300 text-sm">Remote Only</span>
          </label>
        </div>

        {/* Apply Filters Button */}
        <button
          onClick={onClose}
          className="w-full py-3 rounded-lg font-semibold transition-all duration-300 hover:shadow-[0_0_20px_#670F37]"
          style={{
            backgroundColor: "#670F37",
            color: "white"
          }}
        >
          Apply Filters
        </button>
      </motion.div>
    </AnimatePresence>
  );
};

// Main CategoryPage Component
export const JobCategoryPage: React.FC<JobCategoryPageProps> = ({
  category,
  categoryTitle,
  pageContent,
  isLoading,
  featuredJobs = []
}) => {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [showFilters, setShowFilters] = useState<boolean>(false);
  const [showApplicationModal, setShowApplicationModal] = useState<boolean>(false);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [jobsLoading, setJobsLoading] = useState<boolean>(true);
  const itemsPerPage = 10;

  // Load jobs for this category
  useEffect(() => {
    setJobsLoading(true);
    try {
      const categoryJobs = getJobsByCategory(category);
      setJobs(categoryJobs);
      
      // Set first job as selected by default
      if (categoryJobs.length > 0 && !selectedJob) {
        setSelectedJob(categoryJobs[0]);
      }
    } catch (error) {
      console.error('Error loading jobs:', error);
    } finally {
      setJobsLoading(false);
    }
  }, [category]);

  // Filter jobs based on search
  const filteredJobs = useMemo(() => {
    if (!searchQuery.trim()) return jobs;
    
    return jobs.filter(job =>
      job.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [searchQuery, jobs]);

  // Calculate pagination
  const totalPages = Math.ceil(filteredJobs.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredJobs.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };

  const handleApply = () => {
    setShowApplicationModal(true);
  };

  const handleApplicationSubmit = (formData: any) => {
    console.log('Application submitted:', formData);
    setShowApplicationModal(false);
    alert('Application submitted successfully!');
  };

  if (isLoading || jobsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#16020A" }}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 mx-auto mb-4" style={{ borderColor: "#670F37" }}></div>
          <p className="text-white" style={{ color: "#670F37" }}>Loading jobs...</p>
        </div>
      </div>
    );
  }

  if (!pageContent) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#16020A" }}>
        <div className="text-center">
          <p className="text-white mb-4">Failed to load content</p>
          <button 
            onClick={() => window.location.reload()}
            className="px-6 py-2 rounded-lg"
            style={{ backgroundColor: "#670F37", color: "white" }}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20 py-12" style={{ fontFamily: "Inter, sans-serif", backgroundColor: "#16020A" }}>
      <MatrixRain />

      {/* Header */}
      <div className="mb-12">
        <NeonGlow>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-4">
            {pageContent.title || "Web3 Jobs"}
          </h1>
        </NeonGlow>
        <p className="text-center text-gray-400 max-w-3xl mx-auto">
          {pageContent.subtitle || "Find the best remote Web3 jobs"}
        </p>
      </div>

      {/* Search and Filter Bar */}
      <div className="max-w-4xl mx-auto mb-8">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder={pageContent.searchPlaceholder || "Search jobs..."}
              className="block w-full pl-10 pr-3 py-3 rounded-lg focus:outline-none transition-all duration-300"
              style={{ 
                backgroundColor: "rgba(255, 255, 255, 0.05)",
                border: "1px solid #670F37",
                color: "white"
              }}
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>
          <button
            onClick={() => setShowFilters(true)}
            className="px-4 py-3 rounded-lg transition-all duration-300 hover:shadow-[0_0_15px_#670F37]"
            style={{ 
              backgroundColor: "rgba(103, 15, 55, 0.2)",
              border: "1px solid #670F37",
              color: "white"
            }}
          >
            <Filter className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Filter Sidebar */}
      <FilterSidebar
        isOpen={showFilters}
        onClose={() => setShowFilters(false)}
        onFilterChange={(filters) => console.log('Filters:', filters)}
        content={pageContent}
      />

      {/* Main Content - Two Column Layout */}
      <section className="py-8">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left column - Job cards */}
            <div>
              <div className="mb-4 text-gray-400">
                {filteredJobs.length === 0 ? (
                  pageContent.noResults || "No jobs found"
                ) : (
                  (pageContent.showingResults || "Showing {current} of {total} jobs")
                    .replace('{current}', currentItems.length.toString())
                    .replace('{total}', filteredJobs.length.toString())
                )}
              </div>
              
              <div className="h-[600px] lg:h-[800px] overflow-y-auto pr-4 space-y-4 scrollbar-thin" style={{ scrollbarColor: "#670F37 #16020A" }}>
                {currentItems.map((job) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    isSelected={selectedJob?.id === job.id}
                    onClick={() => setSelectedJob(job)}
                  />
                ))}
              </div>
              
              {/* Pagination */}
              {totalPages > 1 && (
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              )}
            </div>

            {/* Right column - Job details */}
            <div className="hidden lg:block">
              <JobDetail
                job={selectedJob}
                onApply={handleApply}
                applyButtonText={pageContent.applyNow || "Apply Now"}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Application Modal */}
      {selectedJob && (
        <ApplicationModal
          isOpen={showApplicationModal}
          onClose={() => setShowApplicationModal(false)}
          job={selectedJob}
          onApply={handleApplicationSubmit}
          content={pageContent.application || {}}
        />
      )}
    </div>
  );
};