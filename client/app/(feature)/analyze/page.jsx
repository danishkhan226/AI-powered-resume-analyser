"use client";

import React, { useState, useEffect } from "react";
import NavBar from "@/components/NavBar.jsx";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { useInterview } from "@/hooks/useInterview";
import AnimatedButton from "@/components/ui/AnimatedButton";
import SweetAlertBox from "@/components/ui/SweetAlertBox";
import {
  Sparkles,
  Target,
  FileText,
  UploadCloud,
  CheckCircle2,
  X,
  AlertCircle,
  Loader2,
  User,
  Info,
} from "lucide-react";

const AnalyzePage = () => {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  const { handleAnalyzeResume, loading } = useInterview();
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const [jobDescriptionData, setJobDescriptionData] = useState("");
  const [selfDescriptionData, setSelfDescriptionData] = useState("");
  const [resumeFile, setResumeFile] = useState(null);
  const [isDragOver, setIsDragOver] = useState(false);

  // Form error validation
  const [jobDescError, setJobDescError] = useState("");
  const [resumeError, setResumeError] = useState("");

  const [alertConfig, setAlertConfig] = useState({
    isOpen: false,
    type: "warning",
    title: "",
    message: "",
  });

  // Navigate to reports when analysis completes
  useEffect(() => {
    if (hasSubmitted && !loading) {
      router.push("/reports");
    }
  }, [loading, hasSubmitted, router]);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#0B0E14] text-white flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 size={36} className="animate-spin text-[#5275F2]" />
          <p className="text-xs text-[#94A3B8]">Authenticating...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#0B0E14] text-white flex flex-col">
        <NavBar />
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="bm-glass-card max-w-md w-full p-8 text-center border border-[rgba(255,255,255,0.08)]">
            <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#1D41E3]/20 border border-[#5275F2]/40 flex items-center justify-center text-[#5275F2]">
              <AlertCircle size={24} />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Login Required</h2>
            <p className="text-sm text-[#94A3B8] mb-6">
              Please sign in to analyze resumes and generate your personalized interview strategy.
            </p>
            <AnimatedButton
              onClick={() => router.push("/login")}
              variant="primary"
              fullWidth
            >
              Go to Sign In
            </AnimatedButton>
          </div>
        </div>
      </div>
    );
  }

  function analyzeResume(e) {
    e.preventDefault();

    let hasError = false;

    if (!jobDescriptionData.trim()) {
      setJobDescError("Please provide the target job description.");
      hasError = true;
    } else {
      setJobDescError("");
    }

    if (!resumeFile && !selfDescriptionData.trim()) {
      setResumeError("Please either upload a resume PDF or enter a quick self-description.");
      hasError = true;
    } else {
      setResumeError("");
    }

    if (hasError) {
      setAlertConfig({
        isOpen: true,
        type: "warning",
        title: "Missing Information",
        message: "Please provide a target job description and either upload your resume or write a quick self-description.",
      });
      return;
    }

    handleAnalyzeResume({ resumeFile, selfDescriptionData, jobDescriptionData });
    setHasSubmitted(true);
  }

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      setResumeFile(files[0]);
      setResumeError("");
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files.length > 0) {
      setResumeFile(e.target.files[0]);
      setResumeError("");
    }
  };

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--text-primary)] flex flex-col relative overflow-hidden transition-colors duration-300">
      <NavBar />

      <SweetAlertBox
        isOpen={alertConfig.isOpen}
        type={alertConfig.type}
        title={alertConfig.title}
        message={alertConfig.message}
        onClose={() => setAlertConfig((prev) => ({ ...prev, isOpen: false }))}
      />

      {/* Loading Modal */}
      {loading && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bm-glass-card max-w-md w-full p-8 text-center border border-[#5275F2]/40 shadow-[var(--bm-shadow-lg)] animate-in fade-in zoom-in-95 duration-200">
            <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-[#1D41E3]/15 border border-[#5275F2] flex items-center justify-center text-[#1D41E3] dark:text-[#5275F2]">
              <Loader2 size={32} className="animate-spin" />
            </div>
            <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
              Generating Your Strategy...
            </h2>
            <p className="text-sm text-[var(--text-secondary)] mb-4 leading-relaxed">
              Our AI is comparing your resume against the target role requirements, mapping skill gaps, and generating personalized interview questions.
            </p>
            <div className="flex items-center justify-center gap-2 text-xs text-[#1D41E3] dark:text-[#8FA8FF]">
              <Sparkles size={14} />
              <span>Analyzing experience & tech stack</span>
            </div>
          </div>
        </div>
      )}

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[8px] bg-[#1D41E3]/15 border border-[#5275F2]/30 text-xs font-semibold uppercase tracking-wider text-[#1D41E3] dark:text-[#8FA8FF] mb-3">
            <Sparkles size={14} className="text-[#1D41E3] dark:text-[#5275F2]" />
            <span>AI Strategy Generator</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)] mb-3">
            Create Your Custom <span className="text-[#1D41E3] dark:text-[#5275F2]">Interview Plan</span>
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Paste the job description and upload your resume. We will identify qualification gaps and construct tailored interview preparation questions.
          </p>
        </div>

        {/* Form Container */}
        <form onSubmit={analyzeResume} className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Left Column: Job Description & Self-Description */}
            <div className="bm-glass-card p-6 sm:p-7 flex flex-col justify-between space-y-6">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-[8px] bg-[#1D41E3]/15 text-[#1D41E3] dark:text-[#5275F2] flex items-center justify-center">
                      <Target size={18} />
                    </div>
                    <label htmlFor="job-description" className="text-sm font-bold text-[var(--text-primary)] uppercase tracking-wider">
                      Target Job Description
                    </label>
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-[6px] bg-[#1D41E3]/15 text-[#1D41E3] dark:text-[#8FA8FF] border border-[#5275F2]/40">
                    Required
                  </span>
                </div>

                <textarea
                  id="job-description"
                  value={jobDescriptionData}
                  onChange={(e) => {
                    setJobDescriptionData(e.target.value);
                    if (jobDescError) setJobDescError("");
                  }}
                  className={`w-full h-44 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] rounded-[10px] p-3.5 outline-none resize-none transition-all duration-200 ${
                    jobDescError
                      ? "border border-[#EF4444] bg-[#EF4444]/5"
                      : "bm-neumorphic-inset focus:border-[#5275F2]"
                  }`}
                  placeholder="Paste the job description here...
e.g. Senior Frontend Engineer at Google: 4+ years React, TypeScript, Next.js, large-scale UI performance, and micro-frontend architecture..."
                />
                {jobDescError && (
                  <p className="text-xs text-[#EF4444] mt-1.5 flex items-center gap-1">
                    <AlertCircle size={12} />
                    {jobDescError}
                  </p>
                )}
              </div>

              <div>
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-8 h-8 rounded-[8px] bg-[#1D41E3]/15 text-[#1D41E3] dark:text-[#5275F2] flex items-center justify-center">
                    <User size={18} />
                  </div>
                  <label htmlFor="self-description" className="text-sm font-bold text-[var(--text-primary)] uppercase tracking-wider">
                    Quick Self-Description
                  </label>
                  <span className="text-[10px] text-[var(--text-muted)] font-medium">(Optional)</span>
                </div>

                <textarea
                  id="self-description"
                  value={selfDescriptionData}
                  onChange={(e) => {
                    setSelfDescriptionData(e.target.value);
                    if (resumeError) setResumeError("");
                  }}
                  className="w-full h-32 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] rounded-[10px] p-3.5 outline-none resize-none bm-neumorphic-inset focus:border-[#5275F2] transition-all duration-200"
                  placeholder="Briefly highlight your years of experience, core tech stack, and notable projects if you don't have a PDF resume handy..."
                />
              </div>
            </div>

            {/* Right Column: Resume Upload & Submit */}
            <div className="bm-glass-card p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-[8px] bg-[#1D41E3]/15 text-[#1D41E3] dark:text-[#5275F2] flex items-center justify-center">
                      <FileText size={18} />
                    </div>
                    <label className="text-sm font-bold text-[var(--text-primary)] uppercase tracking-wider">
                      Upload Resume
                    </label>
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-[6px] bg-[#22C55E]/15 text-[#22C55E] border border-[#22C55E]/40">
                    Best Results
                  </span>
                </div>

                {/* Dropzone */}
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`relative flex flex-col items-center justify-center border-2 border-dashed rounded-[12px] p-8 text-center transition-all duration-300 cursor-pointer ${
                    isDragOver
                      ? "border-[#5275F2] bg-[#1D41E3]/15 scale-[1.01]"
                      : resumeError
                      ? "border-[#EF4444]/60 bg-[#EF4444]/5 hover:border-[#EF4444]"
                      : "border-[var(--surface-border)] hover:border-[#5275F2]/60 hover:bg-[var(--card-nested-bg)]"
                  }`}
                >
                  <div className="w-14 h-14 rounded-full bg-[#1D41E3]/15 border border-[#5275F2]/40 flex items-center justify-center text-[#1D41E3] dark:text-[#5275F2] mb-3">
                    <UploadCloud size={28} />
                  </div>
                  <p className="text-sm font-semibold text-[var(--text-primary)] mb-1">
                    Click to upload or drag & drop
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">PDF files supported (Max 5MB)</p>

                  <input
                    type="file"
                    accept=".pdf"
                    onChange={handleFileChange}
                    className="hidden"
                    id="resume-file-input"
                  />
                  <label
                    htmlFor="resume-file-input"
                    className="absolute inset-0 cursor-pointer"
                  />
                </div>

                {/* Selected File Chip */}
                {resumeFile && (
                  <div className="mt-3.5 p-3 rounded-[10px] bg-[var(--card-nested-bg)] border border-[#22C55E]/30 flex items-center justify-between">
                    <div className="flex items-center gap-2 overflow-hidden">
                      <CheckCircle2 size={16} className="text-[#22C55E] shrink-0" />
                      <span className="text-xs font-semibold text-[var(--text-primary)] truncate">
                        {resumeFile.name}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setResumeFile(null)}
                      className="text-[var(--text-muted)] hover:text-[#EF4444] p-1 transition-colors cursor-pointer"
                      title="Remove file"
                    >
                      <X size={16} />
                    </button>
                  </div>
                )}

                {resumeError && (
                  <p className="text-xs text-[#EF4444] mt-2 flex items-center gap-1">
                    <AlertCircle size={12} />
                    {resumeError}
                  </p>
                )}

                <div className="mt-6 p-3 rounded-[10px] bg-[#1D41E3]/10 border border-[#5275F2]/20 flex items-start gap-2.5">
                  <Info size={16} className="text-[#1D41E3] dark:text-[#5275F2] shrink-0 mt-0.5" />
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    Either a <strong className="text-[var(--text-primary)]">Resume PDF</strong> or a{" "}
                    <strong className="text-[var(--text-primary)]">Quick Self-Description</strong> is required so the AI can evaluate your specific background.
                  </p>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-6">
                <AnimatedButton
                  type="submit"
                  size="lg"
                  variant="primary"
                  fullWidth
                  loading={loading}
                >
                  Generate My Interview Strategy
                </AnimatedButton>
              </div>
            </div>
          </div>
        </form>
      </main>
    </div>
  );
};

export default AnalyzePage;
