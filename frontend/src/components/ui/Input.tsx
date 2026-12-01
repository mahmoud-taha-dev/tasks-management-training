import { forwardRef, type InputHTMLAttributes } from 'react';
import { cn } from '../../lib/utils';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  hint?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, id, className, ...props }, ref) => {
    const inputId = id ?? props.name;

    return (
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor={inputId}
          className="text-label-md font-medium text-foreground"
        >
          {label}
        </label>

        <input
          ref={ref}
          id={inputId}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : undefined}
          className={cn(
            'rounded-md border border-border bg-background px-3 py-2 text-body-md text-foreground transition-colors',
            'focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none',
            'disabled:cursor-not-allowed disabled:bg-surface',
            error && 'border-error focus:border-error focus:ring-error/20',
            className,
          )}
          {...props}
        />

        {hint && !error && (
          <span className="text-caption text-text-muted">{hint}</span>
        )}

        {error && (
          <span
            id={`${inputId}-error`}
            role="alert"
            className="text-caption font-medium text-error"
          >
            {error}
          </span>
        )}
      </div>
    );
  },
);

Input.displayName = 'Input';
