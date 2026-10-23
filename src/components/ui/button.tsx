import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-haniis-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 active:scale-[0.98]',
  {
    variants: {
      variant: {
        default:
          'bg-burgundy text-white shadow-sm hover:bg-burgundy-deep focus-visible:ring-burgundy',
        burgundy:
          'bg-burgundy text-white shadow-sm hover:bg-burgundy-deep focus-visible:ring-burgundy',
        champagne:
          'bg-champagne text-espresso font-semibold shadow-sm hover:bg-[#DFC293] border border-champagne-dark/30 focus-visible:ring-champagne-dark',
        secondary:
          'bg-surface-muted text-text-primary border border-border hover:bg-ivory hover:border-champagne-dark/40',
        outline:
          'border border-burgundy/30 text-burgundy hover:bg-burgundy-light hover:border-burgundy',
        ghost:
          'text-text-secondary hover:bg-surface-muted hover:text-text-primary',
        accent:
          'bg-accent-600 text-white shadow-sm hover:bg-accent-700',
        whatsapp:
          'bg-[#25D366] text-white shadow-sm hover:bg-[#20BD5A]',
        destructive:
          'bg-error text-white shadow-sm hover:bg-red-700',
        link:
          'text-burgundy underline-offset-4 hover:underline p-0 h-auto',
      },
      size: {
        sm: 'h-9 px-3 text-xs',
        default: 'h-11 px-5 text-sm',
        lg: 'h-12 px-8 text-base',
        xl: 'h-14 px-10 text-lg',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
