import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  glow?: boolean;
  hover?: boolean;
}

interface CardSectionProps {
  children: ReactNode;
  className?: string;
}

export default function Card({
  children,
  className = '',
  glow = false,
  hover = true,
}: CardProps) {
  return (
    <div
      className={`rounded-xl bg-card border border-border
        ${glow ? 'border-border-gold animate-glow-pulse' : ''}
        ${hover ? 'transition-all duration-300 hover:border-gold/40 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-gold/5' : ''}
        ${className}`}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className = '' }: CardSectionProps) {
  return (
    <div className={`px-6 py-4 border-b border-border ${className}`}>
      {children}
    </div>
  );
}

export function CardBody({ children, className = '' }: CardSectionProps) {
  return <div className={`px-6 py-4 ${className}`}>{children}</div>;
}

export function CardFooter({ children, className = '' }: CardSectionProps) {
  return (
    <div className={`px-6 py-4 border-t border-border ${className}`}>
      {children}
    </div>
  );
}
