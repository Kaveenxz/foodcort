// components/GlassInput.tsx
"use client";

import { forwardRef, InputHTMLAttributes } from "react";

interface GlassInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

const GlassInput = forwardRef<HTMLInputElement, GlassInputProps>(
  ({ label, error, className = "", ...props }, ref) => {
    return (
      <div className="space-y-2">
        <label className="block text-xs uppercase tracking-[0.2em] text-[#c9a96e] font-medium">
          {label}
        </label>
        <input
          ref={ref}
          className={`glass-input ${error ? "border-red-500/50 focus:border-red-500/50" : ""} ${className}`}
          {...props}
        />
        {error && (
          <p className="text-red-400 text-xs mt-1">{error}</p>
        )}
      </div>
    );
  }
);

GlassInput.displayName = "GlassInput";

export default GlassInput;