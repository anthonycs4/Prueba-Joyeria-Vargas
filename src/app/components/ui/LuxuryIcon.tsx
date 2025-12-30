import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';

export interface LuxuryIconProps {
  icon: LucideIcon;
  size?: number;
  color?: string;
  animated?: boolean;
  variant?: 'default' | 'gold' | 'tiffany';
  onClick?: () => void;
  className?: string;
}

export function LuxuryIcon({
  icon: Icon,
  size = 24,
  color,
  animated = true,
  variant = 'gold',
  onClick,
  className = '',
}: LuxuryIconProps) {
  const colorVariants = {
    default: '#2C2C2C',
    gold: '#D4AF37',
    tiffany: '#81D8D0',
  };

  const iconColor = color || colorVariants[variant];

  return (
    <motion.div
      className={`inline-flex items-center justify-center ${onClick ? 'cursor-pointer' : ''} ${className}`}
      initial={false}
      whileHover={
        animated
          ? {
              scale: 1.1,
              rotate: [0, -10, 10, -10, 0],
            }
          : undefined
      }
      whileTap={onClick ? { scale: 0.95 } : undefined}
      transition={{
        duration: 0.3,
        ease: 'easeInOut',
      }}
      onClick={onClick}
    >
      <motion.div
        animate={
          animated
            ? {
                y: [0, -2, 0],
              }
            : undefined
        }
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <Icon
          size={size}
          style={{
            color: iconColor,
            strokeWidth: 1.5,
            filter: `drop-shadow(0 2px 4px ${iconColor}30)`,
          }}
        />
      </motion.div>

      {/* Glow Effect on Hover */}
      {animated && (
        <motion.div
          className="absolute inset-0 rounded-full pointer-events-none"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          style={{
            background: `radial-gradient(circle, ${iconColor}40, transparent)`,
            filter: 'blur(8px)',
          }}
        />
      )}
    </motion.div>
  );
}
