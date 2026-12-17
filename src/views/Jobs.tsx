// pages/Jobs.tsx
import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { JobCategoryPage } from '../components/Shared/JobCategoryPage';

// Import language files
import enJobs from '../data/text/en/jobs.json';

const Jobs: React.FC = () => {
  const { currentLanguage } = useLanguage();
  const [pageContent, setPageContent] = useState<any>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    // Simplified loading - always use English for now to avoid issues
    try {
      // Use English directly to avoid language mapping issues
      setPageContent(enJobs.pages.allJobs);
    } catch (err) {
      console.error('Failed to load jobs content:', err);
      // Fallback content
      setPageContent({
        title: "Web3 Jobs",
        subtitle: "Find the best remote Web3 jobs",
        searchPlaceholder: "Search jobs...",
        viewDetails: "View Job",
        applyNow: "Apply Now",
        noResults: "No jobs found",
        showingResults: "Showing {current} of {total} jobs"
      });
    } finally {
      // Add a small delay to show loading state (optional)
      setTimeout(() => {
        setIsLoading(false);
      }, 500);
    }
  }, []); // Empty dependency array - only run once

  if (isLoading) {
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
    <JobCategoryPage
      category="all"
      categoryTitle="Web3 Jobs"
      pageContent={pageContent}
      isLoading={false}
    />
  );
};

export default Jobs;