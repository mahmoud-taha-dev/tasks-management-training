import { forwardRef, type InputHTMLAttributes } from 'react';
import { cn } from '../../lib/utils';

interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, id, className, ...props }, ref) => {
    const checkboxId = id ?? props.name;
    return (
      <label htmlFor={checkboxId} className={cn('flex cursor-pointer items-center gap-2', className)}>
        <input
          ref={ref}
          id={checkboxId}
          type="checkbox"
          className="border-border text-primary focus:ring-primary/20 h-4 w-4 rounded-sm transition-colors"
          {...props}
        />
        <span className="text-body-sm text-text-secondary select-none">{label}</span>
      </label>
    );
  }
);

Checkbox.displayName = 'Checkbox';