"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import NavBar from "@/components/NavBar.jsx";
import { useAuth } from "@/hooks/useAuth";
import AnimatedButton from "@/components/ui/AnimatedButton";
import {
  Sparkles,
  ArrowLeft,
  Calendar,
  AlertTriangle,
  CheckCircle2,
  Code2,
  Users,
  Compass,
  Loader2,
} from "lucide-react";

export default function ReportDetailPage() {
  const { slug } = useParams();
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (authLoading) {
      return;
    }

    if (!user) {
      router.push("/login");
      return;
    }

    const fetchReportDetails = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000"}/api/ai/report/${slug}`, {
          method: "GET",
          credentials: "include",
        });

        if (!response.ok) {
          throw new Error("Failed to fetch report data");
        }

        const data = await response.json();
        setReport(data.report);
      } catch (err) {
        console.error("Error fetching report details:", err);
        setError(err.message || "Could not load report details.");
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchReportDetails();
    }
  }, [slug, user, authLoading, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--background)] text-[var(--text-primary)] flex flex-col transition-colors duration-300">
        <NavBar />
        <div className="flex-1 flex flex-col items-center justify-center p-4">
          <Loader2 size={40} className="animate-spin text-[#1D41E3] dark:text-[#5275F2] mb-3" />
          <p className="text-sm text-[var(--text-muted)]">Loading comprehensive analysis...</p>
        </div>
      </div>
    );
  }

  if (error || !report) {
    return (
      <div className="min-h-screen bg-[var(--background)] text-[var(--text-primary)] flex flex-col transition-colors duration-300">
        <NavBar />
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="bm-glass-card max-w-md w-full p-8 text-center">
            <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#EF4444]/20 border border-[#EF4444]/30 flex items-center justify-center text-[#EF4444]">
              <AlertTriangle size={24} />
            </div>
            <h2 className="text-xl font-bold text-[var(--text-primary)] mb-2">Report Unavailable</h2>
            <p className="text-sm text-[var(--text-secondary)] mb-6">{error || "The requested report could not be found."}</p>
            <AnimatedButton
              onClick={() => router.push("/reports")}
              variant="primary"
              fullWidth
            >
              Back to Reports
            </AnimatedButton>
          </div>
        </div>
      </div>
    );
  }

  const score = report.matchScore || 0;
  const scoreColor = score >= 80 ? "#22C55E" : score >= 60 ? "#F59E0B" : "#EF4444";

  const getSeverityBadge = (severity) => {
    switch (severity?.toLowerCase()) {
      case "high":
        return "bg-[#EF4444]/15 text-[#EF4444] border-[#EF4444]/30";
      case "medium":
        return "bg-[#F59E0B]/15 text-[#F59E0B] border-[#F59E0B]/30";
      default:
        return "bg-[#5275F2]/15 text-[#8FA8FF] border-[#5275F2]/30";
    }
  };

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--text-primary)] flex flex-col relative overflow-hidden transition-colors duration-300">
      <NavBar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Back Link */}
        <button
          onClick={() => router.push("/reports")}
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors mb-6 group cursor-pointer"
        >
          <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
          <span>Back to all reports</span>
        </button>

        {/* Top Insights Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
          {/* Main Role & Job Summary */}
          <div className="lg:col-span-8 bm-glass-card p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] bg-[#1D41E3]/15 border border-[#5275F2]/30 text-xs font-semibold uppercase tracking-wider text-[#1D41E3] dark:text-[#8FA8FF] mb-3">
                <Sparkles size={13} className="text-[#1D41E3] dark:text-[#5275F2]" />
                <span>AI Strategy Dossier</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] mb-3">
                {report.role || "Resume Analysis"}
              </h1>
              <p className="text-sm text-[var(--text-secondary)] line-clamp-3 leading-relaxed mb-4">
                {report.jobDescription}
              </p>
            </div>

            <div className="pt-4 border-t border-[var(--surface-border)] flex items-center justify-between text-xs text-[var(--text-muted)]">
              <span className="flex items-center gap-1.5">
                <Calendar size={13} />
                Generated on {new Date(report.createdAt).toLocaleDateString()}
              </span>
              <span className="text-[#1D41E3] dark:text-[#8FA8FF] font-medium">
                {(report.skillGaps || []).length} Competency Gaps Flagged
              </span>
            </div>
          </div>

          {/* Match Score Meter */}
          <div className="lg:col-span-4 bm-glass-card p-6 sm:p-8 flex flex-col items-center justify-center text-center">
            <span className="text-xs uppercase font-bold tracking-wider text-[var(--text-secondary)] mb-3">
              Overall Match Score
            </span>

            <div className="relative flex items-center justify-center w-36 h-36 my-2">
              <svg className="transform -rotate-90 w-36 h-36">
                <circle
                  cx="72"
                  cy="72"
                  r="58"
                  stroke="rgba(100, 116, 139, 0.2)"
                  strokeWidth="10"
                  fill="transparent"
                />
                <circle
                  cx="72"
                  cy="72"
                  r="58"
                  stroke={scoreColor}
                  strokeWidth="10"
                  fill="transparent"
                  strokeDasharray={2 * Math.PI * 58}
                  strokeDashoffset={2 * Math.PI * 58 * (1 - score / 100)}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-3xl font-extrabold text-[var(--text-primary)] tracking-tight">{score}%</span>
                <span className="text-[10px] uppercase font-bold text-[var(--text-muted)]">
                  {score >= 80 ? "High Match" : score >= 60 ? "Moderate" : "Low Match"}
                </span>
              </div>
            </div>

            <p className="text-xs text-[var(--text-secondary)] mt-2 max-w-[200px]">
              {score >= 80
                ? "Your resume strongly aligns with the core requirements."
                : "Address key skill gaps to increase your callback rate."}
            </p>
          </div>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Questions Section */}
          <div className="lg:col-span-8 space-y-8">
            {/* Technical Questions */}
            {report.technicalQuestions && report.technicalQuestions.length > 0 && (
              <section className="bm-glass-card p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[var(--surface-border)]">
                  <div className="w-9 h-9 rounded-[8px] bg-[#1D41E3]/15 text-[#1D41E3] dark:text-[#5275F2] flex items-center justify-center">
                    <Code2 size={20} />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-[var(--text-primary)]">Technical Deep Dive Questions</h2>
                    <p className="text-xs text-[var(--text-secondary)]">Questions testing hard skills and system architecture</p>
                  </div>
                </div>

                <div className="space-y-5">
                  {report.technicalQuestions.map((q, idx) => (
                    <div
                      key={idx}
                      className="rounded-[12px] bg-[var(--card-nested-bg)] border border-[var(--surface-border)] overflow-hidden"
                    >
                      <div className="p-4 sm:p-5 border-b border-[var(--surface-border)] bg-black/[0.02] dark:bg-white/[0.02]">
                        <span className="text-[11px] font-bold text-[#1D41E3] dark:text-[#8FA8FF] uppercase tracking-wider block mb-1">
                          Question {idx + 1}
                        </span>
                        <h3 className="text-sm sm:text-base font-semibold text-[var(--text-primary)] leading-snug">
                          {q.question}
                        </h3>
                      </div>

                      <div className="p-4 sm:p-5 space-y-3.5 text-xs">
                        {q.intention && (
                          <div>
                            <span className="font-bold text-[var(--text-secondary)] uppercase tracking-wider text-[10px] block mb-1">
                              Interviewer&apos;s Intent:
                            </span>
                            <p className="text-[var(--text-secondary)] leading-relaxed italic bg-black/[0.02] dark:bg-white/[0.02] p-2.5 rounded-[6px]">
                              &ldquo;{q.intention}&rdquo;
                            </p>
                          </div>
                        )}

                        {q.expectedAnswer && (
                          <div className="p-3.5 rounded-[8px] bg-[#22C55E]/10 border border-[#22C55E]/20">
                            <span className="font-bold text-[#22C55E] uppercase tracking-wider text-[10px] block mb-1">
                              Recommended Strategy / Answer:
                            </span>
                            <p className="text-[var(--text-primary)] leading-relaxed whitespace-pre-line">
                              {q.expectedAnswer}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Behavioral Questions */}
            {report.behavioralQuestions && report.behavioralQuestions.length > 0 && (
              <section className="bm-glass-card p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[var(--surface-border)]">
                  <div className="w-9 h-9 rounded-[8px] bg-[#1D41E3]/15 text-[#1D41E3] dark:text-[#5275F2] flex items-center justify-center">
                    <Users size={20} />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-[var(--text-primary)]">Behavioral & Culture Fit</h2>
                    <p className="text-xs text-[var(--text-secondary)]">Scenario-based questions testing communication & leadership</p>
                  </div>
                </div>

                <div className="space-y-5">
                  {report.behavioralQuestions.map((q, idx) => (
                    <div
                      key={idx}
                      className="rounded-[12px] bg-[var(--card-nested-bg)] border border-[var(--surface-border)] overflow-hidden"
                    >
                      <div className="p-4 sm:p-5 border-b border-[var(--surface-border)] bg-black/[0.02] dark:bg-white/[0.02]">
                        <span className="text-[11px] font-bold text-[#1D41E3] dark:text-[#5275F2] uppercase tracking-wider block mb-1">
                          Scenario {idx + 1}
                        </span>
                        <h3 className="text-sm sm:text-base font-semibold text-[var(--text-primary)] leading-snug">
                          {q.question}
                        </h3>
                      </div>

                      <div className="p-4 sm:p-5 space-y-3.5 text-xs">
                        {q.intention && (
                          <div>
                            <span className="font-bold text-[var(--text-secondary)] uppercase tracking-wider text-[10px] block mb-1">
                              Soft Skill Evaluated:
                            </span>
                            <p className="text-[var(--text-secondary)] leading-relaxed italic bg-black/[0.02] dark:bg-white/[0.02] p-2.5 rounded-[6px]">
                              &ldquo;{q.intention}&rdquo;
                            </p>
                          </div>
                        )}

                        {q.expectedAnswer && (
                          <div className="p-3.5 rounded-[8px] bg-[#1D41E3]/10 border border-[#5275F2]/25">
                            <span className="font-bold text-[#1D41E3] dark:text-[#8FA8FF] uppercase tracking-wider text-[10px] block mb-1">
                              Framework (STAR Method Guidance):
                            </span>
                            <p className="text-[var(--text-primary)] leading-relaxed">
                              {q.expectedAnswer}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            {/* Skill Gaps Card */}
            <div className="bm-glass-card p-6">
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[var(--surface-border)]">
                <AlertTriangle size={18} className="text-[#F59E0B]" />
                <h3 className="text-sm font-bold text-[var(--text-primary)] uppercase tracking-wider">
                  Identified Skill Gaps
                </h3>
              </div>

              {!report.skillGaps || report.skillGaps.length === 0 ? (
                <p className="text-xs text-[#22C55E] flex items-center gap-1.5">
                  <CheckCircle2 size={14} />
                  No critical skill gaps identified!
                </p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {report.skillGaps.map((gap, i) => (
                    <div
                      key={i}
                      className={`px-3 py-1.5 rounded-[6px] text-xs font-medium border flex items-center gap-2 ${getSeverityBadge(
                        gap.severity
                      )}`}
                    >
                      <span>{gap.skill}</span>
                      <span className="text-[9px] uppercase font-bold opacity-75">
                        {gap.severity}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Preparation Roadmap Timeline */}
            {report.preparationPlan && report.preparationPlan.length > 0 && (
              <div className="bm-glass-card p-6">
                <div className="flex items-center gap-2 mb-6 pb-3 border-b border-[var(--surface-border)]">
                  <Compass size={18} className="text-[#1D41E3] dark:text-[#5275F2]" />
                  <h3 className="text-sm font-bold text-[var(--text-primary)] uppercase tracking-wider">
                    7-Day Preparation Plan
                  </h3>
                </div>

                <div className="relative border-l-2 border-[#1D41E3]/40 ml-3 space-y-6">
                  {report.preparationPlan.map((day, i) => (
                    <div key={i} className="relative pl-6">
                      <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-[#1D41E3] border-2 border-[#5275F2]" />
                      <div className="p-3.5 rounded-[10px] bg-[var(--card-nested-bg)] border border-[var(--surface-border)]">
                        <span className="text-[10px] font-bold text-[#1D41E3] dark:text-[#8FA8FF] uppercase tracking-wider block mb-1">
                          Day {day.day}
                        </span>
                        <h4 className="text-xs font-bold text-[var(--text-primary)] mb-2 leading-tight">
                          {day.focusArea}
                        </h4>
                        <ul className="space-y-1.5 text-xs text-[var(--text-secondary)]">
                          {day.tasks?.map((task, tIdx) => (
                            <li key={tIdx} className="flex items-start gap-1.5 leading-tight">
                              <span className="text-[#22C55E] shrink-0">✓</span>
                              <span>{task}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
