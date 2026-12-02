import { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
  isLoading?: boolean;
}

export default function Button({
  variant = 'primary',
  size = 'md',
  children,
  isLoading = false,
  disabled = false,
  className = '',
  ...props
}: ButtonProps): JSX.Element {
  const baseStyles =
    'font-semibold rounded-base transition-all duration-300 ease-smooth focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2 whitespace-nowrap';

  const variants = {
    primary:
      'bg-primary-blue text-neutral-white hover:bg-primary-blue-dark focus-visible:outline-primary-blue shadow-sm hover:shadow-md',
    secondary:
      'bg-neutral-off-white text-primary-blue border border-neutral-100 hover:bg-neutral-50 hover:border-primary-blue focus-visible:outline-primary-blue',
    outline:
      'bg-transparent text-primary-blue border-2 border-primary-blue hover:bg-primary-blue hover:text-neutral-white focus-visible:outline-primary-blue',
    ghost:
      'text-primary-blue bg-transparent hover:bg-neutral-50 focus-visible:outline-primary-blue',
  };

  const sizes = {
    sm: 'px-lg py-sm text-body-sm',
    md: 'px-xl py-md text-body-sm',
    lg: 'px-2xl py-lg text-body',
  };

  return (
    <button
      disabled={disabled || isLoading}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {isLoading ? (
        <>
          <span className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
          Loading...
        </>
      ) : (
        children
      )}
    </button>
  );
}
