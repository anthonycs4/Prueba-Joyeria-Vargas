import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

interface JewelryItemProps {
  src: string;
  alt: string;
  initialX: number;
  initialY: number;
  scrollSpeed: number;
  rotationSpeed: number;
  scale: number;
}

function JewelryItem({ src, alt, initialX, initialY, scrollSpeed, rotationSpeed, scale }: JewelryItemProps) {
  const { scrollYProgress } = useScroll();

  const y = useTransform(scrollYProgress, [0, 1], [0, scrollSpeed]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, rotationSpeed]);

  return (
    <motion.div
      className="absolute pointer-events-auto"
      style={{
        left: `${initialX}%`,
        top: `${initialY}%`,
        y,
        rotate,
      }}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, delay: 0.5, ease: 'easeOut' }}
      whileHover={{
        scale: scale * 1.15,
        rotate: 10,
        transition: { duration: 0.4 },
      }}
    >
      <motion.div
        animate={{
          y: [0, -20, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="relative"
        style={{
          filter: 'drop-shadow(0 25px 35px rgba(0, 0, 0, 0.15))',
        }}
      >
        <img
          src={src}
          alt={alt}
          className="rounded-2xl"
          style={{
            width: `${scale * 300}px`,
            height: `${scale * 300}px`,
            objectFit: 'cover',
          }}
        />
        <div
          className="absolute inset-0 rounded-2xl"
          style={{
            background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.1) 0%, transparent 50%, rgba(129, 216, 208, 0.1) 100%)',
            mixBlendMode: 'overlay',
          }}
        />
      </motion.div>
    </motion.div>
  );
}

export function FloatingJewelry() {
  const jewelry = [
    {
      src: 'https://images.unsplash.com/photo-1742240439165-60790db1ee93?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBkaWFtb25kJTIwcmluZ3xlbnwxfHx8fDE3NjcwMzMzNzZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Diamond Ring',
      initialX: 15,
      initialY: 40,
      scrollSpeed: -200,
      rotationSpeed: 45,
      scale: 1.0,
    },
    {
      src: 'https://images.unsplash.com/photo-1611012756377-05e2e4269fa3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwbmVja2xhY2UlMjBqZXdlbHJ5fGVufDF8fHx8MTc2NzAyNDQ2N3ww&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Gold Necklace',
      initialX: 70,
      initialY: 35,
      scrollSpeed: -350,
      rotationSpeed: -60,
      scale: 1.2,
    },
    {
      src: 'https://images.unsplash.com/photo-1761479275494-9e2f5030b413?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBlYXJyaW5ncyUyMGpld2Vscnl8ZW58MXx8fHwxNzY3MDMzMzc3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Luxury Earrings',
      initialX: 75,
      initialY: 70,
      scrollSpeed: -150,
      rotationSpeed: 30,
      scale: 0.85,
    },
  ];

  return (
    <div className="absolute left-0 right-0 bottom-0 top-24 overflow-hidden pointer-events-none max-lg:hidden">
      {jewelry.map((item, index) => (
        <JewelryItem key={index} {...item} />
      ))}
    </div>
  );
}