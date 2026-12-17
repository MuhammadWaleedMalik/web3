import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { JobCategoryPage } from '../components/Shared/JobCategoryPage';

// Import language files
import enJobs from '../data/text/en/jobs.json';

const TopJobs: React.FC = () => {
  const { currentLanguage } = useLanguage();
  const [pageContent, setPageContent] = useState<any>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    try {
      setPageContent(enJobs.pages.topJobs);
    } catch (err) {
      console.error('Failed to load top jobs content:', err);
      setPageContent({
        title: "TOP Web3 Jobs",
        subtitle: "The highest paying and most sought-after Web3 jobs from top companies.",
        searchPlaceholder: "Search top jobs...",
        viewDetails: "View Job",
        applyNow: "Apply Now",
        noResults: "No top jobs found",
        showingResults: "Showing {current} of {total} jobs"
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
          <p className="text-white">Loading top jobs...</p>
        </div>
      </div>
    );
  }

  return (
    <JobCategoryPage
      category="top"
      categoryTitle="TOP Web3 Jobs"
      pageContent={pageContent}
      isLoading={false}
    />
  );
};

export default TopJobs;