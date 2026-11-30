import React from 'react';

/**
 * Reusable Button Component
 * Styled for LankaCraft brand system (Green, Terracotta, Cream, Gold).
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  className = '',
  disabled,
  type = 'button',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center font-bold uppercase tracking-wider rounded-xl transition duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed select-none active:scale-[0.99]';

  const variants = {
    primary:
      'bg-green hover:bg-green-dark text-white focus-visible:ring-green shadow-sm',
    secondary:
      'bg-terracotta hover:bg-terracotta-hover text-white focus-visible:ring-terracotta shadow-sm',
    gold:
      'bg-gold hover:bg-gold-light text-brandText focus-visible:ring-gold shadow-sm',
    outline:
      'border border-cream-dark text-brandText hover:bg-cream focus-visible:ring-cream-dark',
    ghost:
      'text-brandText hover:bg-cream hover:text-green focus-visible:ring-cream',
    danger:
      'bg-rose-600 hover:bg-rose-700 text-white focus-visible:ring-rose-500 shadow-sm',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-[11px]',
    md: 'px-5 py-2.5 text-xs',
    lg: 'px-7 py-3.5 text-xs',
  };

  return (
    <button
      type={type}
      className={`${base} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && (
        <svg
          className="animate-spin -ml-1 mr-2 h-3.5 w-3.5 text-current"
          fill="none"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8v8H4z"
          />
        </svg>
      )}
      {children}
    </button>
  );
}
