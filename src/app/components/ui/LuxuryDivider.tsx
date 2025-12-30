import { HTMLAttributes } from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

export interface LuxuryDividerProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'simple' | 'ornamental' | 'gradient';
  thickness?: 'thin' | 'medium' | 'thick';
  spacing?: 'sm' | 'md' | 'lg' | 'xl';
  ornament?: 'diamond' | 'sparkle' | 'circle' | 'none';
}

export function LuxuryDivider({
  className = '',
  variant = 'ornamental',
  thickness = 'thin',
  spacing = 'md',
  ornament = 'diamond',
  ...props
}: LuxuryDividerProps) {
  const thicknessStyles = {
    thin: 'h-px',
    medium: 'h-0.5',
    thick: 'h-1',
  };

  const spacingStyles = {
    sm: 'my-4',
    md: 'my-8',
    lg: 'my-12',
    xl: 'my-16',
  };

  // Simple divider
  if (variant === 'simple') {
    return (
      <motion.div
        className={`w-full ${thicknessStyles[thickness]} ${spacingStyles[spacing]} ${className}`}
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        style={{
          background: 'linear-gradient(90deg, transparent, #D4AF37, transparent)',
        }}
        {...props}
      />
    );
  }

  // Gradient divider
  if (variant === 'gradient') {
    return (
      <motion.div
        className={`w-full ${thicknessStyles[thickness]} ${spacingStyles[spacing]} ${className}`}
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        style={{
          background: 'linear-gradient(90deg, #81D8D0, #D4AF37, #81D8D0)',
        }}
        {...props}
      />
    );
  }

  // Ornamental divider (default)
  const ornamentIcons = {
    diamond: (
      <div
        className="w-3 h-3 rotate-45"
        style={{
          background: 'linear-gradient(135deg, #D4AF37 0%, #B8941F 100%)',
          boxShadow: '0 0 12px rgba(212, 175, 55, 0.6)',
        }}
      />
    ),
    sparkle: <Sparkles size={18} style={{ color: '#D4AF37' }} />,
    circle: (
      <div
        className="w-2.5 h-2.5 rounded-full"
        style={{
          background: 'linear-gradient(135deg, #D4AF37 0%, #B8941F 100%)',
          boxShadow: '0 0 12px rgba(212, 175, 55, 0.6)',
        }}
      />
    ),
    none: null,
  };

  return (
    <motion.div
      className={`flex items-center justify-center gap-4 ${spacingStyles[spacing]} ${className}`}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      {...props}
    >
      {/* Left Line */}
      <motion.div
        className={`flex-1 ${thicknessStyles[thickness]}`}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        style={{
          background: 'linear-gradient(90deg, transparent 0%, #D4AF37 100%)',
          transformOrigin: 'left',
        }}
      />

      {/* Ornament */}
      {ornament !== 'none' && (
        <motion.div
          initial={{ scale: 0, rotate: 0 }}
          whileInView={{ scale: 1, rotate: 360 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
        >
          {ornamentIcons[ornament]}
        </motion.div>
      )}

      {/* Right Line */}
      <motion.div
        className={`flex-1 ${thicknessStyles[thickness]}`}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        style={{
          background: 'linear-gradient(90deg, #D4AF37 0%, transparent 100%)',
          transformOrigin: 'right',
        }}
      />
    </motion.div>
  );
}
