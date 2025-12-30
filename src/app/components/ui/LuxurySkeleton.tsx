import { HTMLAttributes } from 'react';
import { motion } from 'motion/react';

export interface LuxurySkeletonProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'text' | 'circular' | 'rectangular' | 'card';
  width?: string | number;
  height?: string | number;
  animation?: 'pulse' | 'wave' | 'shimmer';
}

export function LuxurySkeleton({
  className = '',
  variant = 'text',
  width,
  height,
  animation = 'shimmer',
  ...props
}: LuxurySkeletonProps) {
  // Variant-specific styles
  const variantStyles = {
    text: 'h-4 rounded',
    circular: 'rounded-full aspect-square',
    rectangular: 'rounded-lg',
    card: 'h-48 rounded-2xl',
  };

  // Base styles
  const baseStyles = `
    relative
    overflow-hidden
    bg-gradient-to-r from-[#F8FFFE] via-[#E8F7F6] to-[#F8FFFE]
    ${variantStyles[variant]}
  `;

  // Animation variants
  const animations = {
    pulse: {
      opacity: [0.5, 1, 0.5],
      transition: {
        duration: 1.5,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
    wave: {
      backgroundPosition: ['200% 0', '-200% 0'],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: 'linear',
      },
    },
    shimmer: {},
  };

  return (
    <motion.div
      className={`${baseStyles} ${className}`}
      style={{
        width: width || (variant === 'text' ? '100%' : width),
        height: height,
      }}
      animate={animations[animation]}
      {...props}
    >
      {/* Shimmer Effect */}
      {animation === 'shimmer' && (
        <motion.div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(129, 216, 208, 0.3), transparent)',
          }}
          animate={{
            x: ['-100%', '200%'],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
            repeatDelay: 0.5,
          }}
        />
      )}

      {/* Gold Accent Shimmer */}
      {animation === 'shimmer' && (
        <motion.div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.2), transparent)',
          }}
          animate={{
            x: ['200%', '-100%'],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.5,
          }}
        />
      )}
    </motion.div>
  );
}

// Preset skeleton components
export function LuxurySkeletonText({ lines = 3, ...props }: { lines?: number } & LuxurySkeletonProps) {
  return (
    <div className="space-y-2">
      {Array.from({ length: lines }).map((_, i) => (
        <LuxurySkeleton
          key={i}
          variant="text"
          width={i === lines - 1 ? '70%' : '100%'}
          {...props}
        />
      ))}
    </div>
  );
}

export function LuxurySkeletonCard() {
  return (
    <div className="space-y-4">
      <LuxurySkeleton variant="rectangular" height="200px" />
      <LuxurySkeleton variant="text" width="80%" />
      <LuxurySkeleton variant="text" width="60%" />
    </div>
  );
}

export function LuxurySkeletonAvatar({ size = 48 }: { size?: number }) {
  return <LuxurySkeleton variant="circular" width={size} height={size} />;
}
