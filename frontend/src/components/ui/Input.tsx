import {
  forwardRef,
  useState,
  type InputHTMLAttributes,
  type ReactNode,
} from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { cn } from '../../lib/utils';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  hint?: string;
  labelRight?: ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, id, className, type, labelRight, ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === 'password';
    const inputType = isPassword && showPassword ? 'text' : type;
    const inputId = id ?? props.name;

    return (
      <div className="flex w-full flex-col gap-1.5">
        <div className="ml-1 flex items-center justify-between">
          <label
            htmlFor={inputId}
            className="text-[11px] font-bold leading-[16px] text-[#434654]"
          >
            {label}
          </label>
          {labelRight && <div>{labelRight}</div>}
        </div>

        <div className="relative">
          <input
            ref={ref}
            id={inputId}
            type={inputType}
            aria-invalid={!!error}
            aria-describedby={
              error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined
            }
            className={cn(
              'w-full rounded-md bg-primary-light px-4 py-3.5 transition-colors',
              'text-base font-normal leading-6 text-primary-active',
              'placeholder:text-text-placeholder',
              'focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none',
              'disabled:cursor-not-allowed disabled:bg-surface disabled:text-text-disabled',
              error && 'border-error focus:border-error focus:ring-error/20',
              isPassword && 'pr-10',
              className,
            )}
            {...props}
          />

          {isPassword && (
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="absolute inset-y-0 right-0 flex items-center pr-4 text-text-muted hover:text-text-secondary"
              tabIndex={-1}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          )}
        </div>

        {hint && !error && (
          <span
            id={`${inputId}-hint`}
            className="ml-1 text-[11px] text-text-placeholder"
          >
            {hint}
          </span>
        )}

        {error && (
          <span
            id={`${inputId}-error`}
            role="alert"
            className="text-[11px] font-medium text-error ml-1"
          >
            {error}
          </span>
        )}
      </div>
    );
  },
);

Input.displayName = 'Input';