import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Menu, X, Instagram } from 'lucide-react';
import { MessageCircle } from 'lucide-react';

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('Inicio');
  const [cartItemCount] = useState(3); // Ejemplo - incluso sin e-commerce

  // Menu items with their corresponding section IDs
  const menuItems = [
    { name: 'Inicio', href: '#' },
    { name: 'Nosotros', href: '#nosotros' },
    { name: 'Servicios', href: '#servicios' },
    { name: 'Experiencia', href: '#experiencia' },
    { name: 'Galería', href: '#galeria' },
    { name: 'Contacto', href: '#contacto' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      // Save current scroll position
      const scrollY = window.scrollY;
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
      document.body.style.overflow = 'hidden';
    } else {
      // Restore scroll position
      const scrollY = document.body.style.top;
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      document.body.style.overflow = '';
      if (scrollY) {
        window.scrollTo(0, parseInt(scrollY || '0') * -1);
      }
    }
    
    // Cleanup on unmount
    return () => {
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      {/* Main Navigation */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-4 transition-all duration-500 ${
          isScrolled
            ? 'bg-white/80 backdrop-blur-xl shadow-lg'
            : 'bg-transparent'
        }`}
        style={{
          borderBottom: isScrolled ? '1px solid rgba(129, 216, 208, 0.1)' : 'none',
        }}
      >
        <div className="max-w-[1600px] mx-auto flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="flex items-center gap-3 group"
          >
            <motion.div
              className="relative"
              animate={{
                filter: [
                  'drop-shadow(0 0 10px rgba(212, 175, 55, 0.3))',
                  'drop-shadow(0 0 20px rgba(212, 175, 55, 0.5))',
                  'drop-shadow(0 0 10px rgba(212, 175, 55, 0.3))',
                ],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                <circle
                  cx="20"
                  cy="20"
                  r="18"
                  stroke="#D4AF37"
                  strokeWidth="1.5"
                  className="group-hover:stroke-[#B8941F] transition-colors duration-300"
                />
                <text
                  x="20"
                  y="26"
                  textAnchor="middle"
                  fill="#D4AF37"
                  fontSize="16"
                  fontFamily="Playfair Display, serif"
                  fontWeight="700"
                  className="group-hover:fill-[#B8941F] transition-colors duration-300"
                >
                  VJ
                </text>
              </svg>
            </motion.div>
            <span
              className="hidden md:block text-[#D4AF37] group-hover:text-[#B8941F] transition-colors duration-300"
              style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: '20px',
                fontWeight: 700,
                letterSpacing: '0.05em',
              }}
            >
              Vargas Joyería
            </span>
          </motion.a>

          {/* Center Menu - Desktop */}
          <div className="hidden lg:flex items-center gap-10">
            {menuItems.map((item, index) => (
              <motion.a
                key={item.name}
                href={item.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.3, duration: 0.5 }}
                onClick={() => setActiveItem(item.name)}
                className={`relative text-sm tracking-wider transition-colors duration-300 ${
                  activeItem === item.name
                    ? 'text-[#81D8D0]'
                    : isScrolled
                    ? 'text-[#2C2C2C] hover:text-[#81D8D0]'
                    : 'text-[#2C2C2C] hover:text-[#81D8D0]'
                }`}
                style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 400 }}
              >
                {item.name}
                
                {/* Smooth Underline Animation */}
                <motion.span
                  className="absolute left-0 right-0 bottom-[-4px] h-[2px] bg-gradient-to-r from-[#81D8D0] to-[#D4AF37]"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  animate={{ scaleX: activeItem === item.name ? 1 : 0 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  style={{ originX: 0 }}
                />
              </motion.a>
            ))}
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-4 md:gap-6">
            {/* WhatsApp Icon */}
            <motion.a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              whileHover={{ scale: 1.1 }}
              className="hidden md:flex text-[#81D8D0] hover:text-[#D4AF37] transition-colors duration-300"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-5 h-5" strokeWidth={1.5} />
            </motion.a>

            {/* Instagram Icon */}
            <motion.a
              href="https://instagram.com/vargasjoyeria"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              whileHover={{ scale: 1.1 }}
              className="hidden md:flex text-[#81D8D0] hover:text-[#D4AF37] transition-colors duration-300"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" strokeWidth={1.5} />
            </motion.a>

            {/* Shopping Bag with Badge */}
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              whileHover={{
                scale: 1.1,
                rotate: [0, -10, 10, 0],
                transition: { duration: 0.5 },
              }}
              className="relative text-[#D4AF37] hover:text-[#B8941F] transition-colors duration-300"
              aria-label="Carrito"
            >
              <ShoppingBag className="w-5 h-5" strokeWidth={1.5} />
              
              {/* Animated Badge */}
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-gradient-to-br from-[#81D8D0] to-[#6BC2BA] text-white text-[10px] font-bold flex items-center justify-center"
                style={{
                  boxShadow: '0 2px 8px rgba(129, 216, 208, 0.4)',
                }}
              >
                {cartItemCount}
              </motion.span>
            </motion.button>

            {/* Mobile Menu Button */}
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden text-[#D4AF37] hover:text-[#B8941F] transition-colors duration-300"
              aria-label="Abrir menú"
            >
              <Menu className="w-6 h-6" strokeWidth={1.5} />
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100]"
            style={{
              background: 'linear-gradient(135deg, #81D8D0 0%, #6BC2BA 50%, #5BB4AC 100%)',
            }}
          >
            {/* Close Button */}
            <motion.button
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 90 }}
              transition={{ delay: 0.2 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-6 right-6 text-white hover:text-[#D4AF37] transition-colors duration-300"
              aria-label="Cerrar menú"
            >
              <X className="w-8 h-8" strokeWidth={1.5} />
            </motion.button>

            {/* Logo in Mobile Menu */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="absolute top-6 left-6"
            >
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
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
            </motion.div>

            {/* Menu Items */}
            <div className="flex flex-col items-center justify-center h-full gap-8">
              {menuItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 50 }}
                  transition={{ delay: index * 0.1 + 0.2 }}
                  onClick={() => {
                    setActiveItem(item.name);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`text-4xl transition-all duration-300 ${
                    activeItem === item.name
                      ? 'text-[#D4AF37] scale-110'
                      : 'text-white hover:text-[#D4AF37] hover:scale-110'
                  }`}
                  style={{
                    fontFamily: 'Playfair Display, serif',
                    fontWeight: 600,
                    textShadow:
                      activeItem === item.name
                        ? '0 0 30px rgba(212, 175, 55, 0.6)'
                        : '0 0 20px rgba(255, 255, 255, 0.3)',
                  }}
                >
                  {item.name}
                </motion.a>
              ))}

              {/* Social Icons in Mobile Menu */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: 0.7 }}
                className="flex items-center gap-8 mt-12"
              >
                <motion.a
                  href="https://wa.me/1234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-white hover:text-[#D4AF37] transition-colors duration-300"
                  aria-label="WhatsApp"
                >
                  <MessageCircle className="w-8 h-8" strokeWidth={1.5} />
                </motion.a>

                <motion.a
                  href="https://instagram.com/vargasjoyeria"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: -10 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-white hover:text-[#D4AF37] transition-colors duration-300"
                  aria-label="Instagram"
                >
                  <Instagram className="w-8 h-8" strokeWidth={1.5} />
                </motion.a>
              </motion.div>

              {/* Decorative Elements */}
              {Array.from({ length: 12 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-3 h-3 rounded-full"
                  style={{
                    left: `${10 + i * 8}%`,
                    bottom: `${15 + (i % 3) * 10}%`,
                    background: 'radial-gradient(circle, #D4AF37 0%, transparent 70%)',
                    boxShadow: '0 0 20px rgba(212, 175, 55, 0.6)',
                  }}
                  animate={{
                    y: [0, -30, 0],
                    opacity: [0.3, 0.8, 0.3],
                    scale: [0.8, 1.2, 0.8],
                  }}
                  transition={{
                    duration: 3 + i * 0.2,
                    delay: i * 0.1,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}