import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';

export function OrnamentalDivider() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="flex items-center justify-center py-12">
      <motion.div
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
        className="flex items-center gap-4"
      >
        {/* Left Line */}
        <div
          className="h-[1px] w-24"
          style={{
            background: 'linear-gradient(to right, transparent, #D4AF37)',
          }}
        />

        {/* Center Diamond */}
        <motion.div
          initial={{ rotate: 0, scale: 0 }}
          animate={isInView ? { rotate: 45, scale: 1 } : { rotate: 0, scale: 0 }}
          transition={{ duration: 0.6, delay: 0.3, type: 'spring' }}
          className="relative"
        >
          <div
            className="w-3 h-3"
            style={{
              background: 'linear-gradient(135deg, #D4AF37 0%, #B8941F 100%)',
              boxShadow: '0 0 15px rgba(212, 175, 55, 0.5)',
            }}
          />
        </motion.div>

        {/* Right Line */}
        <div
          className="h-[1px] w-24"
          style={{
            background: 'linear-gradient(to left, transparent, #D4AF37)',
          }}
        />
      </motion.div>
    </div>
  );
}
