import { InputHTMLAttributes, forwardRef, useState } from 'react';
import { motion } from 'motion/react';

export interface LuxuryInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  error?: string;
  helperText?: string;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  size?: 'sm' | 'md' | 'lg';
}

const LuxuryInput = forwardRef<HTMLInputElement, LuxuryInputProps>(
  (
    {
      className = '',
      label,
      error,
      helperText,
      icon,
      iconPosition = 'left',
      size = 'md',
      disabled = false,
      ...props
    },
    ref
  ) => {
    const [isFocused, setIsFocused] = useState(false);

    // Size styles
    const sizeStyles = {
      sm: 'px-3 py-2 text-sm',
      md: 'px-4 py-3 text-base',
      lg: 'px-5 py-4 text-lg',
    };

    const iconSizes = {
      sm: 16,
      md: 18,
      lg: 20,
    };

    return (
      <div className={`w-full ${className}`}>
        {/* Label */}
        {label && (
          <motion.label
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="block text-sm font-medium text-[#2C2C2C] mb-2"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            {label}
          </motion.label>
        )}

        {/* Input Container */}
        <motion.div
          className="relative"
          animate={{
            scale: isFocused ? 1.01 : 1,
          }}
          transition={{ duration: 0.2 }}
        >
          {/* Icon Left */}
          {icon && iconPosition === 'left' && (
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#81D8D0] pointer-events-none">
              {icon}
            </div>
          )}

          {/* Input Field */}
          <motion.input
            ref={ref}
            className={`
              w-full
              ${sizeStyles[size]}
              ${icon && iconPosition === 'left' ? 'pl-12' : ''}
              ${icon && iconPosition === 'right' ? 'pr-12' : ''}
              rounded-2xl
              font-normal
              text-[#2C2C2C]
              placeholder:text-[#999999]
              outline-none
              transition-all duration-300
              disabled:opacity-50 disabled:cursor-not-allowed
              ${
                error
                  ? 'border-2 border-red-400 focus:border-red-500'
                  : 'border border-[#E5E5E5] focus:border-[#81D8D0]'
              }
            `}
            style={{
              background: isFocused
                ? 'rgba(255, 255, 255, 0.95)'
                : 'rgba(255, 255, 255, 0.7)',
              backdropFilter: 'blur(10px)',
              boxShadow: isFocused
                ? '0 0 0 4px rgba(129, 216, 208, 0.1), 0 8px 16px rgba(129, 216, 208, 0.15)'
                : '0 2px 8px rgba(0, 0, 0, 0.05)',
              fontFamily: 'Montserrat, sans-serif',
            }}
            onFocus={(e) => {
              setIsFocused(true);
              props.onFocus?.(e);
            }}
            onBlur={(e) => {
              setIsFocused(false);
              props.onBlur?.(e);
            }}
            disabled={disabled}
            {...props}
          />

          {/* Icon Right */}
          {icon && iconPosition === 'right' && (
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[#81D8D0] pointer-events-none">
              {icon}
            </div>
          )}

          {/* Focus Glow Effect */}
          {isFocused && (
            <motion.div
              className="absolute inset-0 rounded-2xl pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{
                background: 'radial-gradient(circle at center, rgba(129, 216, 208, 0.15), transparent)',
                filter: 'blur(8px)',
              }}
            />
          )}
        </motion.div>

        {/* Helper Text or Error */}
        {(helperText || error) && (
          <motion.p
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-2 text-xs ${error ? 'text-red-500' : 'text-[#666666]'}`}
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            {error || helperText}
          </motion.p>
        )}
      </div>
    );
  }
);

LuxuryInput.displayName = 'LuxuryInput';

export { LuxuryInput };
