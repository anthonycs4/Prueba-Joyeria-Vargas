import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Gem, Shield, Sparkles, Award } from 'lucide-react';
import { ServiceCard } from './ServiceCard';

export function Services() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const services = [
    {
      icon: Gem,
      title: 'Joyas Exclusivas',
      description:
        'Diseños únicos creados por maestros artesanos. Cada pieza es una obra de arte personalizada que refleja tu historia y estilo personal.',
    },
    {
      icon: Shield,
      title: 'Certificación Premium',
      description:
        'Todas nuestras piezas incluyen certificados de autenticidad con garantía de por vida. Materiales certificados internacionalmente.',
    },
    {
      icon: Sparkles,
      title: 'Personalización',
      description:
        'Servicio de diseño a medida donde transformamos tus ideas en realidad. Consultoría especializada para crear la joya perfecta.',
    },
    {
      icon: Award,
      title: 'Excelencia Garantizada',
      description:
        'Más de 35 años de experiencia respaldados por premios internacionales. Compromiso inquebrantable con la calidad superior.',
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="servicios"
      className="responsive-section relative z-10 py-16 md:py-24 px-4 md:px-8"
      style={{
        background: 'linear-gradient(to bottom, #FFFFFF 0%, #F8FFFE 20%, #FAFFFE 80%, #FFFFFF 100%)',
      }}
    >
      {/* Subtle Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%2381D8D0' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Radial Gradient Accent - Smaller on mobile */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] md:w-[900px] lg:w-[1200px] h-[400px] md:h-[600px] lg:h-[800px] opacity-20 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(129, 216, 208, 0.15) 0%, transparent 60%)',
          filter: 'blur(60px)',
        }}
      />

      <div className="responsive-container relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16 lg:mb-20"
        >
          {/* Badge */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-block px-6 md:px-8 py-2 md:py-3 rounded-full mb-6 md:mb-8"
            style={{
              background: 'rgba(129, 216, 208, 0.08)',
              border: '1px solid rgba(129, 216, 208, 0.25)',
            }}
          >
            <span
              className="text-[#81D8D0] tracking-wider uppercase"
              style={{
                fontFamily: 'Montserrat, sans-serif',
                fontSize: 'clamp(11px, 1.5vw, 13px)',
                fontWeight: 500,
                letterSpacing: '0.15em',
              }}
            >
              Nuestros Servicios
            </span>
          </motion.div>

          {/* Title - Fluid Typography */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-heading-2 text-[#2C2C2C] mb-4 md:mb-6 px-4"
            style={{
              fontFamily: 'Playfair Display, serif',
              fontWeight: 600,
              lineHeight: '1.3',
            }}
          >
            Experiencia Inigualable en
            <br className="hidden sm:block" />
            <span className="sm:inline block mt-1 sm:mt-0"> Joyería de Lujo</span>
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-body-fluid text-[#666666] max-w-3xl mx-auto px-4"
            style={{
              fontFamily: 'Montserrat, sans-serif',
              fontWeight: 300,
              lineHeight: '1.8',
            }}
          >
            Nos especializamos en crear momentos inolvidables a través de joyas excepcionales
            <span className="hidden md:inline">
              {' '}que cuentan historias únicas de amor, elegancia y distinción
            </span>
            .
          </motion.p>
        </motion.div>

        {/* Services Grid - Responsive */}
        <div className="responsive-grid-4" data-complex-animation="true">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{
                duration: 0.6,
                delay: 0.6 + index * 0.15,
                ease: 'easeOut',
              }}
            >
              <ServiceCard {...service} index={index} />
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="text-center mt-12 md:mt-16 lg:mt-20 px-4"
        >
          <motion.a
            href="#contacto"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center justify-center px-8 md:px-10 py-3 md:py-4 rounded-full text-white transition-all duration-300 shadow-lg hover:shadow-xl touch-target w-full sm:w-auto"
            style={{
              background: 'linear-gradient(135deg, #D4AF37 0%, #B8941F 100%)',
              fontFamily: 'Montserrat, sans-serif',
              fontSize: 'clamp(14px, 2vw, 16px)',
              fontWeight: 500,
              minHeight: 'var(--touch-target-min)',
            }}
          >
            Consulta Personalizada Gratuita
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}