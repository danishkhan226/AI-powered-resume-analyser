"use client";

import React from "react";
import { ArrowRight, Loader2 } from "lucide-react";

export interface AnimatedButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
  icon?: React.ReactNode;
  variant?: "primary" | "outline" | "glass" | "danger";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  iconPosition?: "right" | "left";
  loading?: boolean;
}

export const AnimatedButton: React.FC<AnimatedButtonProps> = ({
  children = "Click here",
  icon,
  variant = "primary",
  size = "md",
  fullWidth = false,
  iconPosition = "right",
  className = "",
  disabled = false,
  loading = false,
  type = "button",
  onClick,
  ...props
}) => {
  const sizeClasses = {
    sm: "text-xs py-2 px-3.5 gap-2 rounded-[8px]",
    md: "text-sm py-2.5 px-5 gap-2.5 rounded-[8px]",
    lg: "text-base py-3.5 px-7 gap-3 rounded-[10px]",
  }[size] || "text-sm py-2.5 px-5 gap-2.5 rounded-[8px]";

  const defaultIconSize = size === "sm" ? 14 : size === "lg" ? 18 : 16;
  const renderedIcon =
    icon !== undefined ? icon : <ArrowRight size={defaultIconSize} className="transition-transform duration-300 group-hover:translate-x-1" />;

  const variantStyles = {
    primary:
      "bg-[#1D41E3] text-white border-2 border-[#1D41E3] hover:bg-[#1939C9] hover:border-[#5275F2] hover:shadow-[0_6px_20px_rgba(29,65,227,0.4)] active:bg-[#1631AD] active:scale-[0.98]",
    outline:
      "bg-transparent text-[var(--btn-outline-text,#FFFFFF)] border-2 border-[#1D41E3] hover:bg-[#1D41E3] hover:text-white hover:border-[#5275F2] hover:shadow-[0_6px_20px_rgba(29,65,227,0.35)] active:scale-[0.98]",
    glass:
      "bg-[var(--surface-bg)] backdrop-blur-md text-[var(--text-primary)] border border-[var(--surface-border)] hover:border-[#5275F2] hover:bg-[#1D41E3]/10 hover:shadow-[0_6px_20px_rgba(29,65,227,0.25)] active:scale-[0.98]",
    danger:
      "bg-[#EF4444] text-white border-2 border-[#EF4444] hover:bg-[#DC2626] hover:shadow-[0_6px_20px_rgba(239,68,68,0.4)] active:scale-[0.98]",
  }[variant] || "bg-[#1D41E3] text-white border-2 border-[#1D41E3]";

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`group relative inline-flex items-center justify-center font-medium transition-all duration-300 cursor-pointer select-none overflow-hidden outline-none ${
        fullWidth ? "w-full" : "w-auto"
      } ${sizeClasses} ${variantStyles} ${
        disabled || loading ? "opacity-50 cursor-not-allowed hover:shadow-none active:scale-100" : ""
      } bm-sheen-effect ${className}`}
      {...props}
    >
      {loading ? (
        <>
          <Loader2 size={defaultIconSize} className="animate-spin" />
          <span>Processing...</span>
        </>
      ) : (
        <>
          {iconPosition === "left" && renderedIcon && (
            <span className="inline-flex items-center justify-center transition-transform duration-300 group-hover:-translate-x-1">
              {renderedIcon}
            </span>
          )}
          <span>{children}</span>
          {iconPosition === "right" && renderedIcon && (
            <span className="inline-flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1">
              {renderedIcon}
            </span>
          )}
        </>
      )}
    </button>
  );
};

export default AnimatedButton;
