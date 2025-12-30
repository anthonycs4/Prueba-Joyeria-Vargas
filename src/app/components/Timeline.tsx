import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';

interface TimelineItemProps {
  year: string;
  title: string;
  description: string;
  index: number;
}

function TimelineItem({ year, title, description, index }: TimelineItemProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -40 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
      transition={{ duration: 0.7, delay: index * 0.2, ease: 'easeOut' }}
      className="relative pl-12 pb-12 last:pb-0"
    >
      {/* Connecting Line */}
      <div
        className="absolute left-[15px] top-0 bottom-0 w-[2px]"
        style={{
          background: 'linear-gradient(to bottom, #D4AF37 0%, rgba(212, 175, 55, 0.3) 100%)',
        }}
      />

      {/* Dot */}
      <motion.div
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : { scale: 0 }}
        transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
        className="absolute left-0 top-0 w-8 h-8 rounded-full flex items-center justify-center"
        style={{
          background: 'linear-gradient(135deg, #D4AF37 0%, #B8941F 100%)',
          boxShadow: '0 0 20px rgba(212, 175, 55, 0.5)',
        }}
      >
        <div className="w-3 h-3 rounded-full bg-white" />
      </motion.div>

      {/* Content */}
      <div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5, delay: index * 0.2 + 0.4 }}
          className="inline-block px-4 py-1 rounded-full mb-3"
          style={{
            background: 'rgba(212, 175, 55, 0.1)',
            border: '1px solid rgba(212, 175, 55, 0.3)',
          }}
        >
          <span
            className="tracking-wider"
            style={{
              fontFamily: 'Montserrat, sans-serif',
              fontWeight: 600,
              fontSize: '14px',
              color: '#D4AF37',
            }}
          >
            {year}
          </span>
        </motion.div>

        <h3
          className="mb-2"
          style={{
            fontFamily: 'Playfair Display, serif',
            fontWeight: 600,
            fontSize: '20px',
            color: '#2C2C2C',
          }}
        >
          {title}
        </h3>

        <p
          className="leading-relaxed"
          style={{
            fontFamily: 'Montserrat, sans-serif',
            fontWeight: 400,
            fontSize: '15px',
            color: '#666666',
            lineHeight: '1.7',
          }}
        >
          {description}
        </p>
      </div>
    </motion.div>
  );
}

export function Timeline() {
  const timelineData = [
    {
      year: '1985',
      title: 'El Comienzo',
      description:
        'Fundada con la visión de crear piezas únicas que perduren generaciones, nuestra historia comienza en un pequeño taller de artesanos.',
    },
    {
      year: '1995',
      title: 'Expansión Internacional',
      description:
        'Abrimos nuestras puertas a mercados internacionales, llevando la elegancia y calidad de nuestras creaciones a clientes de todo el mundo.',
    },
    {
      year: '2005',
      title: 'Premio a la Excelencia',
      description:
        'Reconocidos con el prestigioso premio de diseño por nuestra innovación en joyería contemporánea con técnicas tradicionales.',
    },
    {
      year: '2015',
      title: 'Sostenibilidad',
      description:
        'Implementamos prácticas sostenibles y certificaciones de comercio justo, comprometidos con el futuro del planeta.',
    },
    {
      year: '2024',
      title: 'Nueva Era Digital',
      description:
        'Integramos tecnología de vanguardia manteniendo la artesanía tradicional, ofreciendo experiencias personalizadas únicas.',
    },
  ];

  return (
    <div className="relative">
      {timelineData.map((item, index) => (
        <TimelineItem key={item.year} {...item} index={index} />
      ))}
    </div>
  );
}