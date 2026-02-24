// types/jobs.ts
export interface Job {
  id: number;
  time: string;
  location: string;
  tags: string[];
  company: string;
  role: string;
  salary: string;
  description?: string;
  requirements?: string[];
  benefits?: string[];
  applicationEmail?: string;
  applicationUrl?: string;
  postedDate: string;
  category: 'all' | 'internship' | 'top' | 'salary';
  type: 'fullTime' | 'partTime' | 'contract' | 'freelance' | 'internship';
  level: 'entry' | 'junior' | 'mid' | 'senior' | 'lead' | 'executive';
  industry: 'development' | 'design' | 'marketing' | 'community' | 'business' | 'operations' | 'legal' | 'finance' | 'product' | 'security' | 'data' | 'research';
}

export interface JobCategoryPageProps {
  category: string;
  categoryTitle: string;
  pageContent: any;
  isLoading: boolean;
  featuredJobs?: Job[];
}

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export interface ApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  job: Job | null;
  onApply: (formData: ApplicationFormData) => void;
  content: any;
}

export interface ApplicationFormData {
  fullName: string;
  email: string;
  phone: string;
  resume: File | null;
  coverLetter: string;
  linkedin?: string;
  portfolio?: string;
  github?: string;
  twitter?: string;
  agreeToTerms: boolean;
}

export interface FilterOptions {
  jobType: string[];
  experience: string[];
  remote: boolean;
  salary: [number, number];
  industry: string[];
}