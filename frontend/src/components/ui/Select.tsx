import * as React from 'react';
import * as SelectPrimitive from '@radix-ui/react-select';
import { Check, ChevronDown } from 'lucide-react';
import { cn } from '../../lib/utils';

interface SelectProps {
  label: string;
  error?: string;
  options: readonly string[];
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  name?: string;
  disabled?: boolean;
}

export const Select = React.forwardRef<HTMLButtonElement, SelectProps>(
  ({ label, error, options, placeholder, value, onChange, name, disabled }, ref) => {
    return (
      <div className="flex flex-col gap-1.5 w-full">
        <label className="text-[11px] font-bold text-[#434654] leading-[16px] ml-1">
          {label}
        </label>

        <SelectPrimitive.Root value={value} onValueChange={onChange} name={name} disabled={disabled}>
       <SelectPrimitive.Trigger
  ref={ref}
  className={cn(
     
    'flex w-full items-center justify-between rounded-lg border border-transparent bg-[#E8F0FE] px-4 py-3.5 text-base text-gray-900 transition-colors focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-50',
    error && 'border-error focus:ring-error/20',
  )}
  aria-invalid={!!error}
>
            <SelectPrimitive.Value placeholder={placeholder} />
            <SelectPrimitive.Icon asChild>
              <ChevronDown className="h-4 w-4 opacity-50" />
            </SelectPrimitive.Icon>
          </SelectPrimitive.Trigger>

          <SelectPrimitive.Portal>
            <SelectPrimitive.Content
              // التعديل هنا: بنخلي العرض ياخد عرض الـ Trigger بالظبط
              className="z-50 w-[var(--radix-select-trigger-width)] overflow-hidden rounded-md border border-border bg-card text-foreground shadow-md animate-in fade-in-80"
              position="popper"
            >
              <SelectPrimitive.Viewport className="p-1">
                {options.map((opt) => (
                  <SelectPrimitive.Item
                    key={opt}
                    value={opt}
                    className="relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 hover:bg-surface"
                  >
                    <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
                      <SelectPrimitive.ItemIndicator>
                        <Check className="h-4 w-4" />
                      </SelectPrimitive.ItemIndicator>
                    </span>
                    <SelectPrimitive.ItemText>{opt}</SelectPrimitive.ItemText>
                  </SelectPrimitive.Item>
                ))}
              </SelectPrimitive.Viewport>
            </SelectPrimitive.Content>
          </SelectPrimitive.Portal>
        </SelectPrimitive.Root>

        {error && (
          <span className="text-[11px] font-medium text-error ml-1">
            {error}
          </span>
        )}
      </div>
    );
  }
);

Select.displayName = 'Select';