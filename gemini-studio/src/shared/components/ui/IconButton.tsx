import React from 'react';
import clsx from 'clsx';
import './IconButton.css';

interface IconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  'aria-label': string;
  isActive?: boolean;
}

export const IconButton = React.forwardRef<
  HTMLButtonElement,
  IconButtonProps
>(({ children, className, isActive, ...props }, ref) => {
  return (
    <button
      ref={ref}
      className={clsx(
        'icon-button',
        'focus-ring',
        isActive && 'icon-button-active',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
});

IconButton.displayName = 'IconButton';