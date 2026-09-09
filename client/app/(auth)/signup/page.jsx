"use client";

import React, { useState } from "react";
import NavBar from "@/components/NavBar.jsx";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth.js";
import { useRouter } from "next/navigation";
import NeumorphicInput from "@/components/ui/NeumorphicInput";
import AnimatedButton from "@/components/ui/AnimatedButton";
import SweetAlertBox from "@/components/ui/SweetAlertBox";
import {
  validateEmail,
  validateUsername,
  validatePassword,
  validatePasswordMatch,
  getPasswordStrength,
} from "@/lib/validation";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Sparkles,
  CheckCircle2,
  XCircle,
  ArrowLeft,
} from "lucide-react";

const SignupPage = () => {
  const { handleRegister } = useAuth();
  const navigate = useRouter();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Field error states
  const [usernameError, setUsernameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Modal alert
  const [alertConfig, setAlertConfig] = useState({
    isOpen: false,
    type: "success",
    title: "",
    message: "",
    onConfirm: undefined,
  });

  // Password strength calculation
  const strength = getPasswordStrength(password);

  const handleUsernameBlur = () => {
    if (username.trim()) {
      setUsernameError(validateUsername(username) || "");
    }
  };

  const handleEmailBlur = () => {
    if (email.trim()) {
      setEmailError(validateEmail(email) || "");
    }
  };

  const handlePasswordBlur = () => {
    if (password) {
      setPasswordError(validatePassword(password, 6) || "");
    }
  };

  const handleConfirmPasswordBlur = () => {
    if (confirmPassword) {
      setConfirmPasswordError(
        validatePasswordMatch(password, confirmPassword) || ""
      );
    }
  };

  async function handleSubmit(e) {
    e.preventDefault();

    // Run all validations
    const uErr = validateUsername(username);
    const eErr = validateEmail(email);
    const pErr = validatePassword(password, 6);
    const cErr = validatePasswordMatch(password, confirmPassword);

    setUsernameError(uErr || "");
    setEmailError(eErr || "");
    setPasswordError(pErr || "");
    setConfirmPasswordError(cErr || "");

    if (uErr || eErr || pErr || cErr) {
      return;
    }

    try {
      setSubmitting(true);
      await handleRegister({
        username: username.trim(),
        email: email.trim(),
        password,
      });

      // Show success modal
      setAlertConfig({
        isOpen: true,
        type: "success",
        title: "Account Created!",
        message: "Your profile has been created successfully. Let's get you logged in.",
        onConfirm: () => navigate.push("/login"),
      });
    } catch (error) {
      console.error("Registration failed:", error);
      const serverMsg =
        error?.response?.data?.message ||
        "Registration failed. That username or email may already be in use.";

      setAlertConfig({
        isOpen: true,
        type: "error",
        title: "Registration Failed",
        message: serverMsg,
        onConfirm: undefined,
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
        onConfirm={alertConfig.onConfirm}
        onClose={() => {
          if (alertConfig.onConfirm) {
            alertConfig.onConfirm();
          }
          setAlertConfig((prev) => ({ ...prev, isOpen: false }));
        }}
      />

      <main className="flex-1 flex items-center justify-center px-4 py-12 sm:px-6 relative z-10">
        <div className="w-full max-w-lg">
          {/* Card Container */}
          <div className="bm-glass-card p-8 sm:p-10 relative overflow-hidden border border-[var(--surface-border)] shadow-[var(--bm-shadow-card)]">
            {/* Top Accent Line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#1D41E3] via-[#5275F2] to-[#8FA8FF]" />

            {/* Header */}
            <div className="text-center mb-8">
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-[#1D41E3]/15 border border-[#5275F2]/40 flex items-center justify-center text-[#1D41E3] dark:text-[#5275F2] shadow-[0_0_20px_rgba(29,65,227,0.2)]">
                <Sparkles size={28} />
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] mb-2 font-sans">
                Create Your Account
              </h1>
              <p className="text-sm text-[var(--text-secondary)]">
                Get personalized interview questions and AI resume match evaluations.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <NeumorphicInput
                id="signup-username"
                label="Username"
                icon={<User size={18} />}
                placeholders={["alex_developer", "jordan_code", "sarah_ui"]}
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  if (usernameError) setUsernameError("");
                }}
                onBlur={handleUsernameBlur}
                error={usernameError}
                helperText="3 to 24 letters, numbers, or underscores"
                disabled={submitting}
                autoComplete="username"
              />

              <NeumorphicInput
                id="signup-email"
                label="Email Address"
                type="email"
                icon={<Mail size={18} />}
                placeholders={[
                  "alex@company.com",
                  "jordan@example.com",
                  "sarah@developer.io",
                ]}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError) setEmailError("");
                }}
                onBlur={handleEmailBlur}
                error={emailError}
                disabled={submitting}
                autoComplete="email"
              />

              <div>
                <NeumorphicInput
                  id="signup-password"
                  label="Password"
                  type={showPassword ? "text" : "password"}
                  icon={<Lock size={18} />}
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (passwordError) setPasswordError("");
                    if (confirmPassword && confirmPasswordError) {
                      setConfirmPasswordError(
                        validatePasswordMatch(e.target.value, confirmPassword) || ""
                      );
                    }
                  }}
                  onBlur={handlePasswordBlur}
                  error={passwordError}
                  disabled={submitting}
                  autoComplete="new-password"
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

                {/* Password Strength Indicator */}
                {password.length > 0 && (
                  <div className="mt-2.5 p-3 rounded-[8px] bg-[var(--card-nested-bg)] border border-[var(--surface-border)] space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[var(--text-secondary)]">Password Strength:</span>
                      <span
                        className="font-semibold"
                        style={{ color: strength.color }}
                      >
                        {strength.label}
                      </span>
                    </div>

                    {/* 4-bar progress indicator */}
                    <div className="grid grid-cols-4 gap-1.5 h-1.5 w-full">
                      {[1, 2, 3, 4].map((step) => (
                        <div
                          key={step}
                          className="rounded-full transition-all duration-300"
                          style={{
                            backgroundColor:
                              strength.score >= step
                                ? strength.color
                                : "rgba(100, 116, 139, 0.2)",
                          }}
                        />
                      ))}
                    </div>

                    {/* Requirements checklist */}
                    <div className="grid grid-cols-2 gap-1 pt-1 text-[11px] text-[var(--text-secondary)]">
                      <div className="flex items-center gap-1.5">
                        {strength.hasMinLength ? (
                          <CheckCircle2 size={13} className="text-[#22C55E]" />
                        ) : (
                          <XCircle size={13} className="text-[var(--text-muted)]" />
                        )}
                        <span>8+ characters</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        {strength.hasNumber ? (
                          <CheckCircle2 size={13} className="text-[#22C55E]" />
                        ) : (
                          <XCircle size={13} className="text-[var(--text-muted)]" />
                        )}
                        <span>Contains number</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        {strength.hasMixedCase ? (
                          <CheckCircle2 size={13} className="text-[#22C55E]" />
                        ) : (
                          <XCircle size={13} className="text-[var(--text-muted)]" />
                        )}
                        <span>Uppercase & lowercase</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        {strength.hasSpecial ? (
                          <CheckCircle2 size={13} className="text-[#22C55E]" />
                        ) : (
                          <XCircle size={13} className="text-[var(--text-muted)]" />
                        )}
                        <span>Special character</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <NeumorphicInput
                id="signup-confirm-password"
                label="Confirm Password"
                type={showConfirmPassword ? "text" : "password"}
                icon={<Lock size={18} />}
                placeholder="••••••••••••"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  if (confirmPasswordError) setConfirmPasswordError("");
                }}
                onBlur={handleConfirmPasswordBlur}
                error={confirmPasswordError}
                disabled={submitting}
                autoComplete="new-password"
                rightElement={
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="text-[#64748B] hover:text-[var(--text-primary)] transition-colors cursor-pointer p-1"
                    aria-label={
                      showConfirmPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                }
              />

              <div className="pt-3">
                <AnimatedButton
                  type="submit"
                  fullWidth
                  size="md"
                  loading={submitting}
                >
                  Create Account
                </AnimatedButton>
              </div>
            </form>

            {/* Footer */}
            <div className="mt-8 pt-6 border-t border-[var(--surface-border)] text-center text-sm text-[var(--text-secondary)]">
              Already have an account?{" "}
              <Link
                href="/login"
                className="text-[#1D41E3] dark:text-[#5275F2] hover:underline font-semibold transition-colors underline-offset-4"
              >
                Sign in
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

export default SignupPage;
