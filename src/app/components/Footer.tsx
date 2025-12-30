import { motion } from 'motion/react';
import { useState } from 'react';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, Clock } from 'lucide-react';

export function Footer() {
  const [hoveredSocial, setHoveredSocial] = useState<string | null>(null);

  const socialLinks = [
    { name: 'Facebook', icon: Facebook, url: 'https://facebook.com/vargasjoyeria' },
    { name: 'Instagram', icon: Instagram, url: 'https://instagram.com/vargasjoyeria' },
    { name: 'Twitter', icon: Twitter, url: 'https://twitter.com/vargasjoyeria' },
  ];

  const quickLinks = [
    { title: 'Colecciones', href: '#colecciones' },
    { title: 'Sobre Nosotros', href: '#about' },
    { title: 'Servicios', href: '#services' },
    { title: 'Contacto', href: '#contacto' },
  ];

  return (
    <footer
      className="relative z-10 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #2C5E5A 0%, #1F4440 100%)',
      }}
    >
      {/* Decorative Elements */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.05, 0.1, 0.05],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-0 left-0 w-[400px] md:w-[600px] h-[400px] md:h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, #81D8D0 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.03, 0.08, 0.03],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
        className="absolute bottom-0 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, #D4AF37 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      {/* Gold Divider Line */}
      <div className="relative">
        <div
          className="h-px mx-auto"
          style={{
            background: 'linear-gradient(90deg, transparent 0%, #D4AF37 50%, transparent 100%)',
            maxWidth: '1200px',
          }}
        />
      </div>

      {/* Main Footer Content */}
      <div className="responsive-container responsive-section relative">
        {/* Mobile: Stack all sections vertically */}
        {/* Tablet: 2-3 column layout */}
        {/* Desktop: Full multi-column */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 lg:gap-16 mb-12">
          {/* Brand Section */}
          <div className="text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="inline-flex flex-col items-center md:items-start"
            >
              {/* Logo */}
              <svg width="60" height="60" viewBox="0 0 40 40" fill="none" className="mb-4">
                <circle cx="20" cy="20" r="18" stroke="#D4AF37" strokeWidth="1.5" />
                <text
                  x="20"
                  y="26"
                  textAnchor="middle"
                  fill="#D4AF37"
                  fontSize="16"
                  fontFamily="Playfair Display, serif"
                  fontWeight="700"
                >
                  VJ
                </text>
              </svg>

              <h3
                className="text-white mb-4"
                style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: 'clamp(20px, 3vw, 24px)',
                  fontWeight: 600,
                }}
              >
                Vargas Joyería
              </h3>

              <p
                className="text-[#B8E6E1] max-w-xs"
                style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: 'clamp(13px, 1.5vw, 14px)',
                  lineHeight: '1.8',
                }}
              >
                Elegancia atemporal en cada pieza. Más de 35 años creando momentos inolvidables.
              </p>
            </motion.div>
          </div>

          {/* Quick Links */}
          <div className="text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h4
                className="text-white mb-6"
                style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: 'clamp(16px, 2vw, 18px)',
                  fontWeight: 600,
                  letterSpacing: '0.05em',
                }}
              >
                Enlaces Rápidos
              </h4>

              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={link.title}>
                    <motion.a
                      href={link.href}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      whileHover={{ x: 5, color: '#D4AF37' }}
                      className="text-[#B8E6E1] hover:text-[#D4AF37] transition-colors touch-target inline-block"
                      style={{
                        fontFamily: 'Montserrat, sans-serif',
                        fontSize: 'clamp(13px, 1.5vw, 14px)',
                      }}
                    >
                      {link.title}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Contact Info */}
          <div className="text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h4
                className="text-white mb-6"
                style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: 'clamp(16px, 2vw, 18px)',
                  fontWeight: 600,
                  letterSpacing: '0.05em',
                }}
              >
                Contacto
              </h4>

              <ul className="space-y-4">
                <li className="flex items-start justify-center md:justify-start gap-3 text-[#B8E6E1]">
                  <Phone size={18} className="mt-1 flex-shrink-0" style={{ color: '#D4AF37' }} />
                  <span
                    style={{
                      fontFamily: 'Montserrat, sans-serif',
                      fontSize: 'clamp(13px, 1.5vw, 14px)',
                    }}
                  >
                    +52 55 1234 5678
                  </span>
                </li>

                <li className="flex items-start justify-center md:justify-start gap-3 text-[#B8E6E1]">
                  <Mail size={18} className="mt-1 flex-shrink-0" style={{ color: '#D4AF37' }} />
                  <span
                    style={{
                      fontFamily: 'Montserrat, sans-serif',
                      fontSize: 'clamp(13px, 1.5vw, 14px)',
                    }}
                  >
                    contacto@vargasjoyeria.com
                  </span>
                </li>

                <li className="flex items-start justify-center md:justify-start gap-3 text-[#B8E6E1]">
                  <MapPin size={18} className="mt-1 flex-shrink-0" style={{ color: '#D4AF37' }} />
                  <span
                    style={{
                      fontFamily: 'Montserrat, sans-serif',
                      fontSize: 'clamp(13px, 1.5vw, 14px)',
                    }}
                  >
                    Av. Presidente Masaryk 123
                    <br />
                    Polanco, CDMX
                  </span>
                </li>

                <li className="flex items-start justify-center md:justify-start gap-3 text-[#B8E6E1]">
                  <Clock size={18} className="mt-1 flex-shrink-0" style={{ color: '#D4AF37' }} />
                  <span
                    style={{
                      fontFamily: 'Montserrat, sans-serif',
                      fontSize: 'clamp(13px, 1.5vw, 14px)',
                    }}
                  >
                    Lun - Sáb: 10:00 - 20:00
                    <br />
                    Dom: 11:00 - 18:00
                  </span>
                </li>
              </ul>
            </motion.div>
          </div>

          {/* Newsletter & Social - Mobile centered */}
          <div className="text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h4
                className="text-white mb-6"
                style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: 'clamp(16px, 2vw, 18px)',
                  fontWeight: 600,
                  letterSpacing: '0.05em',
                }}
              >
                Síguenos
              </h4>

              <p
                className="text-[#B8E6E1] mb-6"
                style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: 'clamp(13px, 1.5vw, 14px)',
                  lineHeight: '1.8',
                }}
              >
                Mantente al día con nuestras últimas colecciones y eventos exclusivos.
              </p>

              {/* Social Icons - Horizontal row on mobile */}
              <div className="flex items-center justify-center md:justify-start gap-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    whileHover={{ scale: 1.2, rotate: 5, y: -3 }}
                    whileTap={{ scale: 0.9 }}
                    onMouseEnter={() => setHoveredSocial(social.name)}
                    onMouseLeave={() => setHoveredSocial(null)}
                    className="relative w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center transition-all touch-target"
                    style={{
                      background:
                        hoveredSocial === social.name
                          ? 'linear-gradient(135deg, #D4AF37 0%, #B8941F 100%)'
                          : 'rgba(129, 216, 208, 0.1)',
                      border: '2px solid',
                      borderColor: hoveredSocial === social.name ? '#D4AF37' : 'rgba(129, 216, 208, 0.3)',
                    }}
                    aria-label={social.name}
                  >
                    <social.icon
                      size={20}
                      style={{
                        color: hoveredSocial === social.name ? '#FFFFFF' : '#81D8D0',
                        strokeWidth: 1.5,
                      }}
                    />

                    {/* Hover Glow */}
                    {hoveredSocial === social.name && (
                      <motion.div
                        className="absolute inset-0 rounded-full"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.5 }}
                        exit={{ opacity: 0 }}
                        style={{
                          background: 'radial-gradient(circle, rgba(212, 175, 55, 0.4), transparent)',
                          filter: 'blur(8px)',
                        }}
                      />
                    )}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Bar - Responsive */}
        <div
          className="pt-8 border-t flex flex-col md:flex-row items-center justify-center md:justify-between gap-4 md:gap-0"
          style={{
            borderColor: 'rgba(129, 216, 208, 0.2)',
          }}
        >
          <p
            className="text-[#B8E6E1] text-center md:text-left"
            style={{
              fontFamily: 'Montserrat, sans-serif',
              fontSize: 'clamp(12px, 1.5vw, 13px)',
            }}
          >
            © 2025 Vargas Joyería. Todos los derechos reservados.
          </p>

          <div className="flex items-center gap-6">
            <a
              href="#privacidad"
              className="text-[#B8E6E1] hover:text-[#D4AF37] transition-colors"
              style={{
                fontFamily: 'Montserrat, sans-serif',
                fontSize: 'clamp(12px, 1.5vw, 13px)',
              }}
            >
              Privacidad
            </a>
            <a
              href="#terminos"
              className="text-[#B8E6E1] hover:text-[#D4AF37] transition-colors"
              style={{
                fontFamily: 'Montserrat, sans-serif',
                fontSize: 'clamp(12px, 1.5vw, 13px)',
              }}
            >
              Términos
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}