import { HTMLAttributes, forwardRef } from 'react';
import { motion } from 'motion/react';

export interface LuxuryCardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'glass' | 'bordered';
  hover?: boolean;
  clickable?: boolean;
}

const LuxuryCard = forwardRef<HTMLDivElement, LuxuryCardProps>(
  (
    {
      className = '',
      variant = 'default',
      hover = true,
      clickable = false,
      children,
      ...props
    },
    ref
  ) => {
    const variantStyles = {
      default: `
        bg-white
        shadow-md
      `,
      elevated: `
        bg-white
        shadow-xl
      `,
      glass: `
        bg-white/80
        backdrop-blur-md
        border border-white/20
      `,
      bordered: `
        bg-white
        border-2 border-[#E5E5E5]
      `,
    };

    return (
      <motion.div
        ref={ref}
        className={`
          relative
          rounded-2xl
          p-6
          transition-all duration-300 ease-out
          ${variantStyles[variant]}
          ${clickable ? 'cursor-pointer' : ''}
          ${className}
        `}
        initial={false}
        whileHover={
          hover
            ? {
                y: -8,
                boxShadow: '0 20px 40px rgba(129, 216, 208, 0.15), 0 0 0 1px rgba(212, 175, 55, 0.3)',
              }
            : undefined
        }
        whileTap={clickable ? { scale: 0.98 } : undefined}
        {...props}
      >
        {/* Gold Border on Hover */}
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          style={{
            background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.1) 0%, rgba(129, 216, 208, 0.1) 100%)',
            padding: '1px',
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />

        {/* Content */}
        {children}

        {/* Shimmer Effect on Hover */}
        <motion.div
          className="absolute top-0 left-0 right-0 h-full rounded-2xl pointer-events-none overflow-hidden"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
        >
          <motion.div
            className="h-full w-32"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.5), transparent)',
            }}
            animate={{
              x: ['-200%', '500%'],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              repeatDelay: 2,
              ease: 'easeInOut',
            }}
          />
        </motion.div>
      </motion.div>
    );
  }
);

LuxuryCard.displayName = 'LuxuryCard';

export { LuxuryCard };
