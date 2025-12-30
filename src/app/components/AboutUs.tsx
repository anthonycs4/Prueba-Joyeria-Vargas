import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { ImageCarousel } from './ImageCarousel';
import { Timeline } from './Timeline';
import { OrnamentalDivider } from './OrnamentalDivider';

export function AboutUs() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const carouselImages = [
    {
      url: 'https://images.unsplash.com/photo-1667013829921-b1c1719a0cfa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBqZXdlbHJ5JTIwd29ya3Nob3B8ZW58MXx8fHwxNzY2OTgzNjc5fDA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Taller de joyería artesanal',
    },
    {
      url: 'https://images.unsplash.com/photo-1633700426170-461c0f26b6c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWFtb25kJTIwcmluZyUyMGNsb3NldXB8ZW58MXx8fHwxNzY3MDM0MDUwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Anillo de diamante detallado',
    },
    {
      url: 'https://images.unsplash.com/photo-1755151606128-7ca2f97e46ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwbmVja2xhY2UlMjBlbGVnYW50fGVufDF8fHx8MTc2NzAxMzk3OHww&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Collar de oro elegante',
    },
    {
      url: 'https://images.unsplash.com/photo-1629212093109-354efe3fc541?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqZXdlbHJ5JTIwc3RvcmUlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjY5NzEwOTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Interior de tienda de joyería',
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="nosotros"
      className="relative z-10 py-16 md:py-24 px-4 md:px-8"
      style={{
        background: 'linear-gradient(to bottom, rgba(248, 255, 254, 0) 0%, #F8FFFE 10%, #FFFFFF 50%, #F8FFFE 90%, rgba(248, 255, 254, 0) 100%)',
      }}
    >
      {/* Background Texture Overlay */}
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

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
              Sobre Nosotros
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
            Artesanía que Trasciende el Tiempo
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
            Desde 1985, hemos dedicado nuestra vida a crear piezas de joyería excepcionales que capturan
            momentos eternos y celebran el arte de la elegancia atemporal.
          </p>
        </motion.div>

        {/* Main Split Layout */}
        <div className="grid max-lg:grid-cols-1 lg:grid-cols-2 gap-16 mb-20 items-start">
          {/* Left Side - Text Content & Timeline */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-12 max-lg:w-full"
          >
            {/* Introduction Text */}
            <div>
              <h3
                className="mb-4"
                style={{
                  fontFamily: 'Playfair Display, serif',
                  fontWeight: 700,
                  fontSize: '32px',
                  color: '#2C2C2C',
                }}
              >
                Una Tradición de Excelencia
              </h3>
              <p
                className="mb-4 leading-relaxed"
                style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontWeight: 400,
                  fontSize: '16px',
                  color: '#666666',
                  lineHeight: '1.8',
                }}
              >
                En Vargas Joyería, cada creación es una obra maestra única. Nuestro compromiso con la
                perfección se refleja en cada detalle, desde la selección meticulosa de las gemas más finas
                hasta el toque final de nuestros maestros artesanos.
              </p>
              <p
                className="leading-relaxed"
                style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontWeight: 400,
                  fontSize: '16px',
                  color: '#666666',
                  lineHeight: '1.8',
                }}
              >
                Creemos que la joyería no es solo un adorno, sino una expresión de amor, confianza y
                celebración de los momentos más preciados de la vida.
              </p>
            </div>

            <OrnamentalDivider />

            {/* Timeline Container with Scroll */}
            <div className="relative">
              <h3
                className="mb-6"
                style={{
                  fontFamily: 'Playfair Display, serif',
                  fontWeight: 700,
                  fontSize: '28px',
                  color: '#2C2C2C',
                }}
              >
                Nuestra Historia
              </h3>
              
              <div 
                className="overflow-y-auto pr-4"
                style={{
                  maxHeight: '500px',
                  scrollbarWidth: 'thin',
                  scrollbarColor: '#D4AF37 rgba(129, 216, 208, 0.1)',
                }}
              >
                <Timeline />
              </div>

              {/* Custom Scrollbar Styles */}
              <style>{`
                .overflow-y-auto::-webkit-scrollbar {
                  width: 6px;
                }
                
                .overflow-y-auto::-webkit-scrollbar-track {
                  background: rgba(129, 216, 208, 0.1);
                  border-radius: 10px;
                }
                
                .overflow-y-auto::-webkit-scrollbar-thumb {
                  background: linear-gradient(to bottom, #D4AF37, #B8941F);
                  border-radius: 10px;
                }
                
                .overflow-y-auto::-webkit-scrollbar-thumb:hover {
                  background: linear-gradient(to bottom, #B8941F, #D4AF37);
                }
              `}</style>
            </div>
          </motion.div>

          {/* Right Side - Image Carousel */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <ImageCarousel images={carouselImages} />

            {/* Decorative Frame */}
            <div
              className="absolute -inset-4 rounded-3xl -z-10"
              style={{
                background: 'linear-gradient(135deg, rgba(129, 216, 208, 0.1) 0%, rgba(212, 175, 55, 0.1) 100%)',
                filter: 'blur(20px)',
              }}
            />
          </motion.div>
        </div>

        <OrnamentalDivider />
      </div>
    </section>
  );
}