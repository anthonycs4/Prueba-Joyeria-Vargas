import { HTMLAttributes } from 'react';
import { motion } from 'motion/react';

export interface LuxuryBadgeProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'primary' | 'secondary' | 'gold' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  dot?: boolean;
}

export function LuxuryBadge({
  className = '',
  variant = 'primary',
  size = 'md',
  dot = false,
  children,
  ...props
}: LuxuryBadgeProps) {
  const sizeStyles = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-1.5 text-base',
  };

  const variantStyles = {
    primary: `
      bg-gradient-to-br from-[#81D8D0] to-[#66C2BA]
      text-white
      shadow-md shadow-[#81D8D0]/30
    `,
    secondary: `
      bg-[#F8FFFE]
      text-[#81D8D0]
      border border-[#81D8D0]/30
    `,
    gold: `
      bg-gradient-to-br from-[#D4AF37] to-[#B8941F]
      text-white
      shadow-md shadow-[#D4AF37]/30
    `,
    outline: `
      bg-transparent
      text-[#2C2C2C]
      border border-[#E5E5E5]
    `,
  };

  return (
    <motion.div
      className={`
        inline-flex items-center justify-center gap-1.5
        rounded-full
        font-medium
        transition-all duration-300
        ${sizeStyles[size]}
        ${variantStyles[variant]}
        ${className}
      `}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.05 }}
      style={{
        fontFamily: 'Montserrat, sans-serif',
        letterSpacing: '0.05em',
      }}
      {...props}
    >
      {/* Dot Indicator */}
      {dot && (
        <motion.span
          className="w-1.5 h-1.5 rounded-full bg-current"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [1, 0.7, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      )}

      {children}
    </motion.div>
  );
}
