import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Outfit } from "next/font/google";
import { AuthProvider } from "@/context/auth.context";
import { InterviewProvider } from "@/context/interview.context";
import { ThemeProvider } from "@/context/theme.context";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-primary",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "ResumeAI — AI-Powered Resume Analyzer & Interview Prep",
  description: "Identify skill gaps, compare resumes against job descriptions, and generate tailored, interview-ready preparation strategies with AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${outfit.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--text-primary)] transition-colors duration-300">
        <ThemeProvider>
          <AuthProvider>
            <InterviewProvider>
              {children}
            </InterviewProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
