import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef, useState, useEffect } from 'react';
import { Award, Paintbrush, Eye, Quote } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function TrustExperience() {
  const sectionRef = useRef(null);
  const parallaxRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const { scrollYProgress } = useScroll({
    target: parallaxRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.4, 1, 1, 0.4]);

  const storeImages = [
    {
      url: 'https://images.unsplash.com/photo-1758631279366-8e8aeaf94082?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBqZXdlbHJ5JTIwc3RvcmUlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjcwMzQ5MzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Nuestra Boutique Principal',
    },
    {
      url: 'https://images.unsplash.com/photo-1758995116121-60090f17ae20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwamV3ZWxyeSUyMGJvdXRpcXVlfGVufDF8fHx8MTc2NzAzNDkzMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Salón de Exhibición',
    },
    {
      url: 'https://images.unsplash.com/photo-1765031069580-1ee9543c288f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVtaXVtJTIwamV3ZWxyeSUyMGRpc3BsYXl8ZW58MXx8fHwxNzY3MDM0OTMxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Vitrinas Premium',
    },
  ];

  const features = [
    {
      icon: Award,
      title: 'Calidad Suprema',
      description: 'Materiales certificados y procesos rigurosos de control',
    },
    {
      icon: Paintbrush,
      title: 'Personalización Única',
      description: 'Diseños exclusivos adaptados a tu estilo personal',
    },
    {
      icon: Eye,
      title: 'Atención al Detalle',
      description: 'Cada pieza es inspeccionada por maestros artesanos',
    },
  ];

  const testimonials = [
    {
      text: 'La atención personalizada y la calidad excepcional de las piezas superaron todas mis expectativas. Mi anillo de compromiso es una verdadera obra de arte.',
      author: 'María González',
      role: 'Cliente desde 2020',
    },
    {
      text: 'Confié en Vargas Joyería para crear las alianzas de mi boda y el resultado fue impecable. Profesionalismo y elegancia en cada detalle.',
      author: 'Carlos Mendoza',
      role: 'Cliente desde 2019',
    },
    {
      text: 'Heredé un collar antiguo y lo llevé a restaurar. El equipo de Vargas Joyería devolvió la vida a esta joya familiar con un cuidado excepcional.',
      author: 'Laura Ramírez',
      role: 'Cliente desde 2018',
    },
    {
      text: 'Compré un regalo especial para mi esposa en su aniversario. La asesoría fue extraordinaria y la pieza elegida superó mis sueños más ambiciosos.',
      author: 'Roberto Silva',
      role: 'Cliente desde 2021',
    },
    {
      text: 'La experiencia de diseñar mi propio anillo fue mágica. Cada consulta fue escuchada y el resultado final es una joya que cuenta mi historia perfectamente.',
      author: 'Ana Martínez',
      role: 'Cliente desde 2022',
    },
    {
      text: 'Después de visitar varias joyerías, encontré en Vargas lo que buscaba: autenticidad, calidad y un servicio que realmente se preocupa por cada detalle.',
      author: 'Diego Fernández',
      role: 'Cliente desde 2017',
    },
    {
      text: 'La paciencia y dedicación del equipo para encontrar la piedra perfecta para mi anillo fue extraordinaria. Cada sesión fue una experiencia educativa y emocionante.',
      author: 'Sofía Morales',
      role: 'Cliente desde 2023',
    },
    {
      text: 'Renovar mis joyas antiguas fue como darles una segunda vida. El respeto por el valor sentimental de cada pieza fue evidente en todo momento.',
      author: 'Patricia Jiménez',
      role: 'Cliente desde 2016',
    },
  ];

  const materials = [
    {
      name: 'Oro 18K',
      image: 'https://images.unsplash.com/photo-1742240439165-60790db1ee93?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwZGlhbW9uZCUyMHJpbmclMjBsdXh1cnl8ZW58MXx8fHwxNzY2OTUwMTMwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Oro puro de máxima calidad',
    },
    {
      name: 'Platino Premium',
      image: 'https://images.unsplash.com/photo-1682364853107-9b87abbc0269?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwbGF0aW51bSUyMG5lY2tsYWNlJTIwZWxlZ2FudHxlbnwxfHx8fDE3NjcwMzQ5MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Metal noble y duradero',
    },
    {
      name: 'Gemas Certificadas',
      image: 'https://images.unsplash.com/photo-1766560360153-3d7801040953?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBnZW1zdG9uZSUyMGpld2Vscnl8ZW58MXx8fHwxNzY3MDM0OTMyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Piedras preciosas auténticas',
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="experiencia"
      className="responsive-section relative z-10 overflow-hidden py-16 md:py-24 lg:py-32 px-4 md:px-8"
      style={{
        background: 'linear-gradient(180deg, #FFFFFF 0%, #F8FFFE 50%, #FFFFFF 100%)',
      }}
    >
      {/* Parallax Background */}
      <motion.div
        ref={parallaxRef}
        style={{ y, opacity, position: 'relative' }}
        className="absolute inset-0 pointer-events-none"
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, rgba(129, 216, 208, 0.08) 0%, transparent 50%),
                             radial-gradient(circle at 80% 80%, rgba(212, 175, 55, 0.06) 0%, transparent 50%)`,
          }}
        />
      </motion.div>

      <div className="relative max-w-[1600px] mx-auto">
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
              Confianza & Experiencia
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
            Un Espacio Donde los Sueños se Hacen Realidad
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
            Visita nuestras boutiques exclusivas y descubre una experiencia de lujo incomparable
          </p>
        </motion.div>

        {/* Horizontal Scroll Gallery */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-24 flex justify-center"
        >
          <div className="flex gap-8">
            {storeImages.map((image, index) => (
              <StoreImageCard key={index} image={image} index={index} />
            ))}
          </div>
        </motion.div>

        {/* Feature Highlights */}
        <div className="grid md:grid-cols-3 gap-8 mb-24">
          {features.map((feature, index) => (
            <FeatureHighlight key={feature.title} feature={feature} index={index} />
          ))}
        </div>

        {/* Testimonials Carousel */}
        <TestimonialsCarousel testimonials={testimonials} />

        {/* Premium Materials Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <h3
            className="text-center mb-12"
            style={{
              fontFamily: 'Playfair Display, serif',
              fontWeight: 700,
              fontSize: '36px',
              color: '#2C2C2C',
            }}
          >
            Materiales de la Más Alta Calidad
          </h3>

          <div className="grid md:grid-cols-3 gap-8">
            {materials.map((material, index) => (
              <MaterialCard key={material.name} material={material} index={index} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Store Image Card Component
interface StoreImageCardProps {
  image: { url: string; title: string };
  index: number;
}

function StoreImageCard({ image, index }: StoreImageCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative group"
      style={{ width: '400px', flexShrink: 0 }}
    >
      {/* Gold Frame */}
      <div
        className="relative p-4 rounded-2xl"
        style={{
          background: 'linear-gradient(135deg, #D4AF37 0%, #F4E5C3 50%, #D4AF37 100%)',
          boxShadow: isHovered
            ? '0 20px 60px -10px rgba(212, 175, 55, 0.4)'
            : '0 10px 40px -10px rgba(212, 175, 55, 0.3)',
          transition: 'box-shadow 0.4s ease',
        }}
      >
        {/* Inner Frame */}
        <div
          className="relative p-2 rounded-xl"
          style={{
            background: 'linear-gradient(135deg, #2C2C2C 0%, #1a1a1a 100%)',
          }}
        >
          {/* Image Container */}
          <motion.div
            animate={{
              scale: isHovered ? 1.05 : 1,
            }}
            transition={{ duration: 0.4 }}
            className="relative overflow-hidden rounded-lg"
            style={{ aspectRatio: '4/3' }}
          >
            <ImageWithFallback
              src={image.url}
              alt={image.title}
              className="w-full h-full object-cover"
            />

            {/* Overlay */}
            <motion.div
              animate={{
                opacity: isHovered ? 1 : 0,
              }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 flex items-end p-6"
              style={{
                background: 'linear-gradient(to top, rgba(0, 0, 0, 0.7) 0%, transparent 100%)',
              }}
            >
              <h4
                style={{
                  fontFamily: 'Playfair Display, serif',
                  fontWeight: 600,
                  fontSize: '20px',
                  color: '#FFFFFF',
                }}
              >
                {image.title}
              </h4>
            </motion.div>

            {/* Light Effect */}
            <motion.div
              animate={{
                x: isHovered ? ['0%', '100%'] : '0%',
              }}
              transition={{
                duration: 0.8,
                ease: 'easeInOut',
              }}
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.3) 50%, transparent 100%)',
                width: '30%',
              }}
            />
          </motion.div>
        </div>

        {/* Corner Ornaments */}
        <div
          className="absolute top-2 left-2 w-6 h-6"
          style={{
            borderTop: '2px solid rgba(255, 255, 255, 0.5)',
            borderLeft: '2px solid rgba(255, 255, 255, 0.5)',
          }}
        />
        <div
          className="absolute top-2 right-2 w-6 h-6"
          style={{
            borderTop: '2px solid rgba(255, 255, 255, 0.5)',
            borderRight: '2px solid rgba(255, 255, 255, 0.5)',
          }}
        />
        <div
          className="absolute bottom-2 left-2 w-6 h-6"
          style={{
            borderBottom: '2px solid rgba(255, 255, 255, 0.5)',
            borderLeft: '2px solid rgba(255, 255, 255, 0.5)',
          }}
        />
        <div
          className="absolute bottom-2 right-2 w-6 h-6"
          style={{
            borderBottom: '2px solid rgba(255, 255, 255, 0.5)',
            borderRight: '2px solid rgba(255, 255, 255, 0.5)',
          }}
        />
      </div>
    </motion.div>
  );
}

// Feature Highlight Component
interface FeatureHighlightProps {
  feature: { icon: any; title: string; description: string };
  index: number;
}

function FeatureHighlight({ feature, index }: FeatureHighlightProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [isHovered, setIsHovered] = useState(false);
  const Icon = feature.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative group"
    >
      <motion.div
        whileHover={{ y: -8 }}
        transition={{ duration: 0.3 }}
        className="relative overflow-hidden rounded-2xl p-8 text-center"
        style={{
          background: 'linear-gradient(135deg, rgba(129, 216, 208, 0.08) 0%, rgba(129, 216, 208, 0.03) 100%)',
          border: '1px solid rgba(129, 216, 208, 0.2)',
          boxShadow: isHovered
            ? '0 20px 50px -10px rgba(129, 216, 208, 0.2)'
            : '0 8px 30px rgba(0, 0, 0, 0.06)',
        }}
      >
        {/* Animated Icon */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={isInView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -180 }}
          transition={{ duration: 0.6, delay: index * 0.15 + 0.2, type: 'spring' }}
          className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-6 relative"
        >
          {/* Outer Ring */}
          <motion.div
            animate={{
              rotate: isHovered ? 360 : 0,
            }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="absolute inset-0 rounded-full"
            style={{
              background: 'linear-gradient(135deg, #81D8D0 0%, #66C2BA 100%)',
              opacity: 0.2,
            }}
          />

          {/* Inner Circle */}
          <motion.div
            animate={{
              scale: isHovered ? 1.1 : 1,
            }}
            transition={{ duration: 0.3 }}
            className="relative z-10 flex items-center justify-center w-16 h-16 rounded-full"
            style={{
              background: 'linear-gradient(135deg, #81D8D0 0%, #66C2BA 100%)',
              boxShadow: '0 8px 24px rgba(129, 216, 208, 0.4)',
            }}
          >
            <Icon className="w-8 h-8 text-white" strokeWidth={1.5} />
          </motion.div>
        </motion.div>

        {/* Title */}
        <h4
          className="mb-3"
          style={{
            fontFamily: 'Playfair Display, serif',
            fontWeight: 700,
            fontSize: '22px',
            color: '#2C2C2C',
          }}
        >
          {feature.title}
        </h4>

        {/* Description */}
        <p
          style={{
            fontFamily: 'Montserrat, sans-serif',
            fontWeight: 400,
            fontSize: '15px',
            color: '#666666',
            lineHeight: '1.7',
          }}
        >
          {feature.description}
        </p>

        {/* Glow Effect */}
        <motion.div
          animate={{
            opacity: isHovered ? 0.15 : 0,
          }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            background: 'radial-gradient(circle at 50% 0%, #81D8D0 0%, transparent 70%)',
          }}
        />
      </motion.div>
    </motion.div>
  );
}

// Testimonials Carousel Component
interface TestimonialsCarouselProps {
  testimonials: { text: string; author: string; role: string }[];
}

function TestimonialsCarousel({ testimonials }: TestimonialsCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 2) % testimonials.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [testimonials]);

  // Get current pair of testimonials
  const currentPair = [
    testimonials[currentIndex],
    testimonials[(currentIndex + 1) % testimonials.length],
  ];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="mb-24"
    >
      <h3
        className="text-center mb-12"
        style={{
          fontFamily: 'Playfair Display, serif',
          fontWeight: 700,
          fontSize: '36px',
          color: '#2C2C2C',
        }}
      >
        Experiencias que Inspiran Confianza
      </h3>

      <div className="relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
            className="grid md:grid-cols-2 gap-8"
          >
            {currentPair.map((testimonial, index) => (
              <TestimonialCard
                key={`${currentIndex}-${index}`}
                testimonial={testimonial}
                index={index}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Progress Indicators */}
        <div className="flex justify-center gap-3 mt-8">
          {Array.from({ length: Math.ceil(testimonials.length / 2) }).map((_, index) => (
            <motion.button
              key={index}
              onClick={() => setCurrentIndex(index * 2)}
              className="relative"
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            >
              <div
                className="w-2 h-2 rounded-full transition-all duration-300"
                style={{
                  background:
                    currentIndex === index * 2
                      ? 'linear-gradient(135deg, #D4AF37 0%, #F4E5C3 100%)'
                      : 'rgba(212, 175, 55, 0.2)',
                  boxShadow:
                    currentIndex === index * 2
                      ? '0 4px 12px rgba(212, 175, 55, 0.4)'
                      : 'none',
                }}
              />
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// Testimonial Card Component
interface TestimonialCardProps {
  testimonial: { text: string; author: string; role: string };
  index: number;
}

function TestimonialCard({ testimonial, index }: TestimonialCardProps) {
  return (
    <div
      className="relative overflow-hidden rounded-2xl p-8"
      style={{
        background: 'rgba(255, 255, 255, 0.8)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(212, 175, 55, 0.2)',
        boxShadow: '0 10px 40px rgba(0, 0, 0, 0.08)',
      }}
    >
      {/* Gold Quote Icon */}
      <div className="absolute top-4 right-4">
        <Quote
          className="w-12 h-12"
          style={{
            color: '#D4AF37',
            opacity: 0.2,
          }}
          strokeWidth={1.5}
        />
      </div>

      {/* Text */}
      <p
        className="mb-6 relative z-10 italic"
        style={{
          fontFamily: 'Playfair Display, serif',
          fontWeight: 500,
          fontSize: '16px',
          color: '#2C2C2C',
          lineHeight: '1.8',
        }}
      >
        "{testimonial.text}"
      </p>

      {/* Author Info */}
      <div className="relative z-10">
        <div
          className="h-px w-12 mb-3"
          style={{
            background: 'linear-gradient(90deg, #D4AF37 0%, transparent 100%)',
          }}
        />
        <p
          style={{
            fontFamily: 'Montserrat, sans-serif',
            fontWeight: 600,
            fontSize: '15px',
            color: '#2C2C2C',
            marginBottom: '2px',
          }}
        >
          {testimonial.author}
        </p>
        <p
          style={{
            fontFamily: 'Montserrat, sans-serif',
            fontWeight: 400,
            fontSize: '13px',
            color: '#81D8D0',
          }}
        >
          {testimonial.role}
        </p>
      </div>

      {/* Decorative Corner */}
      <div
        className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full opacity-5 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, #D4AF37 0%, transparent 70%)',
        }}
      />
    </div>
  );
}

// Material Card Component
interface MaterialCardProps {
  material: { name: string; image: string; description: string };
  index: number;
}

function MaterialCard({ material, index }: MaterialCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="relative"
    >
      <div className="relative overflow-hidden rounded-2xl">
        {/* Image */}
        <div className="relative" style={{ aspectRatio: '1/1' }}>
          <ImageWithFallback
            src={material.image}
            alt={material.name}
            className="w-full h-full object-cover"
          />

          {/* Gradient Overlay */}
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to top, rgba(0, 0, 0, 0.8) 0%, transparent 60%)',
            }}
          />

          {/* Content */}
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <h4
              className="mb-2"
              style={{
                fontFamily: 'Playfair Display, serif',
                fontWeight: 700,
                fontSize: '24px',
                color: '#FFFFFF',
              }}
            >
              {material.name}
            </h4>
            <p
              style={{
                fontFamily: 'Montserrat, sans-serif',
                fontWeight: 400,
                fontSize: '14px',
                color: 'rgba(255, 255, 255, 0.9)',
              }}
            >
              {material.description}
            </p>
          </div>
        </div>

        {/* Border */}
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            border: '2px solid rgba(212, 175, 55, 0.3)',
          }}
        />
      </div>
    </motion.div>
  );
}