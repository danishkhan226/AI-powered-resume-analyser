import React from "react";
import Link from "next/link";
import NavBar from "@/components/NavBar";
import AnimatedButton from "@/components/ui/AnimatedButton";
import {
  Sparkles,
  FileCheck2,
  BrainCircuit,
  Target,
  ArrowRight,
  TrendingUp,
  CheckCircle,
  HelpCircle,
  ShieldCheck,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--text-primary)] flex flex-col relative overflow-hidden transition-colors duration-300">
      <NavBar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* HERO SECTION */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          {/* Left Column: Copy & Actions */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[8px] bg-[#1D41E3]/15 border border-[#5275F2]/30 text-xs font-semibold uppercase tracking-wider text-[#1D41E3] dark:text-[#8FA8FF]">
              <Sparkles size={14} className="text-[#1D41E3] dark:text-[#5275F2]" />
              <span>Next-Gen Career Intelligence</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] text-[var(--text-primary)]">
              Bridge Your Skill Gaps.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1D41E3] via-[#5275F2] to-[#8FA8FF]">
                Ace Every Interview.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl">
              Compare your resume against any target job description. Our AI exposes
              hidden qualification gaps and generates tailored, interview-ready questions
              designed to elevate your employability.
            </p>

            <p className="text-sm text-[#1D41E3] dark:text-[#8FA8FF] font-accent italic">
              ✦ Discover where you stand. Fit the exact way modern hiring teams evaluate talent.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link href="/analyze">
                <AnimatedButton size="lg" variant="primary">
                  Start Free Analysis
                </AnimatedButton>
              </Link>
              <Link href="/reports">
                <AnimatedButton size="lg" variant="outline" icon={<ArrowRight size={18} />}>
                  Explore Reports
                </AnimatedButton>
              </Link>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[var(--surface-border)] w-full">
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] font-sans">98%</p>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5">ATS Accuracy</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-[#1D41E3] dark:text-[#5275F2] font-sans">10x</p>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5">Faster Prep Time</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-[#22C55E] font-sans">100%</p>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5">Tailored Roadmaps</p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Mock Card */}
          <div className="lg:col-span-5 relative">
            {/* Ambient Backlight */}
            <div className="absolute -inset-1 bg-gradient-to-r from-[#1D41E3] to-[#5275F2] rounded-[24px] blur-xl opacity-20" />

            <div className="bm-glass-card p-6 sm:p-7 relative border border-[var(--surface-border)] shadow-[var(--bm-shadow-card)]">
              {/* Header */}
              <div className="flex items-center justify-between pb-5 border-b border-[var(--surface-border)]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-[10px] bg-[#1D41E3] flex items-center justify-center text-white">
                    <BrainCircuit size={20} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[var(--text-primary)]">Senior Software Engineer</h3>
                    <p className="text-xs text-[var(--text-secondary)]">Google • Full-Time Match</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-[6px] bg-[#22C55E]/15 border border-[#22C55E]/40 text-[#22C55E] text-xs font-bold">
                  STRONG MATCH
                </span>
              </div>

              {/* Match Score Display */}
              <div className="py-5 flex items-center justify-between">
                <div>
                  <span className="text-xs uppercase font-semibold text-[var(--text-secondary)] tracking-wider">
                    Overall Match Score
                  </span>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-4xl font-extrabold text-[var(--text-primary)]">88%</span>
                    <span className="text-xs text-[#22C55E] font-medium flex items-center gap-0.5">
                      <TrendingUp size={13} /> +14% vs benchmark
                    </span>
                  </div>
                </div>
                <div className="w-16 h-16 rounded-full border-4 border-[#1D41E3] border-t-[#5275F2] flex items-center justify-center font-bold text-[var(--text-primary)] text-sm shadow-[0_0_15px_rgba(29,65,227,0.2)]">
                  88
                </div>
              </div>

              {/* Skill Analysis breakdown */}
              <div className="space-y-3 pt-2 pb-4">
                <p className="text-xs font-semibold uppercase text-[var(--text-secondary)] tracking-wider">
                  Extracted Competencies
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2.5 py-1 rounded-[6px] bg-[var(--card-nested-bg)] border border-[#22C55E]/40 text-[#22C55E] text-xs flex items-center gap-1.5">
                    <CheckCircle size={12} /> React & Next.js
                  </span>
                  <span className="px-2.5 py-1 rounded-[6px] bg-[var(--card-nested-bg)] border border-[#22C55E]/40 text-[#22C55E] text-xs flex items-center gap-1.5">
                    <CheckCircle size={12} /> Distributed Systems
                  </span>
                  <span className="px-2.5 py-1 rounded-[6px] bg-[var(--card-nested-bg)] border border-[#EF4444]/40 text-[#EF4444] text-xs flex items-center gap-1.5">
                    <HelpCircle size={12} /> Kubernetes / Helm
                  </span>
                </div>
              </div>

              {/* Sample AI Question */}
              <div className="mt-2 p-3.5 rounded-[10px] bg-[var(--card-nested-bg)] border border-[var(--surface-border)]">
                <span className="text-[11px] font-bold text-[#1D41E3] dark:text-[#8FA8FF] uppercase tracking-wider block mb-1">
                  AI Tailored Interview Question:
                </span>
                <p className="text-xs text-[var(--text-primary)] leading-relaxed">
                  &ldquo;Given your React experience, how did you handle state hydration issues when scaling SSR across micro-frontends?&rdquo;
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES GRID */}
        <section className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] mb-3">
              Engineered for Serious Job Seekers
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              Everything you need to transform your raw experience into structured, interview-ready proof points.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="bm-glass-card p-6 sm:p-8">
              <div className="w-12 h-12 rounded-[10px] bg-[#1D41E3]/15 border border-[#5275F2]/30 flex items-center justify-center text-[#1D41E3] dark:text-[#5275F2] mb-5">
                <FileCheck2 size={24} />
              </div>
              <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2">
                ATS Resume Parsing
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Automatically scans PDF resumes to parse work history, tech stacks, and quantifiable accomplishments with deep semantic context.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bm-glass-card p-6 sm:p-8">
              <div className="w-12 h-12 rounded-[10px] bg-[#1D41E3]/15 border border-[#5275F2]/30 flex items-center justify-center text-[#1D41E3] dark:text-[#5275F2] mb-5">
                <Target size={24} />
              </div>
              <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2">
                Job Description Matching
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Directly correlates requirements against your profile to pinpoint missing keywords and required certifications before applying.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bm-glass-card p-6 sm:p-8">
              <div className="w-12 h-12 rounded-[10px] bg-[#1D41E3]/15 border border-[#5275F2]/30 flex items-center justify-center text-[#1D41E3] dark:text-[#5275F2] mb-5">
                <BrainCircuit size={24} />
              </div>
              <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2">
                Predictive Interview Questions
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Generates hard-hitting behavioral and technical questions mapped specifically to where your resume is vulnerable or strongest.
              </p>
            </div>
          </div>
        </section>

        {/* WORKFLOW ROADMAP */}
        <section className="mb-20">
          <div className="bm-glass-card p-8 sm:p-12 relative overflow-hidden">
            <div className="max-w-xl mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mb-2">
                How It Works in 3 Simple Steps
              </h2>
              <p className="text-sm text-[var(--text-secondary)]">
                From raw resume to personalized interview readiness in seconds.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
              <div className="space-y-3">
                <div className="w-9 h-9 rounded-full bg-[#1D41E3] text-white flex items-center justify-center font-bold text-sm">
                  1
                </div>
                <h4 className="text-base font-bold text-[var(--text-primary)]">Upload Your Resume</h4>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  Provide your latest resume in PDF format or write a quick self-description of your skills.
                </p>
              </div>

              <div className="space-y-3">
                <div className="w-9 h-9 rounded-full bg-[#1D41E3] text-white flex items-center justify-center font-bold text-sm">
                  2
                </div>
                <h4 className="text-base font-bold text-[var(--text-primary)]">Paste Job Description</h4>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  Paste the full job posting from LinkedIn, Indeed, or the employer career portal.
                </p>
              </div>

              <div className="space-y-3">
                <div className="w-9 h-9 rounded-full bg-[#1D41E3] text-white flex items-center justify-center font-bold text-sm">
                  3
                </div>
                <h4 className="text-base font-bold text-[var(--text-primary)]">Get Custom Roadmap</h4>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  Instantly review match scores, skill gap recommendations, and curated practice interview questions.
                </p>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-[var(--surface-border)] flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                <ShieldCheck size={16} className="text-[#22C55E]" />
                <span>Your resumes and data remain private and secure.</span>
              </div>
              <Link href="/analyze">
                <AnimatedButton size="md" variant="primary">
                  Analyze Resume Now
                </AnimatedButton>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
