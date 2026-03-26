import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, className = "", ...props }: InputProps) {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
          {label}
        </label>
      )}
      <input
        className={`w-full px-4 py-2 bg-white dark:bg-slate-800 border rounded-lg shadow-sm
          focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors duration-200
          text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500
          border-slate-300 dark:border-slate-600
          ${error ? "border-red-500 focus:ring-red-500" : ""}`}
        {...props}
      />
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
}
