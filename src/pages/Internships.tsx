import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { JobCategoryPage } from '../components/Shared/JobCategoryPage';

// Import language files - using the same mega jobs.json
import enJobs from '../data/text/en/jobs.json';

const Internships: React.FC = () => {
  const { currentLanguage } = useLanguage();
  const [pageContent, setPageContent] = useState<any>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    // Simplified loading - always use English for now to avoid issues
    try {
      // Use English directly from the jobs.json mega file
      setPageContent(enJobs.pages.internships);
    } catch (err) {
      console.error('Failed to load internships content:', err);
      // Fallback content
      setPageContent({
        title: "Web3 Internships",
        subtitle: "Kickstart your Web3 career with internship opportunities at leading blockchain companies.",
        searchPlaceholder: "Search internships by title, company, or keywords...",
        viewDetails: "View Internship",
        applyNow: "Apply Now",
        noResults: "No internships found matching your criteria",
        showingResults: "Showing {current} of {total} internships"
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
          <p className="text-white" style={{ color: "#670F37" }}>Loading internships...</p>
        </div>
      </div>
    );
  }

  if (!pageContent) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#16020A" }}>
        <div className="text-center">
          <p className="text-white mb-4">Failed to load internships</p>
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
      category="internship"
      categoryTitle="Web3 Internships"
      pageContent={pageContent}
      isLoading={false}
    />
  );
};

export default Internships;