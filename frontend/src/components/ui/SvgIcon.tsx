import { cn } from '../../lib/utils';

interface SvgIconProps extends React.HTMLAttributes<HTMLSpanElement> {
  src: string;
  className?: string;
  size?: number;
}

export function SvgIcon({ src, className, size = 18, ...props }: SvgIconProps) {
  return (
    <span
      role="img"
      aria-hidden="true"
      className={cn('inline-block bg-current', className)}
      style={{
        width: size,
        height: size,
        maskImage: `url(${src})`,
        maskSize: 'contain',
        maskRepeat: 'no-repeat',
        maskPosition: 'center',
        WebkitMaskImage: `url(${src})`,
        WebkitMaskSize: 'contain',
        WebkitMaskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
      }}
      {...props}
    />
  );
}