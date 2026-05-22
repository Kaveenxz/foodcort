// components/GlassSelect.tsx
"use client";

import { forwardRef, SelectHTMLAttributes } from "react";

interface GlassSelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: { value: string; label: string }[];
  error?: string;
}

const GlassSelect = forwardRef<HTMLSelectElement, GlassSelectProps>(
  ({ label, options, error, className = "", ...props }, ref) => {
    return (
      <div className="space-y-2">
        <label className="block text-xs uppercase tracking-[0.2em] text-[#c9a96e] font-medium">
          {label}
        </label>
        <select
          ref={ref}
          className={`glass-input appearance-none cursor-pointer bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 fill=%22%23c9a96e%22 viewBox=%220 0 16 16%22%3E%3Cpath d=%22M8 10.5l-4-4h8l-4 4z%22/%3E%3C/svg%3E')] bg-[length:16px] bg-[right_16px_center] bg-no-repeat ${className}`}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-[#1a1a1a] text-[#f5f0e8]">
              {opt.label}
            </option>
          ))}
        </select>
        {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
      </div>
    );
  }
);

GlassSelect.displayName = "GlassSelect";

export default GlassSelect;