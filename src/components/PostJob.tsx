import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

// Import language files
import enPostJob from '../data/text/en/postJob.json';
import zhPostJob from '../data/text/zh/postJob.json';
import jaPostJob from '../data/text/ja/postJob.json';
import esPostJob from '../data/text/es/postJob.json';

const languageMap = {
  en: enPostJob,
  zh: zhPostJob,
  ja: jaPostJob,
  es: esPostJob,
};

interface PostJobContent {
  pageTitle?: string;
  pageSubtitle?: string;
  steps?: {
    step1?: string;
    step2?: string;
    step3?: string;
    step4?: string;
  };
  form?: {
    jobDetails?: {
      title?: string;
      jobTitle?: { label?: string; placeholder?: string; help?: string };
      jobCategory?: { label?: string; placeholder?: string; options?: Record<string, string> };
      jobType?: { label?: string; options?: Record<string, string> };
      workLocation?: { label?: string; options?: Record<string, string> };
      location?: { label?: string; placeholder?: string; help?: string };
      salary?: {
        label?: string;
        minPlaceholder?: string;
        maxPlaceholder?: string;
        currency?: string;
        period?: { label?: string; hourly?: string; monthly?: string; yearly?: string };
        help?: string;
      };
      experienceLevel?: { label?: string; options?: Record<string, string> };
      description?: { label?: string; placeholder?: string; help?: string };
      tags?: { label?: string; placeholder?: string; help?: string };
    };
    companyInfo?: {
      title?: string;
      companyName?: { label?: string; placeholder?: string };
      companyLogo?: { label?: string; uploadText?: string; dragDrop?: string; fileTypes?: string; help?: string };
      companyWebsite?: { label?: string; placeholder?: string };
      companySize?: { label?: string; options?: Record<string, string> };
      foundedYear?: { label?: string; placeholder?: string };
      industry?: { label?: string; options?: Record<string, string> };
      companyDescription?: { label?: string; placeholder?: string; help?: string };
      benefits?: { label?: string; placeholder?: string; help?: string };
    };
    requirements?: {
      title?: string;
      requiredSkills?: { label?: string; placeholder?: string; help?: string };
      niceToHave?: { label?: string; placeholder?: string; help?: string };
      responsibilities?: { label?: string; placeholder?: string; help?: string };
      qualifications?: { label?: string; placeholder?: string; help?: string };
      languages?: { label?: string; placeholder?: string };
      applicationMethod?: { label?: string; options?: Record<string, string> };
      applicationEmail?: { label?: string; placeholder?: string };
      applicationUrl?: { label?: string; placeholder?: string };
      applicationDeadline?: { label?: string; placeholder?: string };
    };
    review?: {
      title?: string;
      preview?: string;
      edit?: string;
      confirmDetails?: string;
      payment?: {
        title?: string;
        free?: string;
        price?: string;
        total?: string;
      };
      terms?: {
        agree?: string;
        termsLink?: string;
        and?: string;
        privacyLink?: string;
      };
    };
    buttons?: {
      back?: string;
      next?: string;
      review?: string;
      post?: string;
      posting?: string;
      saveDraft?: string;
      preview?: string;
    };
    messages?: {
      success?: string;
      error?: string;
      required?: string;
      invalidEmail?: string;
      invalidUrl?: string;
      minSalary?: string;
      maxSalary?: string;
      fileTooLarge?: string;
      invalidFileType?: string;
    };
  };
}

interface FormData {
  // Step 1: Job Details
  jobTitle: string;
  jobCategory: string;
  jobType: string;
  workLocation: string;
  location: string;
  salaryMin: string;
  salaryMax: string;
  salaryCurrency: string;
  salaryPeriod: string;
  experienceLevel: string;
  description: string;
  tags: string[];
  
  // Step 2: Company Info
  companyName: string;
  companyLogo: File | null;
  companyLogoPreview: string;
  companyWebsite: string;
  companySize: string;
  foundedYear: string;
  industry: string;
  companyDescription: string;
  benefits: string[];
  
  // Step 3: Requirements
  requiredSkills: string[];
  niceToHave: string[];
  responsibilities: string;
  qualifications: string;
  languages: string;
  applicationMethod: string;
  applicationEmail: string;
  applicationUrl: string;
  applicationDeadline: string;
  
  // Step 4: Terms
  termsAgreed: boolean;
}

// Matrix Rain effect component (reused)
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

  return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full -z-10 " />;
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

// Step Indicator Component
const StepIndicator: React.FC<{ currentStep: number; steps: string[] }> = ({ currentStep, steps }) => {
  return (
    <div className="flex justify-between items-center mb-12 max-w-3xl mx-auto">
      {steps.map((step, index) => (
        <div key={index} className="flex-1 flex flex-col items-center relative">
          {/* Connector Line */}
          {index < steps.length - 1 && (
            <div 
              className="absolute top-5 left-[60%] w-full h-[2px]"
              style={{ 
                background: index < currentStep ? '#670F37' : 'rgba(103, 15, 55, 0.3)',
                transition: 'background 0.3s'
              }}
            />
          )}
          
          {/* Step Circle */}
          <div 
            className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 transition-all duration-300 ${
              index + 1 <= currentStep 
                ? 'shadow-[0_0_20px_#670F37]' 
                : ''
            }`}
            style={{ 
              backgroundColor: index + 1 <= currentStep ? '#670F37' : 'rgba(103, 15, 55, 0.2)',
              border: `2px solid ${index + 1 <= currentStep ? '#670F37' : 'rgba(103, 15, 55, 0.5)'}`,
              color: 'white'
            }}
          >
            {index + 1}
          </div>
          
          {/* Step Label */}
          <span className="text-xs sm:text-sm text-center text-gray-300">
            {step}
          </span>
        </div>
      ))}
    </div>
  );
};

// Input Field Component
const InputField: React.FC<{
  label?: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  help?: string;
  error?: string;
  required?: boolean;
  className?: string;
}> = ({ label, type = "text", value, onChange, placeholder, help, error, required, className }) => {
  return (
    <div className={`mb-4 ${className}`}>
      {label && (
        <label className="block text-sm font-medium mb-2 text-gray-300">
          {label} {required && <span className="text-[#670F37]">*</span>}
        </label>
      )}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full px-4 py-3 rounded-lg focus:outline-none transition-all duration-300"
        style={{ 
          backgroundColor: "rgba(255, 255, 255, 0.05)",
          border: error ? "2px solid #ff4444" : "1px solid #670F37",
          color: "white"
        }}
      />
      {help && !error && <p className="mt-1 text-xs text-gray-500">{help}</p>}
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
};

// TextArea Field Component
const TextAreaField: React.FC<{
  label?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
  help?: string;
  error?: string;
  required?: boolean;
  rows?: number;
}> = ({ label, value, onChange, placeholder, help, error, required, rows = 4 }) => {
  return (
    <div className="mb-4">
      {label && (
        <label className="block text-sm font-medium mb-2 text-gray-300">
          {label} {required && <span className="text-[#670F37]">*</span>}
        </label>
      )}
      <textarea
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        className="w-full px-4 py-3 rounded-lg focus:outline-none transition-all duration-300"
        style={{ 
          backgroundColor: "rgba(255, 255, 255, 0.05)",
          border: error ? "2px solid #ff4444" : "1px solid #670F37",
          color: "white"
        }}
      />
      {help && !error && <p className="mt-1 text-xs text-gray-500">{help}</p>}
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
};

// Select Field Component
const SelectField: React.FC<{
  label?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options?: Record<string, string>;
  placeholder?: string;
  help?: string;
  error?: string;
  required?: boolean;
}> = ({ label, value, onChange, options = {}, placeholder, help, error, required }) => {
  return (
    <div className="mb-4">
      {label && (
        <label className="block text-sm font-medium mb-2 text-gray-300">
          {label} {required && <span className="text-[#670F37]">*</span>}
        </label>
      )}
      <select
        value={value}
        onChange={onChange}
        className="w-full px-4 py-3 rounded-lg focus:outline-none transition-all duration-300 appearance-none"
        style={{ 
          backgroundColor: "rgba(255, 255, 255, 0.05)",
          border: error ? "2px solid #ff4444" : "1px solid #670F37",
          color: "white"
        }}
      >
        <option value="" style={{ backgroundColor: "#16020A", color: "white" }}>{placeholder || "Select an option"}</option>
        {Object.entries(options).map(([key, value]) => (
          <option key={key} value={key} style={{ backgroundColor: "#16020A", color: "white" }}>
            {value}
          </option>
        ))}
      </select>
      {help && !error && <p className="mt-1 text-xs text-gray-500">{help}</p>}
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
};

// Tags Input Component
const TagsInput: React.FC<{
  label?: string;
  tags: string[];
  onChange: (tags: string[]) => void;
  placeholder?: string;
  help?: string;
  error?: string;
}> = ({ label, tags, onChange, placeholder, help, error }) => {
  const [inputValue, setInputValue] = useState('');

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && inputValue.trim()) {
      e.preventDefault();
      if (!tags.includes(inputValue.trim())) {
        onChange([...tags, inputValue.trim()]);
      }
      setInputValue('');
    }
  };

  const removeTag = (indexToRemove: number) => {
    onChange(tags.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div className="mb-4">
      {label && (
        <label className="block text-sm font-medium mb-2 text-gray-300">
          {label}
        </label>
      )}
      
      <div 
        className="w-full px-4 py-2 rounded-lg focus:outline-none transition-all duration-300"
        style={{ 
          backgroundColor: "rgba(255, 255, 255, 0.05)",
          border: error ? "2px solid #ff4444" : "1px solid #670F37",
        }}
      >
        {/* Tags container */}
        <div className="flex flex-wrap gap-2 mb-2">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="px-3 py-1 rounded-full text-sm flex items-center gap-2"
              style={{ 
                backgroundColor: "#670F37",
                color: "white"
              }}
            >
              {tag}
              <button
                onClick={() => removeTag(index)}
                className="hover:text-gray-300 focus:outline-none"
              >
                ×
              </button>
            </span>
          ))}
        </div>
        
        {/* Input */}
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="w-full bg-transparent focus:outline-none text-white"
          style={{ color: "white" }}
        />
      </div>
      
      {help && !error && <p className="mt-1 text-xs text-gray-500">{help}</p>}
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
};

// File Upload Component
const FileUpload: React.FC<{
  label?: string;
  onChange: (file: File | null) => void;
  preview?: string;
  accept?: string;
  maxSize?: number;
  help?: string;
  error?: string;
  uploadText?: string;
  dragDrop?: string;
  fileTypes?: string;
}> = ({ label, onChange, preview, accept = "image/*", maxSize = 2 * 1024 * 1024, help, error, uploadText, dragDrop, fileTypes }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > maxSize) {
        alert(`File size must be less than ${maxSize / 1024 / 1024}MB`);
        return;
      }
      onChange(file);
    }
  };

  return (
    <div className="mb-4">
      {label && (
        <label className="block text-sm font-medium mb-2 text-gray-300">
          {label}
        </label>
      )}
      
      <div
        onClick={() => fileInputRef.current?.click()}
        className="border-2 border-dashed rounded-lg p-6 text-center cursor-pointer hover:shadow-[0_0_20px_#670F37] transition-all duration-300"
        style={{ borderColor: error ? "#ff4444" : "#670F37" }}
      >
        {preview ? (
          <div className="relative">
            <img src={preview} alt="Preview" className="max-h-32 mx-auto rounded" />
            <button
              onClick={(e) => {
                e.stopPropagation();
                onChange(null);
              }}
              className="absolute top-0 right-0 w-6 h-6 rounded-full flex items-center justify-center"
              style={{ backgroundColor: "#670F37", color: "white" }}
            >
              ×
            </button>
          </div>
        ) : (
          <div>
            <p className="text-white mb-2">{uploadText || "Upload File"}</p>
            <p className="text-sm text-gray-500">{dragDrop || "or drag and drop"}</p>
            <p className="text-xs text-gray-600 mt-2">{fileTypes || "PNG, JPG, SVG up to 2MB"}</p>
          </div>
        )}
        
        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          onChange={handleFileChange}
          className="hidden"
        />
      </div>
      
      {help && !error && <p className="mt-1 text-xs text-gray-500">{help}</p>}
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
};

// Main PostJob Component
const PostJob: React.FC = () => {
  const { currentLanguage } = useLanguage();
  const defaultContent = languageMap.en as PostJobContent;
  const content = languageMap[currentLanguage?.code as keyof typeof languageMap] || defaultContent;

  const [currentStep, setCurrentStep] = useState(1);
  const [isPosting, setIsPosting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [formData, setFormData] = useState<FormData>({
    // Step 1
    jobTitle: '',
    jobCategory: '',
    jobType: 'fullTime',
    workLocation: 'remote',
    location: '',
    salaryMin: '',
    salaryMax: '',
    salaryCurrency: 'USD',
    salaryPeriod: 'yearly',
    experienceLevel: '',
    description: '',
    tags: [],
    
    // Step 2
    companyName: '',
    companyLogo: null,
    companyLogoPreview: '',
    companyWebsite: '',
    companySize: '',
    foundedYear: '',
    industry: '',
    companyDescription: '',
    benefits: [],
    
    // Step 3
    requiredSkills: [],
    niceToHave: [],
    responsibilities: '',
    qualifications: '',
    languages: '',
    applicationMethod: 'email',
    applicationEmail: '',
    applicationUrl: '',
    applicationDeadline: '',
    
    // Step 4
    termsAgreed: false
  });

  const steps = [
    content.steps?.step1 || "Job Details",
    content.steps?.step2 || "Company Info",
    content.steps?.step3 || "Requirements",
    content.steps?.step4 || "Review & Post"
  ];

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};
    
    if (step === 1) {
      if (!formData.jobTitle) newErrors.jobTitle = content.form?.messages?.required || "Required";
      if (!formData.jobCategory) newErrors.jobCategory = content.form?.messages?.required || "Required";
      if (!formData.location) newErrors.location = content.form?.messages?.required || "Required";
      if (!formData.description) newErrors.description = content.form?.messages?.required || "Required";
      if (formData.salaryMin && formData.salaryMax && 
          parseInt(formData.salaryMin) >= parseInt(formData.salaryMax)) {
        newErrors.salary = content.form?.messages?.minSalary || "Invalid salary range";
      }
    }
    
    if (step === 2) {
      if (!formData.companyName) newErrors.companyName = content.form?.messages?.required || "Required";
      if (!formData.companyWebsite) {
        newErrors.companyWebsite = content.form?.messages?.required || "Required";
      } else if (!/^https?:\/\/.+/.test(formData.companyWebsite)) {
        newErrors.companyWebsite = content.form?.messages?.invalidUrl || "Invalid URL";
      }
      if (!formData.companyDescription) newErrors.companyDescription = content.form?.messages?.required || "Required";
    }
    
    if (step === 3) {
      if (formData.requiredSkills.length === 0) {
        newErrors.requiredSkills = content.form?.messages?.required || "Add at least one required skill";
      }
      if (!formData.responsibilities) newErrors.responsibilities = content.form?.messages?.required || "Required";
      if (!formData.qualifications) newErrors.qualifications = content.form?.messages?.required || "Required";
      
      if (formData.applicationMethod === 'email' && !formData.applicationEmail) {
        newErrors.applicationEmail = content.form?.messages?.required || "Required";
      } else if (formData.applicationMethod === 'email' && 
                 !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.applicationEmail)) {
        newErrors.applicationEmail = content.form?.messages?.invalidEmail || "Invalid email";
      }
      
      if (formData.applicationMethod === 'external' && !formData.applicationUrl) {
        newErrors.applicationUrl = content.form?.messages?.required || "Required";
      } else if (formData.applicationMethod === 'external' && 
                 !/^https?:\/\/.+/.test(formData.applicationUrl)) {
        newErrors.applicationUrl = content.form?.messages?.invalidUrl || "Invalid URL";
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 4));
      setErrors({});
    }
  };

  const handleBack = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
    setErrors({});
  };

  const handleInputChange = (field: keyof FormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error for this field if it exists
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleFileChange = (file: File | null) => {
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          companyLogo: file,
          companyLogoPreview: reader.result as string
        }));
      };
      reader.readAsDataURL(file);
    } else {
      setFormData(prev => ({
        ...prev,
        companyLogo: null,
        companyLogoPreview: ''
      }));
    }
  };

  const handleSubmit = async () => {
    if (!formData.termsAgreed) {
      alert("Please agree to the terms and conditions");
      return;
    }
    
    setIsPosting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsPosting(false);
      alert(content.form?.messages?.success || "Job posted successfully!");
      // Reset form or redirect
    }, 2000);
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <NeonGlow>
        <h2 className="text-2xl font-bold mb-6">{content.form?.jobDetails?.title}</h2>
      </NeonGlow>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <InputField
          label={content.form?.jobDetails?.jobTitle?.label}
          value={formData.jobTitle}
          onChange={(e) => handleInputChange('jobTitle', e.target.value)}
          placeholder={content.form?.jobDetails?.jobTitle?.placeholder}
          help={content.form?.jobDetails?.jobTitle?.help}
          error={errors.jobTitle}
          required
        />
        
        <SelectField
          label={content.form?.jobDetails?.jobCategory?.label}
          value={formData.jobCategory}
          onChange={(e) => handleInputChange('jobCategory', e.target.value)}
          options={content.form?.jobDetails?.jobCategory?.options}
          placeholder={content.form?.jobDetails?.jobCategory?.placeholder}
          error={errors.jobCategory}
          required
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SelectField
          label={content.form?.jobDetails?.jobType?.label}
          value={formData.jobType}
          onChange={(e) => handleInputChange('jobType', e.target.value)}
          options={content.form?.jobDetails?.jobType?.options}
        />
        
        <SelectField
          label={content.form?.jobDetails?.workLocation?.label}
          value={formData.workLocation}
          onChange={(e) => handleInputChange('workLocation', e.target.value)}
          options={content.form?.jobDetails?.workLocation?.options}
        />
        
        <SelectField
          label={content.form?.jobDetails?.experienceLevel?.label}
          value={formData.experienceLevel}
          onChange={(e) => handleInputChange('experienceLevel', e.target.value)}
          options={content.form?.jobDetails?.experienceLevel?.options}
        />
      </div>
      
      <InputField
        label={content.form?.jobDetails?.location?.label}
        value={formData.location}
        onChange={(e) => handleInputChange('location', e.target.value)}
        placeholder={content.form?.jobDetails?.location?.placeholder}
        help={content.form?.jobDetails?.location?.help}
        error={errors.location}
        required
      />
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <InputField
          label={content.form?.jobDetails?.salary?.label}
          value={formData.salaryMin}
          onChange={(e) => handleInputChange('salaryMin', e.target.value)}
          placeholder={content.form?.jobDetails?.salary?.minPlaceholder}
          type="number"
        />
        
        <InputField
          value={formData.salaryMax}
          onChange={(e) => handleInputChange('salaryMax', e.target.value)}
          placeholder={content.form?.jobDetails?.salary?.maxPlaceholder}
          type="number"
        />
        
        <SelectField
          value={formData.salaryCurrency}
          onChange={(e) => handleInputChange('salaryCurrency', e.target.value)}
          options={{
            'USD': 'USD',
            'EUR': 'EUR',
            'GBP': 'GBP',
            'JPY': 'JPY',
            'CNY': 'CNY'
          }}
        />
        
        <SelectField
          value={formData.salaryPeriod}
          onChange={(e) => handleInputChange('salaryPeriod', e.target.value)}
          options={{
            'hourly': content.form?.jobDetails?.salary?.period?.hourly || 'per hour',
            'monthly': content.form?.jobDetails?.salary?.period?.monthly || 'per month',
            'yearly': content.form?.jobDetails?.salary?.period?.yearly || 'per year'
          }}
        />
      </div>
      
      {errors.salary && <p className="text-sm text-red-500">{errors.salary}</p>}
      <p className="text-xs text-gray-500 mb-4">{content.form?.jobDetails?.salary?.help}</p>
      
      <TextAreaField
        label={content.form?.jobDetails?.description?.label}
        value={formData.description}
        onChange={(e) => handleInputChange('description', e.target.value)}
        placeholder={content.form?.jobDetails?.description?.placeholder}
        help={content.form?.jobDetails?.description?.help}
        error={errors.description}
        required
        rows={6}
      />
      
      <TagsInput
        label={content.form?.jobDetails?.tags?.label}
        tags={formData.tags}
        onChange={(tags) => handleInputChange('tags', tags)}
        placeholder={content.form?.jobDetails?.tags?.placeholder}
        help={content.form?.jobDetails?.tags?.help}
      />
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <NeonGlow>
        <h2 className="text-2xl font-bold mb-6">{content.form?.companyInfo?.title}</h2>
      </NeonGlow>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <InputField
          label={content.form?.companyInfo?.companyName?.label}
          value={formData.companyName}
          onChange={(e) => handleInputChange('companyName', e.target.value)}
          placeholder={content.form?.companyInfo?.companyName?.placeholder}
          error={errors.companyName}
          required
        />
        
        <InputField
          label={content.form?.companyInfo?.companyWebsite?.label}
          value={formData.companyWebsite}
          onChange={(e) => handleInputChange('companyWebsite', e.target.value)}
          placeholder={content.form?.companyInfo?.companyWebsite?.placeholder}
          error={errors.companyWebsite}
          required
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <SelectField
          label={content.form?.companyInfo?.companySize?.label}
          value={formData.companySize}
          onChange={(e) => handleInputChange('companySize', e.target.value)}
          options={content.form?.companyInfo?.companySize?.options}
        />
        
        <InputField
          label={content.form?.companyInfo?.foundedYear?.label}
          value={formData.foundedYear}
          onChange={(e) => handleInputChange('foundedYear', e.target.value)}
          placeholder={content.form?.companyInfo?.foundedYear?.placeholder}
          type="number"
        />
      </div>
      
      <SelectField
        label={content.form?.companyInfo?.industry?.label}
        value={formData.industry}
        onChange={(e) => handleInputChange('industry', e.target.value)}
        options={content.form?.companyInfo?.industry?.options}
      />
      
      <FileUpload
        label={content.form?.companyInfo?.companyLogo?.label}
        onChange={handleFileChange}
        preview={formData.companyLogoPreview}
        uploadText={content.form?.companyInfo?.companyLogo?.uploadText}
        dragDrop={content.form?.companyInfo?.companyLogo?.dragDrop}
        fileTypes={content.form?.companyInfo?.companyLogo?.fileTypes}
        help={content.form?.companyInfo?.companyLogo?.help}
      />
      
      <TextAreaField
        label={content.form?.companyInfo?.companyDescription?.label}
        value={formData.companyDescription}
        onChange={(e) => handleInputChange('companyDescription', e.target.value)}
        placeholder={content.form?.companyInfo?.companyDescription?.placeholder}
        help={content.form?.companyInfo?.companyDescription?.help}
        error={errors.companyDescription}
        required
        rows={4}
      />
      
      <TagsInput
        label={content.form?.companyInfo?.benefits?.label}
        tags={formData.benefits}
        onChange={(benefits) => handleInputChange('benefits', benefits)}
        placeholder={content.form?.companyInfo?.benefits?.placeholder}
        help={content.form?.companyInfo?.benefits?.help}
      />
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <NeonGlow>
        <h2 className="text-2xl font-bold mb-6">{content.form?.requirements?.title}</h2>
      </NeonGlow>
      
      <TagsInput
        label={content.form?.requirements?.requiredSkills?.label}
        tags={formData.requiredSkills}
        onChange={(skills) => handleInputChange('requiredSkills', skills)}
        placeholder={content.form?.requirements?.requiredSkills?.placeholder}
        help={content.form?.requirements?.requiredSkills?.help}
        error={errors.requiredSkills}
      />
      
      <TagsInput
        label={content.form?.requirements?.niceToHave?.label}
        tags={formData.niceToHave}
        onChange={(skills) => handleInputChange('niceToHave', skills)}
        placeholder={content.form?.requirements?.niceToHave?.placeholder}
        help={content.form?.requirements?.niceToHave?.help}
      />
      
      <TextAreaField
        label={content.form?.requirements?.responsibilities?.label}
        value={formData.responsibilities}
        onChange={(e) => handleInputChange('responsibilities', e.target.value)}
        placeholder={content.form?.requirements?.responsibilities?.placeholder}
        help={content.form?.requirements?.responsibilities?.help}
        error={errors.responsibilities}
        required
        rows={4}
      />
      
      <TextAreaField
        label={content.form?.requirements?.qualifications?.label}
        value={formData.qualifications}
        onChange={(e) => handleInputChange('qualifications', e.target.value)}
        placeholder={content.form?.requirements?.qualifications?.placeholder}
        help={content.form?.requirements?.qualifications?.help}
        error={errors.qualifications}
        required
        rows={4}
      />
      
      <InputField
        label={content.form?.requirements?.languages?.label}
        value={formData.languages}
        onChange={(e) => handleInputChange('languages', e.target.value)}
        placeholder={content.form?.requirements?.languages?.placeholder}
      />
      
      <SelectField
        label={content.form?.requirements?.applicationMethod?.label}
        value={formData.applicationMethod}
        onChange={(e) => handleInputChange('applicationMethod', e.target.value)}
        options={content.form?.requirements?.applicationMethod?.options}
      />
      
      {formData.applicationMethod === 'email' && (
        <InputField
          label={content.form?.requirements?.applicationEmail?.label}
          value={formData.applicationEmail}
          onChange={(e) => handleInputChange('applicationEmail', e.target.value)}
          placeholder={content.form?.requirements?.applicationEmail?.placeholder}
          error={errors.applicationEmail}
          required
          type="email"
        />
      )}
      
      {formData.applicationMethod === 'external' && (
        <InputField
          label={content.form?.requirements?.applicationUrl?.label}
          value={formData.applicationUrl}
          onChange={(e) => handleInputChange('applicationUrl', e.target.value)}
          placeholder={content.form?.requirements?.applicationUrl?.placeholder}
          error={errors.applicationUrl}
          required
        />
      )}
      
      <InputField
        label={content.form?.requirements?.applicationDeadline?.label}
        value={formData.applicationDeadline}
        onChange={(e) => handleInputChange('applicationDeadline', e.target.value)}
        placeholder={content.form?.requirements?.applicationDeadline?.placeholder}
        type="date"
      />
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-6">
      <NeonGlow>
        <h2 className="text-2xl font-bold mb-6">{content.form?.review?.title}</h2>
      </NeonGlow>
      
      <p className="text-gray-400 mb-6">{content.form?.review?.confirmDetails}</p>
      
      {/* Preview Card */}
      <div 
        className="p-6 rounded-lg border-2 mb-8"
        style={{ borderColor: "#670F37", backgroundColor: "rgba(103, 15, 55, 0.1)" }}
      >
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-2xl font-bold text-white">{formData.jobTitle || "Job Title"}</h3>
            <p className="text-[#670F37]">{formData.companyName || "Company Name"}</p>
          </div>
          {formData.companyLogoPreview && (
            <img src={formData.companyLogoPreview} alt="Logo" className="w-16 h-16 rounded" />
          )}
        </div>
        
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <p className="text-gray-400 text-sm">Location</p>
            <p className="text-white">{formData.location || "Not specified"}</p>
          </div>
          <div>
            <p className="text-gray-400 text-sm">Salary</p>
            <p className="text-white">
              {formData.salaryMin && formData.salaryMax 
                ? `${formData.salaryCurrency} ${formData.salaryMin} - ${formData.salaryMax} / ${formData.salaryPeriod}`
                : "Not specified"}
            </p>
          </div>
        </div>
        
        <div className="mb-4">
          <p className="text-gray-400 text-sm mb-2">Required Skills</p>
          <div className="flex flex-wrap gap-2">
            {formData.requiredSkills.map((skill, index) => (
              <span key={index} className="px-3 py-1 rounded-full text-sm" style={{ backgroundColor: "#670F37", color: "white" }}>
                {skill}
              </span>
            ))}
          </div>
        </div>
        
        <p className="text-gray-300 line-clamp-3">{formData.description || "Job description..."}</p>
      </div>
      
      {/* Payment Section */}
      <div 
        className="p-6 rounded-lg border"
        style={{ borderColor: "#670F37", backgroundColor: "rgba(103, 15, 55, 0.05)" }}
      >
        <h3 className="text-xl font-bold mb-4 text-white">{content.form?.review?.payment?.title}</h3>
        <div className="flex justify-between items-center mb-2">
          <span className="text-gray-300">{content.form?.review?.payment?.price}</span>
          <span className="text-white font-bold">$0.00</span>
        </div>
        <div className="flex justify-between items-center pt-2 border-t" style={{ borderColor: "#670F37" }}>
          <span className="text-white font-bold">{content.form?.review?.payment?.total}</span>
          <span className="text-[#670F37] font-bold text-xl">$0.00</span>
        </div>
        <p className="text-sm text-gray-500 mt-2">{content.form?.review?.payment?.free}</p>
      </div>
      
      {/* Terms Checkbox */}
      <div className="flex items-center space-x-2 mt-6">
        <input
          type="checkbox"
          id="terms"
          checked={formData.termsAgreed}
          onChange={(e) => handleInputChange('termsAgreed', e.target.checked)}
          className="w-4 h-4 rounded"
          style={{ accentColor: "#670F37" }}
        />
        <label htmlFor="terms" className="text-gray-300 text-sm">
          {content.form?.review?.terms?.agree}{" "}
          <a href="#" className="text-[#670F37] hover:underline">{content.form?.review?.terms?.termsLink}</a>{" "}
          {content.form?.review?.terms?.and}{" "}
          <a href="#" className="text-[#670F37] hover:underline">{content.form?.review?.terms?.privacyLink}</a>
        </label>
      </div>
      
      {/* Action Buttons */}
      <div className="flex justify-between mt-8">
        <button
          onClick={handleBack}
          className="px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:shadow-[0_0_15px_#670F37]"
          style={{ 
            backgroundColor: "transparent",
            border: "1px solid #670F37",
            color: "white"
          }}
        >
          {content.form?.buttons?.back || "Back"}
        </button>
        
        <button
          onClick={handleSubmit}
          disabled={isPosting || !formData.termsAgreed}
          className="px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:shadow-[0_0_20px_#670F37] disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ 
            backgroundColor: "#670F37",
            color: "white"
          }}
        >
          {isPosting 
            ? (content.form?.buttons?.posting || "Posting...") 
            : (content.form?.buttons?.post || "Post Job")}
        </button>
      </div>
    </div>
  );

  return (
    <div className="relative min-h-screen px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20 py-12" style={{ fontFamily: "Inter, sans-serif" }}>
      <MatrixRain />
      
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <NeonGlow>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
              {content.pageTitle}
            </h1>
          </NeonGlow>
          <p className="text-lg text-gray-400">
            {content.pageSubtitle}
          </p>
        </div>
        
        {/* Step Indicator */}
        <StepIndicator currentStep={currentStep} steps={steps} />
        
        {/* Form Container */}
        <div 
          className="p-6 sm:p-8 rounded-2xl border-2"
          style={{ 
            borderColor: "#670F37",
            backgroundColor: "rgba(22, 2, 10, 0.85)",
            backdropFilter: "blur(10px)"
          }}
        >
          {/* Step Content */}
          {currentStep === 1 && renderStep1()}
          {currentStep === 2 && renderStep2()}
          {currentStep === 3 && renderStep3()}
          {currentStep === 4 && renderStep4()}
          
          {/* Navigation Buttons (for steps 1-3) */}
          {currentStep < 4 && (
            <div className="flex justify-between mt-8">
              <button
                onClick={handleBack}
                disabled={currentStep === 1}
                className="px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:shadow-[0_0_15px_#670F37] disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ 
                  backgroundColor: "transparent",
                  border: "1px solid #670F37",
                  color: "white"
                }}
              >
                {content.form?.buttons?.back || "Back"}
              </button>
              
              <button
                onClick={handleNext}
                className="px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:shadow-[0_0_20px_#670F37]"
                style={{ 
                  backgroundColor: "#670F37",
                  color: "white"
                }}
              >
                {currentStep === 3 
                  ? (content.form?.buttons?.review || "Review") 
                  : (content.form?.buttons?.next || "Next")}
              </button>
            </div>
          )}
        </div>
        
        {/* Save Draft Button */}
        {currentStep < 4 && (
          <div className="text-center mt-6">
            <button
              className="text-gray-400 hover:text-[#670F37] transition-colors duration-300 text-sm"
            >
              {content.form?.buttons?.saveDraft || "Save Draft"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PostJob;