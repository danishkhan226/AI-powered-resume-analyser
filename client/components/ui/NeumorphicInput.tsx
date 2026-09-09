"use client";

import React, { useState, useEffect } from "react";
import { AlertCircle } from "lucide-react";

export interface NeumorphicInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  icon?: React.ReactNode;
  rightElement?: React.ReactNode;
  fullWidth?: boolean;
  placeholders?: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
}

export const NeumorphicInput: React.FC<NeumorphicInputProps> = ({
  label,
  error,
  helperText,
  icon,
  rightElement,
  fullWidth = true,
  placeholder,
  placeholders,
  typingSpeed = 80,
  deletingSpeed = 40,
  pauseDuration = 1600,
  className = "",
  disabled = false,
  id,
  type = "text",
  value,
  onChange,
  onBlur,
  ...props
}) => {
  const hasMultiplePlaceholders = Boolean(placeholders && placeholders.length > 0);
  const [animatedPlaceholder, setAnimatedPlaceholder] = useState<string>(
    hasMultiplePlaceholders ? placeholders![0] : placeholder || ""
  );

  useEffect(() => {
    if (!hasMultiplePlaceholders || !placeholders) {
      return;
    }

    let isMounted = true;
    let timeoutId: NodeJS.Timeout;
    let charIndex = 0;
    let arrayIndex = 0;
    let isDeleting = false;

    const typeStep = () => {
      if (!isMounted) return;

      const currentText = placeholders[arrayIndex];

      if (isDeleting) {
        charIndex--;
        setAnimatedPlaceholder(currentText.substring(0, charIndex));
      } else {
        charIndex++;
        setAnimatedPlaceholder(currentText.substring(0, charIndex));
      }

      const speed = isDeleting
        ? deletingSpeed
        : !isDeleting && charIndex === currentText.length
        ? pauseDuration
        : isDeleting && charIndex === 0
        ? 350
        : typingSpeed;

      if (!isDeleting && charIndex === currentText.length) {
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        arrayIndex = (arrayIndex + 1) % placeholders.length;
      }

      timeoutId = setTimeout(typeStep, speed);
    };

    timeoutId = setTimeout(typeStep, 300);

    return () => {
      isMounted = false;
      clearTimeout(timeoutId);
    };
  }, [hasMultiplePlaceholders, placeholders, typingSpeed, deletingSpeed, pauseDuration]);

  const displayPlaceholder = hasMultiplePlaceholders ? animatedPlaceholder : placeholder;

  return (
    <div className={`flex flex-col gap-1.5 ${fullWidth ? "w-full" : "w-auto max-w-[380px]"} ${className}`}>
      {label && (
        <label
          htmlFor={id}
          className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] flex items-center justify-between"
        >
          <span>{label}</span>
          {error && (
            <span className="normal-case text-[11px] text-[#EF4444] font-medium flex items-center gap-1">
              <AlertCircle size={12} />
              {error}
            </span>
          )}
        </label>
      )}

      <div className="relative flex items-center w-full">
        {icon && (
          <div className="absolute left-3.5 flex items-center justify-center text-[var(--text-muted)] pointer-events-none z-10">
            {icon}
          </div>
        )}

        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          disabled={disabled}
          placeholder={displayPlaceholder}
          className={`w-full text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] rounded-[10px] outline-none transition-all duration-200 py-3 ${
            icon ? "pl-11" : "pl-4"
          } ${rightElement ? "pr-11" : "pr-4"} ${
            error
              ? "bg-[#FEF2F2] dark:bg-[#16131B] border border-[#EF4444] shadow-[inset_3px_3px_6px_rgba(239,68,68,0.15),0_0_0_1px_rgba(239,68,68,0.3)]"
              : "bm-neumorphic-inset"
          } ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
          {...props}
        />

        {rightElement && (
          <div className="absolute right-3.5 flex items-center justify-center z-10">
            {rightElement}
          </div>
        )}
      </div>

      {!error && helperText && (
        <span className="text-xs text-[var(--text-muted)] pl-1 font-normal">{helperText}</span>
      )}
    </div>
  );
};

export default NeumorphicInput;
