import { cn } from '../../lib/utils';
import { Link } from 'react-router-dom';

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

// Use text-h3 for the default md size to match Figma perfectly
const sizeClasses = {
  sm: { icon: 'h-6 w-6', text: 'text-lg' },
  md: { icon: 'h-8 w-8', text: 'text-h3' }, // Changed to text-h3
  lg: { icon: 'h-10 w-10', text: 'text-2xl' },
};

export function Logo({ className, showText = true, size = 'md' }: LogoProps) {
  return (
    <Link to="/" className={cn('flex items-center gap-2', className)}>
    
      <img
        src="/logo-solid.svg"
        alt="Taskly Logo"
        className={cn('w-auto object-contain bg-transparent sm:hidden', sizeClasses[size].icon)}
      />

  
      <img
        src="/logo-outline.svg"
        alt="Taskly Logo"
        className={cn('w-auto object-contain bg-transparent hidden sm:block', sizeClasses[size].icon)}
      />

      {showText && (
        <span
          className={cn(
            'font-bold tracking-tight text-primary-active',  
            sizeClasses[size].text
          )}
        >
          TASKLY
        </span>
      )}
    </Link>
  );
}