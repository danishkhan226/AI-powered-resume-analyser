"use client";

import React, { useEffect } from "react";
import { Check, AlertTriangle, X, Info } from "lucide-react";
import AnimatedButton from "./AnimatedButton";

export type SweetAlertType = "success" | "warning" | "error" | "info";

export interface SweetAlertBoxProps {
  isOpen: boolean;
  type?: SweetAlertType;
  title: string;
  message?: string;
  confirmText?: string;
  cancelText?: string;
  showCancel?: boolean;
  onConfirm?: () => void;
  onCancel?: () => void;
  onClose?: () => void;
}

export const SweetAlertBox: React.FC<SweetAlertBoxProps> = ({
  isOpen,
  type = "success",
  title,
  message,
  confirmText,
  cancelText = "Cancel",
  showCancel = false,
  onConfirm,
  onCancel,
  onClose,
}) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleClose = () => {
    if (onClose) onClose();
    if (onCancel) onCancel();
  };

  const handleConfirm = () => {
    if (onConfirm) onConfirm();
    if (onClose) onClose();
  };

  const getDefaultConfirmText = () => {
    if (confirmText) return confirmText;
    switch (type) {
      case "success":
        return "Continue";
      case "warning":
        return "Understood";
      case "error":
        return "Try Again";
      case "info":
      default:
        return "OK";
    }
  };

  const typeConfig = {
    success: {
      accent: "#22C55E",
      splash: "rgba(34, 197, 94, 0.15)",
      border: "rgba(34, 197, 94, 0.3)",
      badgeBg: "#22C55E",
      icon: <Check size={32} strokeWidth={3} className="text-white" />,
    },
    warning: {
      accent: "#F59E0B",
      splash: "rgba(245, 158, 11, 0.15)",
      border: "rgba(245, 158, 11, 0.3)",
      badgeBg: "#F59E0B",
      icon: <AlertTriangle size={30} strokeWidth={2.5} className="text-white" />,
    },
    error: {
      accent: "#EF4444",
      splash: "rgba(239, 68, 68, 0.15)",
      border: "rgba(239, 68, 68, 0.3)",
      badgeBg: "#EF4444",
      icon: <X size={32} strokeWidth={3} className="text-white" />,
    },
    info: {
      accent: "#1D41E3",
      splash: "rgba(29, 65, 227, 0.15)",
      border: "rgba(82, 117, 242, 0.3)",
      badgeBg: "#1D41E3",
      icon: <Info size={32} strokeWidth={2.5} className="text-white" />,
    },
  }[type] || {
    accent: "#1D41E3",
    splash: "rgba(29, 65, 227, 0.15)",
    border: "rgba(82, 117, 242, 0.3)",
    badgeBg: "#1D41E3",
    icon: <Info size={32} strokeWidth={2.5} className="text-white" />,
  };

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-in fade-in duration-200"
      onClick={handleClose}
    >
      <div
        className="relative bg-[var(--surface-bg)] border border-[var(--surface-border)] rounded-[20px] w-full max-w-[420px] p-8 text-center shadow-[var(--bm-shadow-lg)] flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-[var(--text-muted)] hover:text-[var(--text-primary)] p-1.5 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
          aria-label="Close dialog"
        >
          <X size={18} />
        </button>

        {/* Graphic Header with horizontal pastel splash & sparkles */}
        <div className="relative w-full h-24 flex items-center justify-center mb-4">
          <div
            className="absolute w-36 h-10 rounded-full blur-md"
            style={{ background: typeConfig.splash }}
          />

          <span
            className="absolute top-2 left-16 text-xs font-bold select-none opacity-70"
            style={{ color: typeConfig.accent }}
          >
            ✦
          </span>
          <span
            className="absolute bottom-3 left-20 text-[10px] select-none opacity-50"
            style={{ color: typeConfig.accent }}
          >
            °
          </span>
          <span
            className="absolute top-3 right-16 text-xs font-bold select-none opacity-70"
            style={{ color: typeConfig.accent }}
          >
            ✦
          </span>
          <span
            className="absolute bottom-2 right-20 text-[10px] select-none opacity-50"
            style={{ color: typeConfig.accent }}
          >
            °
          </span>

          <div
            className="relative w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition-transform animate-pulse"
            style={{
              backgroundColor: typeConfig.badgeBg,
              border: `3px solid ${typeConfig.border}`,
            }}
          >
            {typeConfig.icon}
          </div>
        </div>

        <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2 tracking-tight">{title}</h3>
        {message && <p className="text-sm text-[var(--text-secondary)] mb-6 max-w-[320px] leading-relaxed">{message}</p>}

        <div className="flex items-center gap-3 w-full mt-2">
          {showCancel && (
            <AnimatedButton
              variant="outline"
              size="md"
              onClick={handleClose}
              icon={null}
              className="flex-1"
            >
              {cancelText}
            </AnimatedButton>
          )}

          <AnimatedButton
            size="md"
            onClick={handleConfirm}
            fullWidth={!showCancel}
            className={showCancel ? "flex-1" : "w-full"}
            variant={type === "error" ? "danger" : "primary"}
          >
            {getDefaultConfirmText()}
          </AnimatedButton>
        </div>
      </div>
    </div>
  );
};

export default SweetAlertBox;
