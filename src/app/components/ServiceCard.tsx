import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';
import { useState } from 'react';

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  index: number;
}

export function ServiceCard({ icon: Icon, title, description, index }: ServiceCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
        ease: [0.25, 0.4, 0.25, 1],
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={() => setIsHovered(true)}
      onTouchEnd={() => setIsHovered(false)}
      className="relative group h-full"
      style={{
        perspective: '1000px',
      }}
    >
      <motion.div
        animate={{
          rotateX: isHovered ? -5 : 0,
          rotateY: isHovered ? 5 : 0,
          y: isHovered ? -12 : 0,
          scale: isHovered ? 1.02 : 1,
        }}
        transition={{
          duration: 0.4,
          ease: [0.34, 1.56, 0.64, 1],
        }}
        className="relative p-6 md:p-8 rounded-2xl h-full flex flex-col"
        style={{
          background: 'rgba(255, 255, 255, 0.7)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.8)',
          boxShadow: isHovered
            ? '0 25px 60px -15px rgba(129, 216, 208, 0.3), 0 0 40px -10px rgba(212, 175, 55, 0.2)'
            : '0 10px 30px -10px rgba(0, 0, 0, 0.08)',
          transformStyle: 'preserve-3d',
        }}
        data-3d-transform="true"
      >
        {/* Gold Accent Line Top */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: isHovered ? 1 : 0 }}
          transition={{ duration: 0.4 }}
          className="absolute top-0 left-1/2 -translate-x-1/2 h-[2px] w-16 md:w-24 rounded-full"
          style={{
            background: 'linear-gradient(90deg, transparent 0%, #D4AF37 50%, transparent 100%)',
          }}
        />

        {/* Icon Container with Gold Border - Smaller on mobile */}
        <motion.div
          animate={{
            scale: isHovered ? 1.1 : 1,
            rotate: isHovered ? 5 : 0,
          }}
          transition={{ duration: 0.3 }}
          className="relative inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-xl md:rounded-2xl mb-4 md:mb-6"
          style={{
            background: 'linear-gradient(135deg, rgba(129, 216, 208, 0.15) 0%, rgba(129, 216, 208, 0.05) 100%)',
            border: '2px solid #D4AF37',
            boxShadow: isHovered
              ? '0 8px 24px -6px rgba(129, 216, 208, 0.4), 0 0 20px -5px rgba(212, 175, 55, 0.3)'
              : '0 4px 12px -4px rgba(129, 216, 208, 0.2)',
          }}
        >
          <Icon
            size={28}
            className="md:w-8 md:h-8"
            style={{
              color: '#81D8D0',
              strokeWidth: 1.5,
            }}
          />

          {/* Glow Effect */}
          <motion.div
            animate={{
              opacity: isHovered ? 0.6 : 0,
              scale: isHovered ? 1.5 : 1,
            }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 rounded-xl md:rounded-2xl"
            style={{
              background: 'radial-gradient(circle, rgba(129, 216, 208, 0.4) 0%, transparent 70%)',
              filter: 'blur(12px)',
            }}
          />
        </motion.div>

        {/* Title - Responsive */}
        <h3
          className="mb-2 md:mb-3 text-heading-4"
          style={{
            fontFamily: 'Playfair Display, serif',
            fontWeight: 600,
            color: '#2C2C2C',
            letterSpacing: '-0.01em',
          }}
        >
          {title}
        </h3>

        {/* Gold Separator */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: index * 0.15 + 0.3 }}
          className="h-[1px] w-12 md:w-16 mb-3 md:mb-4"
          style={{
            background: 'linear-gradient(90deg, #D4AF37 0%, rgba(212, 175, 55, 0.2) 100%)',
            transformOrigin: 'left',
          }}
        />

        {/* Description - Responsive text */}
        <p
          className="leading-relaxed text-small-fluid flex-1"
          style={{
            fontFamily: 'Montserrat, sans-serif',
            fontWeight: 400,
            color: '#666666',
            lineHeight: '1.7',
          }}
        >
          {description}
        </p>

        {/* Bottom Shimmer Effect - Only on desktop */}
        <motion.div
          animate={{
            opacity: isHovered ? 0.15 : 0,
            x: isHovered ? '100%' : '-100%',
          }}
          transition={{
            opacity: { duration: 0.3 },
            x: { duration: 1.2, ease: 'easeInOut' },
          }}
          className="hidden md:block absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
          style={{
            background: 'linear-gradient(90deg, transparent 0%, rgba(212, 175, 55, 0.3) 50%, transparent 100%)',
            filter: 'blur(8px)',
          }}
        />

        {/* Corner Accent */}
        <motion.div
          animate={{
            opacity: isHovered ? 1 : 0,
            scale: isHovered ? 1 : 0.8,
          }}
          transition={{ duration: 0.3 }}
          className="absolute top-3 md:top-4 right-3 md:right-4 w-1.5 h-1.5 md:w-2 md:h-2 rounded-full"
          style={{
            background: '#D4AF37',
            boxShadow: '0 0 12px rgba(212, 175, 55, 0.6)',
          }}
        />
      </motion.div>

      {/* 3D Shadow Layer - Disabled on mobile */}
      <div
        className="hidden md:block absolute inset-0 rounded-2xl -z-10 transition-all duration-400"
        style={{
          background: 'linear-gradient(135deg, rgba(129, 216, 208, 0.1) 0%, rgba(212, 175, 55, 0.05) 100%)',
          transform: isHovered ? 'translateZ(-20px) scale(0.95)' : 'translateZ(-10px) scale(0.98)',
          opacity: isHovered ? 0.5 : 0.3,
          filter: 'blur(10px)',
        }}
      />
    </motion.div>
  );
}