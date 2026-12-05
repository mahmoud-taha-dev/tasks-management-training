import { cn } from '../../lib/utils';
import { Link } from 'react-router-dom';

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const sizeClasses = {
  sm: { icon: 'h-6 w-6', text: 'text-lg' },
  // text-h3 provides exactly 20px size, 28px line-height, and -0.2px letter-spacing
  md: { icon: 'h-8 w-8', text: 'text-h3' },
  lg: { icon: 'h-10 w-10', text: 'text-2xl' },
};

export function Logo({ className, showText = true, size = 'md' }: LogoProps) {
  return (
    <Link to="/" className={cn('flex items-center gap-2', className)}>
      {/* Mobile Icon */}
      <img
        src="/logo-solid.svg"
        alt="Taskly Logo"
        className={cn(
          'w-auto bg-transparent object-contain sm:hidden',
          sizeClasses[size].icon,
        )}
      />

      {/* Desktop Icon */}
      <img
        src="/logo-outline.svg"
        alt="Taskly Logo"
        className={cn(
          'hidden w-auto bg-transparent object-contain sm:block',
          sizeClasses[size].icon,
        )}
      />

      {showText && (
        <span
          className={cn(
            'font-bold text-primary-active',
            sizeClasses[size].text,
          )}
        >
          TASKLY
        </span>
      )}
    </Link>
  );
}
