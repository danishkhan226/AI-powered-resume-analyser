"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/context/theme.context";
import AnimatedButton from "./ui/AnimatedButton";
import {
  Sparkles,
  Menu,
  X,
  LogOut,
  User,
  FileText,
  BarChart3,
  Sun,
  Moon,
} from "lucide-react";

export const NavBar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { user, handleLogout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Analyze", href: "/analyze", icon: <FileText size={15} /> },
    { label: "Reports", href: "/reports", icon: <BarChart3 size={15} /> },
    { label: "About", href: "/about" },
  ];

  const onLogout = async () => {
    try {
      await handleLogout();
      router.push("/login");
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bm-glass border-b border-[var(--surface-border)] transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-[10px] bg-[#1D41E3] flex items-center justify-center text-white shadow-[0_4px_14px_rgba(29,65,227,0.4)] group-hover:bg-[#5275F2] transition-colors">
            <Sparkles size={20} />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold tracking-tight text-[var(--text-primary)] font-sans">
              Resume<span className="text-[#1D41E3] dark:text-[#5275F2]">AI</span>
            </span>
            <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-[6px] bg-[#1D41E3]/15 text-[#1D41E3] dark:text-[#8FA8FF] border border-[#5275F2]/40">
              AI Powered
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1.5">
          {navLinks.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-[8px] text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-[#1D41E3]/15 text-[#1D41E3] dark:text-[#8FA8FF] border border-[#5275F2]/30 shadow-[0_2px_8px_rgba(29,65,227,0.15)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/5"
                }`}
              >
                {item.icon}
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls: Theme Toggle & Auth */}
        <div className="hidden md:flex items-center gap-3">
          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="w-9 h-9 rounded-[8px] flex items-center justify-center bg-[var(--stage-bg)] border border-[var(--surface-border)] text-[var(--text-secondary)] hover:text-[#1D41E3] dark:hover:text-[#8FA8FF] transition-all cursor-pointer"
            aria-label="Toggle light/dark theme"
            title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {theme === "dark" ? (
              <Sun size={17} className="text-[#FBBF24]" />
            ) : (
              <Moon size={17} className="text-[#1D41E3]" />
            )}
          </button>

          {user ? (
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-[8px] bg-[var(--stage-bg)] border border-[var(--surface-border)] text-xs text-[var(--text-secondary)]">
                <User size={14} className="text-[#1D41E3] dark:text-[#5275F2]" />
                <span className="font-semibold text-[var(--text-primary)]">{user.username}</span>
              </div>
              <button
                onClick={onLogout}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-[var(--text-secondary)] hover:text-[#EF4444] rounded-[8px] hover:bg-[#EF4444]/10 transition-colors cursor-pointer"
                title="Logout"
              >
                <LogOut size={14} />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2.5">
              <Link
                href="/login"
                className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] px-3.5 py-2 rounded-[8px] hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
              >
                Sign In
              </Link>
              <Link href="/signup">
                <AnimatedButton size="sm" variant="primary">
                  Get Started
                </AnimatedButton>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Hamburger & Theme Toggle Button */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-[8px] bg-[var(--stage-bg)] border border-[var(--surface-border)] text-[var(--text-secondary)]"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun size={18} className="text-[#FBBF24]" />
            ) : (
              <Moon size={18} className="text-[#1D41E3]" />
            )}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-[8px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/5"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden px-4 pt-2 pb-6 border-t border-[var(--surface-border)] bg-[var(--surface-bg)] backdrop-blur-xl flex flex-col gap-2">
          {navLinks.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-2 px-3 py-2.5 rounded-[8px] text-sm font-medium ${
                  isActive
                    ? "bg-[#1D41E3]/15 text-[#1D41E3] dark:text-[#8FA8FF]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/5"
                }`}
              >
                {item.icon}
                {item.label}
              </Link>
            );
          })}

          <div className="pt-3 border-t border-[var(--surface-border)] flex flex-col gap-2">
            {user ? (
              <>
                <div className="flex items-center gap-2 px-3 py-2 text-sm text-[var(--text-secondary)]">
                  <User size={16} className="text-[#1D41E3] dark:text-[#5275F2]" />
                  <span>Logged in as <strong className="text-[var(--text-primary)]">{user.username}</strong></span>
                </div>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onLogout();
                  }}
                  className="flex items-center gap-2 px-3 py-2 rounded-[8px] text-sm text-[#EF4444] hover:bg-[#EF4444]/10"
                >
                  <LogOut size={16} />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <div className="flex flex-col gap-2 pt-1">
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-center py-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] rounded-[8px] bg-black/5 dark:bg-white/5"
                >
                  Sign In
                </Link>
                <Link href="/signup" onClick={() => setMobileMenuOpen(false)}>
                  <AnimatedButton size="sm" fullWidth>
                    Get Started Free
                  </AnimatedButton>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default NavBar;
