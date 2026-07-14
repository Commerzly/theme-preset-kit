import React, { useState } from 'react';
import { cn } from '../../lib/cn';

interface AnimatedButtonProps {
  children: React.ReactNode;
  className?: string;
  btnType?: 'primary' | 'secondary' | 'gray';
  onClick?: () => void;
  disabled?: boolean;
  isAddToCart?: boolean;
  /** Merchant-authored overrides (product detail buttons). When set, they win
   *  over the theme palette. */
  bgColor?: string;
  textColor?: string;
  /** Optional hover background for the merchant override. Falls back to bgColor. */
  hoverBgColor?: string;
}

const AnimatedButton: React.FC<AnimatedButtonProps> = ({
  children,
  className = '',
  btnType = 'primary',
  onClick,
  disabled = false,
  isAddToCart = false,
  bgColor,
  textColor,
  hoverBgColor,
}) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const baseClasses = 'px-4 py-2 rounded-lg font-medium transition-all duration-300 relative overflow-hidden';
  const typeClasses = {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white',
    secondary: 'bg-green-600 hover:bg-green-700 text-white',
    gray: 'bg-gray-500 hover:bg-gray-600 text-white',
  };

  // Merchant override wins (product-detail / product-card custom buttons).
  // Unset => undefined => the Tailwind typeClasses keep the theme's own look.
  const overrideStyle: React.CSSProperties | undefined =
    bgColor && !(showSuccess && isAddToCart)
      ? {
          backgroundColor: isHovered ? hoverBgColor || bgColor : bgColor,
          color: textColor || '#FFFFFF',
        }
      : undefined;

  const handleClick = () => {
    if (disabled || isAnimating) return;

    if (isAddToCart) {
      setIsAnimating(true);
      setShowSuccess(true);

      // Trigger the original onClick
      onClick?.();

      // Reset animation after delay
      setTimeout(() => {
        setIsAnimating(false);
      }, 600);

      setTimeout(() => {
        setShowSuccess(false);
      }, 2000);
    } else {
      onClick?.();
    }
  };

  return (
    <button
      className={cn(
        baseClasses,
        typeClasses[btnType],
        disabled && 'opacity-50 cursor-not-allowed',
        isAnimating && isAddToCart && 'animate-cartPulse transform',
        showSuccess && isAddToCart && 'bg-green-600',
        className
      )}
      style={overrideStyle}
      onClick={handleClick}
      disabled={disabled}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <span className={cn(
        'inline-flex items-center justify-center',
        isAnimating && isAddToCart && 'animate-slideUp'
      )}>
        {showSuccess && isAddToCart ? (
          <>
            <svg 
              className="w-4 h-4 mr-2 animate-checkmark" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M5 13l4 4L19 7" 
              />
            </svg>
            Added!
          </>
        ) : (
          children
        )}
      </span>
      
      {/* Ripple effect */}
      {isAnimating && isAddToCart && (
        <span className="absolute inset-0 animate-ripple">
          <span className="absolute inset-0 rounded-lg bg-white opacity-25"></span>
        </span>
      )}

      {/* Flying cart icon animation */}
      {isAnimating && isAddToCart && (
        <span className="absolute -top-2 left-1/2 -translate-x-1/2 animate-flyToCart pointer-events-none">
          <svg 
            className="w-6 h-6 text-white" 
            fill="currentColor" 
            viewBox="0 0 20 20"
          >
            <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3z" />
            <path fillRule="evenodd" d="M16 16a2 2 0 11-4 0 2 2 0 014 0zM6 18a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
          </svg>
        </span>
      )}
    </button>
  );
};

export default AnimatedButton;