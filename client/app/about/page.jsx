import NavBar from "@/components/NavBar";
import Link from "next/link";
import AnimatedButton from "@/components/ui/AnimatedButton";
import {
  Sparkles,
  Bot,
  Brain,
  CheckCircle2,
  Cpu,
} from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--text-primary)] flex flex-col relative overflow-hidden transition-colors duration-300">
      <NavBar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[8px] bg-[#1D41E3]/15 border border-[#5275F2]/30 text-xs font-semibold uppercase tracking-wider text-[#1D41E3] dark:text-[#8FA8FF] mb-4">
            <Sparkles size={14} className="text-[#1D41E3] dark:text-[#5275F2]" />
            <span>Empowering Tech Careers</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)] mb-4">
            About <span className="text-[#1D41E3] dark:text-[#5275F2]">ResumeAI</span>
          </h1>

          <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            Built to eliminate the guesswork from technical interview preparation. We use
            state-of-the-art AI reasoning to dissect job requirements, identify critical competency
            gaps, and generate interview simulations tailored to your exact profile.
          </p>
        </div>

        {/* Philosophy Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          <div className="bm-glass-card p-6 sm:p-8">
            <div className="w-12 h-12 rounded-[10px] bg-[#1D41E3]/15 border border-[#5275F2]/30 flex items-center justify-center text-[#1D41E3] dark:text-[#5275F2] mb-5">
              <Bot size={24} />
            </div>
            <h2 className="text-xl font-bold text-[var(--text-primary)] mb-3">
              Context-Aware AI Intelligence
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Standard ATS scanners simply look for keyword density. ResumeAI evaluates the semantic
              depth of your past achievements, project scale, and technologies against the actual
              demands of the hiring team.
            </p>
          </div>

          <div className="bm-glass-card p-6 sm:p-8">
            <div className="w-12 h-12 rounded-[10px] bg-[#1D41E3]/15 border border-[#5275F2]/30 flex items-center justify-center text-[#1D41E3] dark:text-[#5275F2] mb-5">
              <Brain size={24} />
            </div>
            <h2 className="text-xl font-bold text-[var(--text-primary)] mb-3">
              Targeted Interview Simulation
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Rather than generic question lists, our engine identifies your weakest resume areas
              relative to the target job and generates questions designed to test those exact blind
              spots.
            </p>
          </div>
        </div>

        {/* Architecture & Tech Stack Specs */}
        <div className="bm-glass-card p-8 sm:p-10 mb-16">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[var(--surface-border)]">
            <Cpu size={22} className="text-[#1D41E3] dark:text-[#5275F2]" />
            <h2 className="text-xl font-bold text-[var(--text-primary)]">System Architecture & Capabilities</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
            <div className="space-y-3">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#22C55E] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[var(--text-primary)]">Deep Document Parsing:</strong>
                  <p className="text-xs text-[var(--text-secondary)]">High-accuracy PDF text & metadata extraction preserving structure.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#22C55E] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[var(--text-primary)]">Skill Matrix Mapping:</strong>
                  <p className="text-xs text-[var(--text-secondary)]">Multi-dimensional comparison across languages, frameworks, and architecture.</p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#22C55E] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[var(--text-primary)]">Security & Privacy:</strong>
                  <p className="text-xs text-[var(--text-secondary)]">Your resume documents are processed securely and never shared with third parties.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#22C55E] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[var(--text-primary)]">BookMAG Design Foundation:</strong>
                  <p className="text-xs text-[var(--text-secondary)]">Built with soft layered surfaces, glassmorphism, and responsive feedback.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center p-10 rounded-[16px] bg-gradient-to-b from-[#1D41E3]/15 to-transparent border border-[#5275F2]/30">
          <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-2">Ready to level up your prep?</h2>
          <p className="text-sm text-[var(--text-secondary)] mb-6 max-w-md mx-auto">
            Upload your resume now to get your instant match score and custom interview strategy.
          </p>
          <Link href="/analyze">
            <AnimatedButton size="md" variant="primary">
              Analyze My Resume
            </AnimatedButton>
          </Link>
        </div>
      </main>
    </div>
  );
}
