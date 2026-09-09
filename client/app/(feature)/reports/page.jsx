"use client";

import React, { useState, useEffect, useMemo } from "react";
import NavBar from "@/components/NavBar.jsx";
import { useInterview } from "@/hooks/useInterview";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import AnimatedButton from "@/components/ui/AnimatedButton";
import {
  Sparkles,
  Search,
  FileText,
  Calendar,
  ArrowRight,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  BarChart2,
  Plus,
  RotateCw,
} from "lucide-react";

const ReportsPage = () => {
  const { reports = [], report, reportsLoading, triggerRefetch } = useInterview();
  const router = useRouter();
  const { user, loading } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const reportsPerPage = 6;

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    } else if (user) {
      triggerRefetch();
    }
  }, [loading, user, router, triggerRefetch]);

  // Combine reports with newly generated report
  const allReportsData = useMemo(() => {
    return report ? [report, ...(reports || [])] : reports || [];
  }, [report, reports]);

  // Filter reports based on search query
  const filteredReports = useMemo(() => {
    if (!searchQuery.trim()) {
      return allReportsData;
    }
    const query = searchQuery.toLowerCase();
    return allReportsData.filter(
      (rep) =>
        rep?.role?.toLowerCase().includes(query) ||
        rep?.jobDescription?.toLowerCase().includes(query)
    );
  }, [allReportsData, searchQuery]);

  // Pagination
  const totalPages = Math.ceil((filteredReports?.length || 0) / reportsPerPage) || 1;
  const startIndex = (currentPage - 1) * reportsPerPage;
  const endIndex = startIndex + reportsPerPage;
  const currentReports = (filteredReports || []).slice(startIndex, endIndex);

  const getMatchScoreBadge = (score) => {
    if (score >= 80) {
      return (
        <span className="px-2.5 py-1 rounded-[6px] text-xs font-bold bg-[#22C55E]/15 border border-[#22C55E]/35 text-[#22C55E]">
          {score}% Match
        </span>
      );
    }
    if (score >= 60) {
      return (
        <span className="px-2.5 py-1 rounded-[6px] text-xs font-bold bg-[#F59E0B]/15 border border-[#F59E0B]/35 text-[#F59E0B]">
          {score}% Match
        </span>
      );
    }
    return (
      <span className="px-2.5 py-1 rounded-[6px] text-xs font-bold bg-[#EF4444]/15 border border-[#EF4444]/35 text-[#EF4444]">
        {score}% Match
      </span>
    );
  };

  const formatDate = (date) => {
    if (!date) return "Recent";
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  if (loading || !user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--text-primary)] flex flex-col relative overflow-hidden transition-colors duration-300">
      <NavBar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] bg-[#1D41E3]/15 border border-[#5275F2]/30 text-xs font-semibold uppercase tracking-wider text-[#1D41E3] dark:text-[#8FA8FF] mb-2">
              <BarChart2 size={14} className="text-[#1D41E3] dark:text-[#5275F2]" />
              <span>Performance Analytics</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)] font-sans">
              Analysis <span className="text-[#1D41E3] dark:text-[#5275F2]">Reports</span>
            </h1>
            <p className="text-sm text-[var(--text-secondary)] mt-1">
              Review your compatibility scores and personalized question strategies.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => triggerRefetch()}
              disabled={reportsLoading}
              title="Refresh reports"
              className="p-2.5 rounded-[10px] bm-glass-card hover:border-[#5275F2]/50 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all cursor-pointer flex items-center justify-center disabled:opacity-50"
            >
              <RotateCw size={18} className={reportsLoading ? "animate-spin text-[#5275F2]" : ""} />
            </button>

            <AnimatedButton
              size="md"
              variant="primary"
              icon={<Plus size={16} />}
              onClick={() => router.push("/analyze")}
            >
              New Analysis
            </AnimatedButton>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative max-w-md w-full">
            <Search
              size={18}
              className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-[var(--text-muted)] pointer-events-none"
            />
            <input
              type="text"
              placeholder="Search by job title or description..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] rounded-[10px] pl-10 pr-4 py-2.5 outline-none bm-neumorphic-inset focus:border-[#5275F2] transition-all"
            />
          </div>
        </div>

        {/* Reports Grid/List or Skeletons */}
        {reportsLoading && (!currentReports || currentReports.length === 0) ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="bm-glass-card p-6 h-64 flex flex-col justify-between animate-pulse"
              >
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 rounded-[10px] bg-[var(--surface-border)]" />
                    <div className="w-20 h-6 rounded-[6px] bg-[var(--surface-border)]" />
                  </div>
                  <div className="w-3/4 h-5 rounded bg-[var(--surface-border)] mb-3" />
                  <div className="w-full h-3 rounded bg-[var(--surface-border)] mb-2" />
                  <div className="w-5/6 h-3 rounded bg-[var(--surface-border)]" />
                </div>
                <div className="pt-4 border-t border-[var(--surface-border)]">
                  <div className="w-full h-8 rounded-[8px] bg-[var(--surface-border)]" />
                </div>
              </div>
            ))}
          </div>
        ) : currentReports && currentReports.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {currentReports.map((rep, idx) => {
              const displayRole = rep.role || "Resume Analysis";
              const displayDesc = rep.jobDescription
                ? rep.jobDescription.substring(0, 110) +
                  (rep.jobDescription.length > 110 ? "..." : "")
                : "Evaluation generated based on your resume and target job requirements.";
              const score = rep.matchScore || 0;
              const skillCount = (rep?.skillGaps || []).length;
              const reportId = rep._id || idx;

              return (
                <div
                  key={reportId}
                  className="bm-glass-card p-6 flex flex-col justify-between hover:border-[#5275F2]/50 transition-all cursor-pointer group"
                  onClick={() => router.push(`/reports/${reportId}`)}
                >
                  <div>
                    {/* Top Row: Icon, Role & Score */}
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="w-10 h-10 rounded-[10px] bg-[#1D41E3]/15 border border-[#5275F2]/30 flex items-center justify-center text-[#1D41E3] dark:text-[#5275F2] shrink-0 group-hover:scale-105 transition-transform">
                        <FileText size={20} />
                      </div>
                      {getMatchScoreBadge(score)}
                    </div>

                    <h3 className="text-base font-bold text-[var(--text-primary)] mb-2 line-clamp-1 group-hover:text-[#1D41E3] dark:group-hover:text-[#8FA8FF] transition-colors">
                      {displayRole}
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed line-clamp-3 mb-4">
                      {displayDesc}
                    </p>
                  </div>

                  <div>
                    {/* Meta Row: Skill Gaps and Date */}
                    <div className="pt-4 border-t border-[var(--surface-border)] flex items-center justify-between text-xs text-[var(--text-muted)] mb-3">
                      <span className="flex items-center gap-1 text-[var(--text-secondary)]">
                        <AlertTriangle size={13} className="text-[#F59E0B]" />
                        {skillCount} {skillCount === 1 ? "Skill Gap" : "Skill Gaps"}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar size={13} />
                        {formatDate(rep.createdAt)}
                      </span>
                    </div>

                    <button
                      type="button"
                      className="w-full py-2 px-3 rounded-[8px] text-xs font-semibold text-[#1D41E3] dark:text-[#8FA8FF] bg-[#1D41E3]/10 hover:bg-[#1D41E3]/20 border border-[#5275F2]/25 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <span>View Full Strategy</span>
                      <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bm-glass-card p-12 text-center max-w-lg mx-auto my-8">
            <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-[#1D41E3]/15 border border-[#5275F2]/30 flex items-center justify-center text-[#1D41E3] dark:text-[#5275F2]">
              <Sparkles size={24} />
            </div>
            <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">No Reports Found</h3>
            <p className="text-sm text-[var(--text-secondary)] mb-6">
              {searchQuery
                ? `No reports matching "${searchQuery}". Try a different search term.`
                : "You haven't generated any resume analyses yet. Start your first scan now!"}
            </p>
            <AnimatedButton
              size="md"
              variant="primary"
              onClick={() => router.push("/analyze")}
            >
              Start New Analysis
            </AnimatedButton>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-8">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-[8px] border border-[rgba(255,255,255,0.1)] text-[#94A3B8] hover:text-white hover:bg-white/5 disabled:opacity-40 disabled:cursor-not-allowed"
              aria-label="Previous page"
            >
              <ChevronLeft size={18} />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-9 h-9 rounded-[8px] text-xs font-semibold transition-all ${
                  currentPage === page
                    ? "bg-[#1D41E3] text-white border border-[#5275F2] shadow-[0_2px_8px_rgba(29,65,227,0.3)]"
                    : "border border-[rgba(255,255,255,0.1)] text-[#94A3B8] hover:text-white hover:bg-white/5"
                }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-2 rounded-[8px] border border-[rgba(255,255,255,0.1)] text-[#94A3B8] hover:text-white hover:bg-white/5 disabled:opacity-40 disabled:cursor-not-allowed"
              aria-label="Next page"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default ReportsPage;
