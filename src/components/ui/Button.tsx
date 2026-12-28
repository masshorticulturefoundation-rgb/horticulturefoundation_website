import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/utils/cn';

type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'outline';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}

type ButtonAsButton = BaseProps & {
  as?: 'button';
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  onClick?: () => void;
};

type ButtonAsLink = BaseProps & {
  as: 'link';
  to: string;
};

type ButtonAsAnchor = BaseProps & {
  as: 'a';
  href: string;
  target?: string;
  rel?: string;
};

export type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsAnchor;

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-forest-green text-white hover:bg-dark-green focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2',
  secondary:
    'bg-dark-green text-white hover:bg-forest-green focus-visible:ring-2 focus-visible:ring-dark-green focus-visible:ring-offset-2',
  accent:
    'bg-light-green text-dark-green hover:bg-light-green/90 focus-visible:ring-2 focus-visible:ring-light-green focus-visible:ring-offset-2 focus-visible:ring-offset-dark-green',
  outline:
    'border border-forest-green text-forest-green hover:bg-forest-green hover:text-white focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
};

export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', className, children, ariaLabel } = props;
  const classes = cn(
    'group inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50',
    variantStyles[variant],
    sizeStyles[size],
    className,
  );

  if (props.as === 'link') {
    return (
      <Link className={classes} to={props.to} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  if (props.as === 'a') {
    return (
      <a
        className={classes}
        href={props.href}
        target={props.target}
        rel={props.rel}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={props.type ?? 'button'}
      disabled={props.disabled}
      onClick={props.onClick}
      aria-label={ariaLabel}
      className={classes}
    >
      {children}
    </button>
  );
}
