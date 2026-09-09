"use client";

import React, { useState } from "react";
import NavBar from "@/components/NavBar.jsx";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth.js";
import { useRouter } from "next/navigation";
import NeumorphicInput from "@/components/ui/NeumorphicInput";
import AnimatedButton from "@/components/ui/AnimatedButton";
import SweetAlertBox from "@/components/ui/SweetAlertBox";
import { validateIdentifier, validatePassword } from "@/lib/validation";
import { Mail, Lock, Eye, EyeOff, ShieldCheck, ArrowLeft } from "lucide-react";

const LoginPage = () => {
  const { handleLogin } = useAuth();
  const navigate = useRouter();

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Field errors
  const [identifierError, setIdentifierError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Modal alert
  const [alertConfig, setAlertConfig] = useState({
    isOpen: false,
    type: "error",
    title: "",
    message: "",
  });

  const handleIdentifierBlur = () => {
    if (identifier.trim()) {
      setIdentifierError(validateIdentifier(identifier) || "");
    }
  };

  const handlePasswordBlur = () => {
    if (password) {
      setPasswordError(validatePassword(password, 1) || "");
    }
  };

  async function handleSubmit(e) {
    e.preventDefault();

    // Comprehensive validation check
    const idErr = validateIdentifier(identifier);
    const passErr = validatePassword(password, 1);

    setIdentifierError(idErr || "");
    setPasswordError(passErr || "");

    if (idErr || passErr) {
      return;
    }

    try {
      setSubmitting(true);
      await handleLogin({ identifier: identifier.trim(), password });
      navigate.push("/analyze");
    } catch (error) {
      console.error("Login failed:", error);
      const serverMsg =
        error?.response?.data?.message ||
        "Invalid credentials or user not found. Please verify your details.";

      setAlertConfig({
        isOpen: true,
        type: "error",
        title: "Authentication Failed",
        message: serverMsg,
      });
    } finally {
      setSubmitting(false);
    }
  }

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

      <main className="flex-1 flex items-center justify-center px-4 py-12 sm:px-6 relative z-10">
        <div className="w-full max-w-md">
          {/* Card Container */}
          <div className="bm-glass-card p-8 sm:p-10 relative overflow-hidden border border-[var(--surface-border)] shadow-[var(--bm-shadow-card)]">
            {/* Top Accent Line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#1D41E3] via-[#5275F2] to-[#8FA8FF]" />

            {/* Header */}
            <div className="text-center mb-8">
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-[#1D41E3]/15 border border-[#5275F2]/40 flex items-center justify-center text-[#1D41E3] dark:text-[#5275F2] shadow-[0_0_20px_rgba(29,65,227,0.2)]">
                <ShieldCheck size={28} />
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] mb-2 font-sans">
                Welcome Back
              </h1>
              <p className="text-sm text-[var(--text-secondary)]">
                Sign in to analyze your resumes and view tailored interview reports.
              </p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <NeumorphicInput
                id="login-identifier"
                label="Email or Username"
                icon={<Mail size={18} />}
                placeholders={[
                  "Enter email or username...",
                  "e.g. sarah@domain.com",
                  "e.g. sarah_dev",
                ]}
                value={identifier}
                onChange={(e) => {
                  setIdentifier(e.target.value);
                  if (identifierError) setIdentifierError("");
                }}
                onBlur={handleIdentifierBlur}
                error={identifierError}
                disabled={submitting}
                autoComplete="username"
              />

              <NeumorphicInput
                id="login-password"
                label="Password"
                type={showPassword ? "text" : "password"}
                icon={<Lock size={18} />}
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (passwordError) setPasswordError("");
                }}
                onBlur={handlePasswordBlur}
                error={passwordError}
                disabled={submitting}
                autoComplete="current-password"
                rightElement={
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-[#64748B] hover:text-[var(--text-primary)] transition-colors cursor-pointer p-1"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                }
              />

              <div className="pt-2">
                <AnimatedButton
                  type="submit"
                  fullWidth
                  size="md"
                  loading={submitting}
                >
                  Sign In
                </AnimatedButton>
              </div>
            </form>

            {/* Footer */}
            <div className="mt-8 pt-6 border-t border-[var(--surface-border)] text-center text-sm text-[var(--text-secondary)]">
              Don&apos;t have an account?{" "}
              <Link
                href="/signup"
                className="text-[#1D41E3] dark:text-[#5275F2] hover:underline font-semibold transition-colors underline-offset-4"
              >
                Create an account
              </Link>
            </div>
          </div>

          {/* Quick Back to Home */}
          <div className="mt-4 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
            >
              <ArrowLeft size={13} />
              <span>Back to home</span>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LoginPage;
