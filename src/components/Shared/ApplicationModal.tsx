// components/Shared/ApplicationModal.tsx
import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Upload, Check } from 'lucide-react';

interface ApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  job: any;
  onApply: (formData: any) => void;
  content: any;
}

const ApplicationModal: React.FC<ApplicationModalProps> = ({
  isOpen,
  onClose,
  job,
  onApply,
  content
}) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    resume: null as File | null,
    coverLetter: '',
    linkedin: '',
    portfolio: '',
    agreeToTerms: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen || !job) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB');
        return;
      }
      setFormData({ ...formData, resume: file });
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      onApply(formData);
      
      // Reset after success
      setTimeout(() => {
        setIsSuccess(false);
        onClose();
        setStep(1);
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          resume: null,
          coverLetter: '',
          linkedin: '',
          portfolio: '',
          agreeToTerms: false
        });
      }, 2000);
    }, 1500);
  };

  const isStep1Valid = () => {
    return formData.fullName && formData.email && formData.phone && formData.resume;
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        style={{ backgroundColor: "rgba(0, 0, 0, 0.9)" }}
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="max-w-2xl w-full rounded-xl border-2 overflow-hidden"
          style={{
            backgroundColor: "#16020A",
            borderColor: "#670F37",
            boxShadow: "0 0 50px rgba(103, 15, 55, 0.5)"
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="p-6 border-b" style={{ borderColor: "#670F37" }}>
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-2xl font-bold text-white mb-1">{content.title || "Apply for this Position"}</h2>
                <p className="text-sm text-gray-400">
                  {(content.subtitle || "Submit your application for {role} at {company}")
                    .replace('{role}', job.role)
                    .replace('{company}', job.company)}
                </p>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-full hover:bg-gray-800 transition-colors"
              >
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            {/* Progress Steps */}
            <div className="flex justify-between mt-6">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex-1 flex flex-col items-center">
                  <div 
                    className={`w-8 h-8 rounded-full flex items-center justify-center mb-2 ${
                      s <= step ? 'bg-[#670F37]' : 'bg-gray-700'
                    }`}
                  >
                    {s < step ? (
                      <Check className="w-4 h-4 text-white" />
                    ) : (
                      <span className="text-white text-sm">{s}</span>
                    )}
                  </div>
                  <span className="text-xs text-gray-400">
                    {s === 1 && (content.personalInfo || "Personal Info")}
                    {s === 2 && (content.professionalInfo || "Professional Info")}
                    {s === 3 && (content.review || "Review")}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Body */}
          <div className="p-6 max-h-[60vh] overflow-y-auto">
            {isSuccess ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-500 flex items-center justify-center">
                  <Check className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{content.success || "Application Submitted!"}</h3>
                <p className="text-gray-400">
                  Thank you for applying. We'll be in touch soon.
                </p>
              </div>
            ) : (
              <>
                {/* Step 1: Personal Information */}
                {step === 1 && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        {content.fullName || "Full Name"} *
                      </label>
                      <input
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg focus:outline-none"
                        style={{ 
                          backgroundColor: "rgba(255, 255, 255, 0.05)",
                          border: "1px solid #670F37",
                          color: "white"
                        }}
                        placeholder="John Doe"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        {content.email || "Email Address"} *
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg focus:outline-none"
                        style={{ 
                          backgroundColor: "rgba(255, 255, 255, 0.05)",
                          border: "1px solid #670F37",
                          color: "white"
                        }}
                        placeholder="john@example.com"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        {content.phone || "Phone Number"} *
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg focus:outline-none"
                        style={{ 
                          backgroundColor: "rgba(255, 255, 255, 0.05)",
                          border: "1px solid #670F37",
                          color: "white"
                        }}
                        placeholder="+1 234 567 8900"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        {content.resume || "Resume/CV"} *
                      </label>
                      <div
                        onClick={() => fileInputRef.current?.click()}
                        className="border-2 border-dashed rounded-lg p-6 text-center cursor-pointer hover:shadow-[0_0_20px_#670F37] transition-all duration-300"
                        style={{ borderColor: "#670F37" }}
                      >
                        {formData.resume ? (
                          <div className="flex items-center justify-center space-x-2">
                            <Upload className="w-5 h-5 text-[#670F37]" />
                            <span className="text-white">{formData.resume.name}</span>
                          </div>
                        ) : (
                          <div>
                            <p className="text-white mb-2">{content.resumeHelp || "Click to upload"}</p>
                            <p className="text-xs text-gray-500">PDF, DOC, DOCX up to 5MB</p>
                          </div>
                        )}
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept=".pdf,.doc,.docx"
                          onChange={handleFileChange}
                          className="hidden"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2: Professional Information */}
                {step === 2 && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        {content.coverLetter || "Cover Letter"}
                      </label>
                      <textarea
                        value={formData.coverLetter}
                        onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
                        rows={6}
                        placeholder={content.coverLetterPlaceholder || "Tell us why you're a great fit for this role..."}
                        className="w-full px-4 py-3 rounded-lg focus:outline-none"
                        style={{ 
                          backgroundColor: "rgba(255, 255, 255, 0.05)",
                          border: "1px solid #670F37",
                          color: "white"
                        }}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        {content.linkedin || "LinkedIn Profile"}
                      </label>
                      <input
                        type="url"
                        value={formData.linkedin}
                        onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                        placeholder="https://linkedin.com/in/username"
                        className="w-full px-4 py-3 rounded-lg focus:outline-none"
                        style={{ 
                          backgroundColor: "rgba(255, 255, 255, 0.05)",
                          border: "1px solid #670F37",
                          color: "white"
                        }}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        {content.portfolio || "Portfolio/Website"}
                      </label>
                      <input
                        type="url"
                        value={formData.portfolio}
                        onChange={(e) => setFormData({ ...formData, portfolio: e.target.value })}
                        placeholder="https://yourportfolio.com"
                        className="w-full px-4 py-3 rounded-lg focus:outline-none"
                        style={{ 
                          backgroundColor: "rgba(255, 255, 255, 0.05)",
                          border: "1px solid #670F37",
                          color: "white"
                        }}
                      />
                    </div>
                  </div>
                )}

                {/* Step 3: Review */}
                {step === 3 && (
                  <div className="space-y-4">
                    <div className="p-4 rounded-lg" style={{ backgroundColor: "rgba(103, 15, 55, 0.1)" }}>
                      <h3 className="text-lg font-bold text-white mb-3">{content.review || "Review Your Application"}</h3>
                      
                      <div className="space-y-3">
                        <div>
                          <p className="text-xs text-gray-500">{content.fullName || "Full Name"}</p>
                          <p className="text-white">{formData.fullName}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">{content.email || "Email"}</p>
                          <p className="text-white">{formData.email}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">{content.phone || "Phone"}</p>
                          <p className="text-white">{formData.phone}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">{content.resume || "Resume"}</p>
                          <p className="text-white">{formData.resume?.name}</p>
                        </div>
                        {formData.linkedin && (
                          <div>
                            <p className="text-xs text-gray-500">{content.linkedin || "LinkedIn"}</p>
                            <p className="text-white">{formData.linkedin}</p>
                          </div>
                        )}
                      </div>
                    </div>

                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={formData.agreeToTerms}
                        onChange={(e) => setFormData({ ...formData, agreeToTerms: e.target.checked })}
                        className="form-checkbox"
                        style={{ accentColor: "#670F37" }}
                      />
                      <span className="text-sm text-gray-300">
                        {content.agreeToTerms || "I agree to the terms and conditions"}
                      </span>
                    </label>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Footer */}
          <div className="p-6 border-t" style={{ borderColor: "#670F37" }}>
            <div className="flex justify-between">
              {step > 1 && !isSuccess && (
                <button
                  onClick={() => setStep(step - 1)}
                  className="px-6 py-2 rounded-lg transition-all duration-300 hover:shadow-[0_0_15px_#670F37]"
                  style={{ 
                    backgroundColor: "rgba(103, 15, 55, 0.2)",
                    border: "1px solid #670F37",
                    color: "white"
                  }}
                >
                  {content.back || "Back"}
                </button>
              )}
              
              <div className="flex-1 flex justify-end">
                {step < 3 && !isSuccess && (
                  <button
                    onClick={() => setStep(step + 1)}
                    disabled={step === 1 && !isStep1Valid()}
                    className="px-6 py-2 rounded-lg transition-all duration-300 hover:shadow-[0_0_15px_#670F37] disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{ 
                      backgroundColor: "#670F37",
                      color: "white"
                    }}
                  >
                    {content.next || "Next"}
                  </button>
                )}
                
                {step === 3 && !isSuccess && (
                  <button
                    onClick={handleSubmit}
                    disabled={!formData.agreeToTerms || isSubmitting}
                    className="px-6 py-2 rounded-lg transition-all duration-300 hover:shadow-[0_0_15px_#670F37] disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{ 
                      backgroundColor: "#670F37",
                      color: "white"
                    }}
                  >
                    {isSubmitting ? (content.submitting || "Submitting...") : (content.submit || "Submit Application")}
                  </button>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ApplicationModal;