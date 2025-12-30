import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate loading progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsLoading(false), 500);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 200);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center"
          style={{
            background: 'linear-gradient(135deg, #FFFFFF 0%, #F8FFFE 50%, #E8F7F6 100%)',
          }}
        >
          {/* Logo Animation */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="mb-12"
          >
            <motion.div
              animate={{
                scale: [1, 1.05, 1],
                filter: [
                  'drop-shadow(0 0 20px rgba(129, 216, 208, 0.5))',
                  'drop-shadow(0 0 40px rgba(129, 216, 208, 0.8))',
                  'drop-shadow(0 0 20px rgba(129, 216, 208, 0.5))',
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
                <circle cx="60" cy="60" r="50" stroke="#81D8D0" strokeWidth="2" opacity="0.3" />
                <circle cx="60" cy="60" r="40" stroke="#D4AF37" strokeWidth="2" opacity="0.5" />
                <motion.circle
                  cx="60"
                  cy="60"
                  r="30"
                  stroke="#81D8D0"
                  strokeWidth="3"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1, rotate: 360 }}
                  transition={{
                    pathLength: { duration: 2, ease: 'easeInOut' },
                    rotate: { duration: 3, repeat: Infinity, ease: 'linear' },
                  }}
                  style={{ originX: '50%', originY: '50%' }}
                />
                <text
                  x="60"
                  y="70"
                  textAnchor="middle"
                  fill="#2C2C2C"
                  fontSize="24"
                  fontFamily="Playfair Display, serif"
                  fontWeight="700"
                >
                  VJ
                </text>
              </svg>
            </motion.div>
          </motion.div>

          {/* Brand Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: '32px',
              fontWeight: 700,
              color: '#2C2C2C',
              letterSpacing: '0.05em',
              marginBottom: '32px',
            }}
          >
            Vargas Joyería
          </motion.h1>

          {/* Progress Bar Container */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="w-64 h-1 rounded-full overflow-hidden"
            style={{
              background: 'rgba(129, 216, 208, 0.2)',
            }}
          >
            {/* Progress Bar Fill */}
            <motion.div
              className="h-full rounded-full"
              style={{
                background: 'linear-gradient(90deg, #81D8D0 0%, #D4AF37 100%)',
                width: `${progress}%`,
                boxShadow: '0 0 20px rgba(129, 216, 208, 0.6)',
              }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            />
          </motion.div>

          {/* Progress Percentage */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            style={{
              fontFamily: 'Montserrat, sans-serif',
              fontSize: '14px',
              fontWeight: 500,
              color: '#81D8D0',
              marginTop: '16px',
              letterSpacing: '0.1em',
            }}
          >
            {Math.round(progress)}%
          </motion.p>

          {/* Floating Gold Particles During Load */}
          {Array.from({ length: 8 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full"
              style={{
                left: `${20 + i * 10}%`,
                bottom: '20%',
                background: 'radial-gradient(circle, #D4AF37 0%, transparent 70%)',
                boxShadow: '0 0 10px 2px rgba(212, 175, 55, 0.4)',
              }}
              animate={{
                y: [0, -60, 0],
                opacity: [0, 0.8, 0],
                scale: [0, 1.2, 0],
              }}
              transition={{
                duration: 2 + i * 0.3,
                delay: i * 0.2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
