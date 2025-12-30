import { motion, useScroll, useTransform } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function GallerySection() {
  const sectionRef = useRef(null);
  const parallaxRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const { scrollYProgress } = useScroll({
    target: parallaxRef,
    offset: ['start end', 'end start'],
  });

  // Parallax layers for 3D depth effect
  const layer1Y = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const layer2Y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const layer3Y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  return (
    <section
      ref={sectionRef}
      id="galeria"
      className="relative z-10 py-16 md:py-24 px-4 md:px-8 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #FFFFFF 0%, #F0F9F9 100%)',
        position: 'relative',
      }}
    >
      {/* Parallax Background Layers */}
      <motion.div
        ref={parallaxRef}
        className="absolute inset-0 pointer-events-none"
      >
        <motion.div
          style={{ y: layer1Y }}
          className="absolute inset-0"
        >
          <div
            className="absolute top-20 left-10 w-96 h-96 rounded-full opacity-10"
            style={{
              background: 'radial-gradient(circle, #81D8D0 0%, transparent 70%)',
            }}
          />
        </motion.div>
        <motion.div
          style={{ y: layer2Y }}
          className="absolute inset-0"
        >
          <div
            className="absolute bottom-40 right-20 w-64 h-64 rounded-full opacity-10"
            style={{
              background: 'radial-gradient(circle, #D4AF37 0%, transparent 70%)',
            }}
          />
        </motion.div>
        <motion.div
          style={{ y: layer3Y }}
          className="absolute inset-0"
        >
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-5"
            style={{
              background: 'radial-gradient(circle, #81D8D0 0%, transparent 60%)',
            }}
          />
        </motion.div>
      </motion.div>

      <div className="relative max-w-[1800px] mx-auto">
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
              Galería Inmersiva 3D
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
            Un Vistazo a Nuestro Mundo de Lujo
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
            Explora cada detalle de nuestras boutiques y descubre la perfección en cada rincón
          </p>
        </motion.div>

        {/* Video Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-20"
        >
          <VideoShowcase isPlaying={isVideoPlaying} setIsPlaying={setIsVideoPlaying} />
        </motion.div>
      </div>
    </section>
  );
}

// Video Showcase Component
interface VideoShowcaseProps {
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
}

function VideoShowcase({ isPlaying, setIsPlaying }: VideoShowcaseProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative rounded-3xl overflow-hidden"
      style={{
        height: '600px',
        boxShadow: '0 30px 80px rgba(0, 0, 0, 0.15)',
      }}
    >
      {/* Video Thumbnail */}
      <ImageWithFallback
        src="https://images.unsplash.com/photo-1760786933988-48886fc1980e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqZXdlbHJ5JTIwc3RvcmUlMjBhdG1vc3BoZXJlfGVufDF8fHx8MTc2NzAzNTQzM3ww&ixlib=rb-4.1.0&q=80&w=1080"
        alt="Store Video"
        className="w-full h-full object-cover"
      />

      {/* Dark Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to top, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0.3) 100%)',
        }}
      />

      {/* Play Button */}
      <motion.button
        onClick={() => setIsPlaying(!isPlaying)}
        animate={{
          scale: isHovered ? 1.1 : 1,
        }}
        whileTap={{ scale: 0.9 }}
        transition={{ duration: 0.3 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <motion.div
          animate={{
            scale: isHovered ? 1 : 0.95,
          }}
          className="relative w-24 h-24 rounded-full flex items-center justify-center"
          style={{
            background: 'linear-gradient(135deg, #81D8D0 0%, #66C2BA 100%)',
            boxShadow: '0 10px 40px rgba(129, 216, 208, 0.5)',
          }}
        >
          <Play className="w-10 h-10 text-white ml-2" fill="white" strokeWidth={0} />

          {/* Animated Rings */}
          <motion.div
            animate={{
              scale: [1, 1.4, 1],
              opacity: [0.6, 0, 0.6],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute inset-0 rounded-full"
            style={{
              border: '3px solid #81D8D0',
            }}
          />
          <motion.div
            animate={{
              scale: [1, 1.6, 1],
              opacity: [0.4, 0, 0.4],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.5,
            }}
            className="absolute inset-0 rounded-full"
            style={{
              border: '3px solid #D4AF37',
            }}
          />
        </motion.div>
      </motion.button>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div
            className="inline-block px-4 py-2 rounded-full mb-4"
            style={{
              background: 'rgba(212, 175, 55, 0.2)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(212, 175, 55, 0.4)',
            }}
          >
            <span
              style={{
                fontFamily: 'Montserrat, sans-serif',
                fontWeight: 500,
                fontSize: '12px',
                color: '#D4AF37',
                letterSpacing: '1px',
                textTransform: 'uppercase',
              }}
            >
              Video Tour
            </span>
          </div>

          <h3
            className="mb-3"
            style={{
              fontFamily: 'Playfair Display, serif',
              fontWeight: 700,
              fontSize: '36px',
              color: '#FFFFFF',
              textShadow: '0 2px 12px rgba(0, 0, 0, 0.5)',
            }}
          >
            Experiencia la Magia de Nuestras Boutiques
          </h3>

          <p
            className="max-w-2xl"
            style={{
              fontFamily: 'Montserrat, sans-serif',
              fontWeight: 400,
              fontSize: '16px',
              color: 'rgba(255, 255, 255, 0.9)',
              lineHeight: '1.8',
              textShadow: '0 1px 6px rgba(0, 0, 0, 0.5)',
            }}
          >
            Un recorrido cinematográfico por nuestros espacios donde el lujo y la elegancia se encuentran
          </p>
        </motion.div>
      </div>

      {/* Gold Border */}
      <motion.div
        animate={{
          opacity: isHovered ? 1 : 0.5,
        }}
        transition={{ duration: 0.4 }}
        className="absolute inset-0 rounded-3xl pointer-events-none"
        style={{
          border: '2px solid rgba(212, 175, 55, 0.4)',
        }}
      />
    </motion.div>
  );
}