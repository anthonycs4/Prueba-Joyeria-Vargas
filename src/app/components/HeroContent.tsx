import { motion } from 'motion/react';

export function HeroContent() {
  return (
    <div className="responsive-container relative z-20 flex flex-col items-center justify-center" 
         style={{
           minHeight: 'var(--hero-height)',
           paddingTop: 'calc(80px + var(--spacing-section-vertical))',
           paddingBottom: 'var(--spacing-section-vertical)'
         }}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.8, ease: 'easeOut' }}
        className="text-center space-y-4 md:space-y-6 lg:space-y-8 w-full"
      >
        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex items-center justify-center gap-2 md:gap-3"
        >
          <div className="h-px w-8 md:w-12 bg-gradient-to-r from-transparent to-[#D4AF37]" />
          <span
            className="text-[#D4AF37] tracking-[0.2em] md:tracking-[0.3em] uppercase text-[10px] md:text-xs"
            style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 400 }}
          >
            Colección Exclusiva 2025
          </span>
          <div className="h-px w-8 md:w-12 bg-gradient-to-l from-transparent to-[#D4AF37]" />
        </motion.div>

        {/* Main Headline - Responsive Typography */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2, ease: 'easeOut' }}
          className="text-[#2C2C2C] max-w-4xl mx-auto leading-tight relative px-4"
          style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'var(--text-h1)', // Using fluid typography
            fontWeight: 400,
            letterSpacing: '0.02em',
            textShadow: '0 0 40px rgba(255, 255, 255, 1), 0 0 20px rgba(255, 255, 255, 0.9), 0 0 10px rgba(255, 255, 255, 0.8), 0 2px 4px rgba(129, 216, 208, 0.2)',
            WebkitTextStroke: '0.5px rgba(255, 255, 255, 0.9)',
            paintOrder: 'stroke fill',
          }}
        >
          Elegancia que perdura
          <br className="hidden sm:block" />
          <span className="sm:inline block mt-1 sm:mt-2">
            {' '}en el tiempo
          </span>
        </motion.h1>

        {/* Description - Responsive Text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="text-[#5C5C5C] max-w-2xl mx-auto leading-relaxed px-4"
          style={{
            fontFamily: 'Montserrat, sans-serif',
            fontSize: 'var(--text-body)', // Fluid typography
            fontWeight: 300,
            lineHeight: '1.8',
          }}
        >
          Descubre piezas únicas diseñadas con la más fina artesanía.
          <br className="hidden md:block" />
          <span className="md:inline block mt-1 md:mt-0">
            {' '}Cada joya cuenta una historia de lujo atemporal y elegancia refinada.
          </span>
        </motion.p>

        {/* CTA Buttons - Responsive Layout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 px-4 w-full sm:w-auto"
        >
          <motion.a
            href="#colecciones"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="w-full sm:w-auto px-8 py-4 rounded-full text-white transition-all duration-300 shadow-lg hover:shadow-xl touch-target"
            style={{
              background: 'linear-gradient(135deg, #81D8D0 0%, #6BC2BA 100%)',
              fontFamily: 'Montserrat, sans-serif',
              fontSize: 'clamp(14px, 2vw, 16px)',
              fontWeight: 500,
              minHeight: 'var(--touch-target-min)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            Explorar Colección
          </motion.a>
          
          <motion.a
            href="#contacto"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="w-full sm:w-auto px-8 py-4 rounded-full border-2 border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white transition-all duration-300 touch-target"
            style={{
              fontFamily: 'Montserrat, sans-serif',
              fontSize: 'clamp(14px, 2vw, 16px)',
              fontWeight: 500,
              minHeight: 'var(--touch-target-min)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            Agendar Cita
          </motion.a>
        </motion.div>

        {/* Scroll Indicator - Hidden on mobile */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.5 }}
          className="hidden md:block absolute bottom-8 lg:bottom-12 left-1/2 -translate-x-1/2"
          data-parallax="true"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-2"
          >
            <span
              className="text-[#D4AF37] text-xs tracking-widest"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              DESCUBRE MÁS
            </span>
            <div className="w-px h-12 bg-gradient-to-b from-[#D4AF37] to-transparent" />
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}