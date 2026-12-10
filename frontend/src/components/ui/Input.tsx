import { forwardRef, useState, type InputHTMLAttributes } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { cn } from '../../lib/utils';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  hint?: string;
 labelRight?: React.ReactNode; 
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, id, className, type, labelRight, ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === 'password';
    const inputType = isPassword && showPassword ? 'text' : type;
    const inputId = id ?? props.name;
    

    return (
<<<<<<< Updated upstream
      <div className="flex flex-col gap-1.5 w-full">
    
         <div className="flex items-center justify-between ml-1">
          <label
            htmlFor={inputId}
            className="text-[11px] font-bold text-[#434654] leading-[16px]"
=======
      <div className="flex w-full flex-col gap-[7.5px]">
        <div className="ml-[4px] flex items-center justify-between">
          <label
            htmlFor={inputId}
            className="text-[11px] leading-[16px] font-bold text-text-tertiary uppercase"
>>>>>>> Stashed changes
          >
            {label}
          </label>
          {labelRight && <div>{labelRight}</div>}
        </div>

        <div className="relative">
<<<<<<< Updated upstream
            <input
    ref={ref}
    id={inputId}
    type={inputType}
    aria-invalid={!!error}
    aria-describedby={error ? `${inputId}-error` : undefined}
    className={cn(
      'w-full rounded-md  bg-primary-light px-4 py-3.5 transition-colors',
   
      'text-base leading-6 font-normal text-primary-active', 
      'placeholder:text-text-placeholder',
      'focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none',
      'disabled:cursor-not-allowed disabled:bg-surface disabled:text-text-disabled',
      error && 'border-error focus:border-error focus:ring-error/20',
      isPassword && 'pr-10',
      className,
    )}
    {...props}
  />
=======
          <input
            ref={ref}
            id={inputId}
            type={inputType}
            aria-invalid={!!error}
            aria-describedby={
              error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined
            }
            className={cn(
              'w-full h-12 rounded-[4px] bg-primary-light px-4 py-3.5 transition-colors',
              'text-[16px] leading-[24px] font-normal text-primary-active',
              'placeholder:text-[#737685]',
              'focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none',
              'disabled:cursor-not-allowed disabled:bg-surface disabled:text-text-disabled',
              error && 'border-error focus:border-error focus:ring-error/20',
              isPassword && 'pr-10',
              className,
            )}
            {...props}
          />
>>>>>>> Stashed changes

          {isPassword && (
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="absolute inset-y-0 right-0 flex items-center pr-4 text-[#737685] hover:text-text-secondary"
              tabIndex={-1}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          )}
        </div>

        {hint && !error && (
<<<<<<< Updated upstream
          <span className="text-[11px] text-text-placeholder ml-1">
=======
          <span
            id={`${inputId}-hint`}
            className="ml-[4px] text-[11px] leading-[16px] text-[#C3C6D6]"
          >
>>>>>>> Stashed changes
            {hint}
          </span>
        )}

        {error && (
          <span
            id={`${inputId}-error`}
            role="alert"
<<<<<<< Updated upstream
            className="text-[11px] font-medium text-error ml-1"
=======
            className="ml-[4px] text-[11px] leading-[16px] font-medium text-error"
>>>>>>> Stashed changes
          >
            {error}
          </span>
        )}
      </div>
    );
  },
);

Input.displayName = 'Input';