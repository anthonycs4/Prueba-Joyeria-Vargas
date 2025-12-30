import { motion, useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { Mail, Phone, MapPin, MessageCircle, Instagram, Clock } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function ContactSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const contactMethods = [
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      description: 'Chatea con nosotros al instante',
      value: '+52 55 1234 5678',
      action: () => window.open('https://wa.me/5212345678', '_blank'),
      color: '#25D366',
      gradient: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
    },
    {
      icon: Phone,
      title: 'Teléfono',
      description: 'Llámanos directamente',
      value: '+52 55 1234 5678',
      action: () => window.location.href = 'tel:+5212345678',
      color: '#81D8D0',
      gradient: 'linear-gradient(135deg, #81D8D0 0%, #66C2BA 100%)',
    },
    {
      icon: Mail,
      title: 'Email',
      description: 'Escríbenos un correo',
      value: 'hola@vargasjoyeria.mx',
      action: () => window.location.href = 'mailto:hola@vargasjoyeria.mx?subject=Consulta%20sobre%20joyas',
      color: '#D4AF37',
      gradient: 'linear-gradient(135deg, #D4AF37 0%, #B8941F 100%)',
    },
    {
      icon: Instagram,
      title: 'Instagram',
      description: 'Síguenos y descubre más',
      value: '@vargasjoyeria',
      action: () => window.open('https://instagram.com/vargasjoyeria', '_blank'),
      color: '#E4405F',
      gradient: 'linear-gradient(135deg, #E4405F 0%, #C13584 100%)',
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="contacto"
      className="relative z-10 py-16 md:py-24 px-4 md:px-8 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #F0F9F9 0%, #FFFFFF 100%)',
      }}
    >
      {/* Decorative Background Elements */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.1, 0.15, 0.1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-20 left-10 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, #81D8D0 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.08, 0.12, 0.08],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
        className="absolute bottom-20 right-10 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, #D4AF37 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="relative max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-block px-6 py-2 rounded-full mb-6"
            style={{
              background: 'rgba(129, 216, 208, 0.1)',
              border: '1px solid rgba(129, 216, 208, 0.3)',
            }}
          >
            <span
              className="tracking-widest uppercase"
              style={{
                fontFamily: 'Montserrat, sans-serif',
                fontWeight: 500,
                fontSize: '13px',
                color: '#81D8D0',
              }}
            >
              Contacto
            </span>
          </motion.div>

          <h2
            className="mb-6"
            style={{
              fontFamily: 'Playfair Display, serif',
              fontWeight: 700,
              fontSize: '48px',
              color: '#2C2C2C',
              textShadow: '0 2px 4px rgba(0, 0, 0, 0.05)',
            }}
          >
            Estamos Aquí para Ti
          </h2>

          <p
            className="max-w-3xl mx-auto leading-relaxed"
            style={{
              fontFamily: 'Montserrat, sans-serif',
              fontWeight: 400,
              fontSize: '17px',
              color: '#666666',
              lineHeight: '1.8',
            }}
          >
            Elige tu método preferido y conecta con nosotros al instante
          </p>
        </motion.div>

        {/* Split Layout */}
        <div className="grid lg:grid-cols-2 gap-12 items-stretch">
          {/* Left: Contact Methods Cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {contactMethods.map((method, index) => (
              <ContactCard key={index} method={method} index={index} isInView={isInView} />
            ))}
          </motion.div>

          {/* Right: Store Image with Info Overlay */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative rounded-3xl overflow-hidden"
            style={{
              minHeight: '600px',
              boxShadow: '0 30px 80px rgba(0, 0, 0, 0.15)',
            }}
          >
            {/* Store Image */}
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1765009432921-af54a0c5e387?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBqZXdlbHJ5JTIwc3RvcmUlMjBleHRlcmlvcnxlbnwxfHx8fDE3NjcwMzk2Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Our Store"
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Gradient Overlay */}
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(to top, rgba(44, 44, 44, 0.95) 0%, rgba(44, 44, 44, 0.7) 40%, transparent 100%)',
              }}
            />

            {/* Info Cards */}
            <div className="absolute bottom-0 left-0 right-0 p-8 space-y-4">
              {/* Location */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="p-5 rounded-2xl"
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: 'linear-gradient(135deg, #81D8D0 0%, #66C2BA 100%)',
                    }}
                  >
                    <MapPin className="w-6 h-6 text-white" strokeWidth={2} />
                  </div>
                  <div>
                    <h4
                      className="mb-1"
                      style={{
                        fontFamily: 'Montserrat, sans-serif',
                        fontWeight: 600,
                        fontSize: '16px',
                        color: '#FFFFFF',
                      }}
                    >
                      Visítanos
                    </h4>
                    <p
                      style={{
                        fontFamily: 'Montserrat, sans-serif',
                        fontWeight: 400,
                        fontSize: '14px',
                        color: 'rgba(255, 255, 255, 0.8)',
                        lineHeight: '1.6',
                      }}
                    >
                      Av. Paseo de la Reforma 250<br />
                      Col. Juárez, CDMX, México
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Store Hours */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="p-5 rounded-2xl"
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: 'rgba(212, 175, 55, 0.3)',
                      border: '1px solid rgba(212, 175, 55, 0.4)',
                    }}
                  >
                    <Clock className="w-6 h-6 text-[#D4AF37]" strokeWidth={2} />
                  </div>
                  <div className="flex-1">
                    <h4
                      className="mb-3"
                      style={{
                        fontFamily: 'Montserrat, sans-serif',
                        fontWeight: 600,
                        fontSize: '16px',
                        color: '#FFFFFF',
                      }}
                    >
                      Horarios
                    </h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span
                          style={{
                            fontFamily: 'Montserrat, sans-serif',
                            fontWeight: 400,
                            fontSize: '13px',
                            color: 'rgba(255, 255, 255, 0.7)',
                          }}
                        >
                          Lun - Vie
                        </span>
                        <span
                          style={{
                            fontFamily: 'Montserrat, sans-serif',
                            fontWeight: 500,
                            fontSize: '13px',
                            color: 'rgba(255, 255, 255, 0.9)',
                          }}
                        >
                          10:00 - 20:00
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span
                          style={{
                            fontFamily: 'Montserrat, sans-serif',
                            fontWeight: 400,
                            fontSize: '13px',
                            color: 'rgba(255, 255, 255, 0.7)',
                          }}
                        >
                          Sábado
                        </span>
                        <span
                          style={{
                            fontFamily: 'Montserrat, sans-serif',
                            fontWeight: 500,
                            fontSize: '13px',
                            color: 'rgba(255, 255, 255, 0.9)',
                          }}
                        >
                          11:00 - 19:00
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span
                          style={{
                            fontFamily: 'Montserrat, sans-serif',
                            fontWeight: 400,
                            fontSize: '13px',
                            color: 'rgba(255, 255, 255, 0.7)',
                          }}
                        >
                          Domingo
                        </span>
                        <span
                          style={{
                            fontFamily: 'Montserrat, sans-serif',
                            fontWeight: 500,
                            fontSize: '13px',
                            color: 'rgba(255, 255, 255, 0.9)',
                          }}
                        >
                          12:00 - 18:00
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Gold Border */}
            <div
              className="absolute inset-0 rounded-3xl pointer-events-none"
              style={{
                border: '2px solid rgba(212, 175, 55, 0.3)',
              }}
            />
          </motion.div>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <FloatingButton
        icon={<MessageCircle className="w-6 h-6" strokeWidth={2} />}
        label="WhatsApp"
        color="#25D366"
        position="bottom-right"
        onClick={() => window.open('https://wa.me/5212345678', '_blank')}
      />

      {/* Floating Instagram Button */}
      <FloatingButton
        icon={<Instagram className="w-6 h-6" strokeWidth={2} />}
        label="Instagram"
        color="#E4405F"
        position="bottom-right-2"
        onClick={() => window.open('https://instagram.com/vargasjoyeria', '_blank')}
      />
    </section>
  );
}

// Contact Card Component
interface ContactMethod {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  title: string;
  description: string;
  value: string;
  action: () => void;
  color: string;
  gradient: string;
}

interface ContactCardProps {
  method: ContactMethod;
  index: number;
  isInView: boolean;
}

function ContactCard({ method, index, isInView }: ContactCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const Icon = method.icon;

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={isInView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.9, y: 20 }}
      transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={method.action}
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.95 }}
      className="relative p-6 rounded-2xl text-left overflow-hidden cursor-pointer"
      style={{
        background: 'rgba(255, 255, 255, 0.6)',
        backdropFilter: 'blur(20px)',
        border: isHovered ? `2px solid ${method.color}` : '2px solid rgba(129, 216, 208, 0.2)',
        boxShadow: isHovered ? `0 20px 50px ${method.color}40` : '0 10px 30px rgba(0, 0, 0, 0.05)',
        transition: 'all 0.3s ease',
      }}
    >
      {/* Icon Container */}
      <motion.div
        animate={{
          scale: isHovered ? 1.1 : 1,
          rotate: isHovered ? 5 : 0,
        }}
        transition={{ duration: 0.3 }}
        className="w-14 h-14 rounded-xl flex items-center justify-center mb-4"
        style={{
          background: isHovered ? method.gradient : 'rgba(129, 216, 208, 0.1)',
        }}
      >
        <Icon
          className="transition-colors duration-300"
          style={{
            color: isHovered ? '#FFFFFF' : method.color,
            width: '28px',
            height: '28px',
          }}
          strokeWidth={2}
        />
      </motion.div>

      {/* Title */}
      <h3
        className="mb-2"
        style={{
          fontFamily: 'Montserrat, sans-serif',
          fontWeight: 600,
          fontSize: '18px',
          color: '#2C2C2C',
        }}
      >
        {method.title}
      </h3>

      {/* Description */}
      <p
        className="mb-3"
        style={{
          fontFamily: 'Montserrat, sans-serif',
          fontWeight: 400,
          fontSize: '14px',
          color: '#666666',
          lineHeight: '1.5',
        }}
      >
        {method.description}
      </p>

      {/* Value */}
      <p
        style={{
          fontFamily: 'Montserrat, sans-serif',
          fontWeight: 600,
          fontSize: '14px',
          color: method.color,
        }}
      >
        {method.value}
      </p>

      {/* Gold Accent Line */}
      <motion.div
        animate={{
          scaleX: isHovered ? 1 : 0,
        }}
        transition={{ duration: 0.3 }}
        className="absolute bottom-0 left-0 right-0 h-1 origin-left"
        style={{
          background: `linear-gradient(90deg, ${method.color} 0%, #D4AF37 100%)`,
        }}
      />

      {/* Corner Ornament */}
      <motion.div
        animate={{
          opacity: isHovered ? 1 : 0,
          scale: isHovered ? 1 : 0.5,
        }}
        transition={{ duration: 0.3 }}
        className="absolute top-3 right-3 w-8 h-8"
        style={{
          borderTop: `2px solid ${method.color}`,
          borderRight: `2px solid ${method.color}`,
        }}
      />
    </motion.button>
  );
}

// Floating Button Component
interface FloatingButtonProps {
  icon: React.ReactNode;
  label: string;
  color: string;
  position: 'bottom-right' | 'bottom-right-2';
  onClick: () => void;
}

function FloatingButton({ icon, label, color, position, onClick }: FloatingButtonProps) {
  const [isHovered, setIsHovered] = useState(false);

  const positionStyles = {
    'bottom-right': { bottom: '32px', right: '32px' },
    'bottom-right-2': { bottom: '104px', right: '32px' },
  };

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 1 }}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed z-50 w-16 h-16 rounded-full flex items-center justify-center shadow-2xl"
      style={{
        ...positionStyles[position],
        background: color,
      }}
    >
      {/* Pulse Animation */}
      <motion.div
        animate={{
          scale: [1, 1.4, 1],
          opacity: [0.7, 0, 0.7],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute inset-0 rounded-full"
        style={{
          border: `3px solid ${color}`,
        }}
      />
      <motion.div
        animate={{
          scale: [1, 1.6, 1],
          opacity: [0.5, 0, 0.5],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.5,
        }}
        className="absolute inset-0 rounded-full"
        style={{
          border: `3px solid ${color}`,
        }}
      />

      {/* Icon */}
      <div className="relative z-10 text-white">
        {icon}
      </div>

      {/* Tooltip */}
      <motion.div
        animate={{
          opacity: isHovered ? 1 : 0,
          x: isHovered ? 0 : 10,
        }}
        transition={{ duration: 0.3 }}
        className="absolute right-full mr-3 px-4 py-2 rounded-xl whitespace-nowrap pointer-events-none"
        style={{
          background: 'rgba(44, 44, 44, 0.95)',
          backdropFilter: 'blur(10px)',
        }}
      >
        <span
          style={{
            fontFamily: 'Montserrat, sans-serif',
            fontWeight: 500,
            fontSize: '14px',
            color: '#FFFFFF',
          }}
        >
          {label}
        </span>
      </motion.div>
    </motion.button>
  );
}