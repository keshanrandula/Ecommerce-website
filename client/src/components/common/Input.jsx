import React from 'react';

/**
 * Reusable Form Input Component
 * Styled for LankaCraft boutique design language.
 */
export default function Input({
  label,
  error,
  helperText,
  id,
  className = '',
  type = 'text',
  ...props
}) {
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={id}
          className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1.5"
        >
          {label}
        </label>
      )}
      <input
        id={id}
        type={type}
        className={`w-full px-3.5 py-2.5 rounded-xl border bg-white text-xs text-brandText placeholder:text-brandText-light focus:outline-none focus:ring-1 transition ${
          error
            ? 'border-rose-400 focus:ring-rose-400'
            : 'border-cream-dark focus:border-terracotta focus:ring-terracotta'
        } ${className}`}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? `${id}-error` : helperText ? `${id}-helper` : undefined}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1 text-[11px] text-rose-600 font-medium">
          {error}
        </p>
      )}
      {!error && helperText && (
        <p id={`${id}-helper`} className="mt-1 text-[11px] text-brandText-light">
          {helperText}
        </p>
      )}
    </div>
  );
}
