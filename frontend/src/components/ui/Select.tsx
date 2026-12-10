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
  (
    { label, error, options, placeholder, value, onChange, name, disabled },
    ref,
  ) => {
    return (
      <div className="flex w-full flex-col gap-1.5">
        <label className="ml-1 text-[11px] leading-[16px] font-bold text-[#434654]">
          {label}
        </label>

        <SelectPrimitive.Root
          value={value}
          onValueChange={onChange}
          name={name}
          disabled={disabled}
        >
          <SelectPrimitive.Trigger
            ref={ref}
            className={cn(
              'flex w-full items-center justify-between rounded-lg border border-transparent bg-[#E8F0FE] px-4 py-3.5 text-base text-gray-900 transition-colors focus:ring-2 focus:ring-primary/20 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50',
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
              className="animate-in fade-in-80 z-50 w-[var(--radix-select-trigger-width)] overflow-hidden rounded-md border border-border bg-card text-foreground shadow-md"
              position="popper"
            >
              <SelectPrimitive.Viewport className="p-1">
                {options.map((opt) => (
                  <SelectPrimitive.Item
                    key={opt}
                    value={opt}
                    className="focus:bg-accent focus:text-accent-foreground relative flex w-full cursor-default items-center rounded-sm py-1.5 pr-2 pl-8 text-sm outline-none select-none hover:bg-surface data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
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
          <span className="ml-1 text-[11px] font-medium text-error">
            {error}
          </span>
        )}
      </div>
    );
  },
);

Select.displayName = 'Select';
