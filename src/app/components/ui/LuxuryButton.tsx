import { ButtonHTMLAttributes, forwardRef } from 'react';
import { motion, HTMLMotionProps } from 'motion/react';
import { Loader2 } from 'lucide-react';

export interface LuxuryButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'style'> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'link';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  loading?: boolean;
  fullWidth?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

const LuxuryButton = forwardRef<HTMLButtonElement, LuxuryButtonProps>(
  (
    {
      className = '',
      variant = 'primary',
      size = 'md',
      loading = false,
      fullWidth = false,
      disabled = false,
      children,
      icon,
      iconPosition = 'left',
      ...props
    },
    ref
  ) => {
    // Size styles
    const sizeStyles = {
      sm: 'px-4 py-2 text-sm gap-1.5',
      md: 'px-6 py-3 text-base gap-2',
      lg: 'px-8 py-4 text-lg gap-2.5',
      xl: 'px-10 py-5 text-xl gap-3',
    };

    // Variant styles
    const variantStyles = {
      primary: `
        bg-gradient-to-br from-[#81D8D0] to-[#66C2BA]
        text-white
        shadow-lg shadow-[#81D8D0]/30
        hover:shadow-xl hover:shadow-[#81D8D0]/40
        hover:from-[#D4AF37] hover:to-[#B8941F]
        active:scale-95
        disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-lg
      `,
      secondary: `
        bg-transparent
        text-[#D4AF37]
        border-2 border-[#D4AF37]
        shadow-md shadow-[#D4AF37]/10
        hover:bg-[#D4AF37] hover:text-white
        hover:shadow-lg hover:shadow-[#D4AF37]/30
        active:scale-95
        disabled:opacity-50 disabled:cursor-not-allowed
      `,
      ghost: `
        bg-transparent
        text-[#2C2C2C]
        hover:bg-[#81D8D0]/10
        hover:text-[#81D8D0]
        active:scale-95
        disabled:opacity-50 disabled:cursor-not-allowed
      `,
      link: `
        bg-transparent
        text-[#81D8D0]
        hover:text-[#D4AF37]
        underline-offset-4 hover:underline
        active:scale-95
        disabled:opacity-50 disabled:cursor-not-allowed
      `,
    };

    const baseStyles = `
      relative
      inline-flex items-center justify-center
      font-medium
      rounded-full
      transition-all duration-300 ease-out
      outline-none
      focus-visible:ring-2 focus-visible:ring-[#81D8D0] focus-visible:ring-offset-2
      ${fullWidth ? 'w-full' : ''}
      ${sizeStyles[size]}
      ${variantStyles[variant]}
      ${className}
    `;

    return (
      <motion.button
        ref={ref}
        className={baseStyles}
        disabled={disabled || loading}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        {...props}
      >
        {/* Loading Spinner */}
        {loading && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
          >
            <Loader2 className="animate-spin" size={size === 'sm' ? 14 : size === 'md' ? 16 : 20} />
          </motion.div>
        )}

        {/* Icon Left */}
        {!loading && icon && iconPosition === 'left' && (
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2 }}
          >
            {icon}
          </motion.span>
        )}

        {/* Content */}
        {!loading && children}

        {/* Icon Right */}
        {!loading && icon && iconPosition === 'right' && (
          <motion.span
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2 }}
          >
            {icon}
          </motion.span>
        )}

        {/* Shine Effect on Hover */}
        <motion.div
          className="absolute inset-0 rounded-full"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)',
            transform: 'translateX(-100%)',
          }}
          animate={{
            transform: ['translateX(-100%)', 'translateX(100%)'],
          }}
          transition={{
            duration: 0.6,
            repeat: Infinity,
            repeatDelay: 3,
          }}
        />
      </motion.button>
    );
  }
);

LuxuryButton.displayName = 'LuxuryButton';

export { LuxuryButton };
