import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface CursorTrailProps {
  enabled?: boolean;
}

export function CursorTrail({ enabled = true }: CursorTrailProps) {
  const [trails, setTrails] = useState<{ id: number; x: number; y: number }[]>([]);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!enabled) return;

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      
      // Add new trail
      const newTrail = {
        id: Date.now() + Math.random(),
        x: e.clientX,
        y: e.clientY,
      };

      setTrails((prev) => [...prev.slice(-15), newTrail]);
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {trails.map((trail, index) => (
        <motion.div
          key={trail.id}
          className="absolute"
          style={{
            left: trail.x,
            top: trail.y,
          }}
          initial={{ opacity: 0.8, scale: 1 }}
          animate={{ opacity: 0, scale: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div
            className="w-2 h-2 rounded-full"
            style={{
              background: `radial-gradient(circle, rgba(212, 175, 55, ${0.6 - index * 0.04}) 0%, transparent 70%)`,
              boxShadow: '0 0 8px 2px rgba(212, 175, 55, 0.3)',
              transform: 'translate(-50%, -50%)',
            }}
          />
        </motion.div>
      ))}
    </div>
  );
}