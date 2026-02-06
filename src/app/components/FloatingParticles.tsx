import { motion } from 'motion/react';
import { Heart, Sparkles } from 'lucide-react';

export function FloatingParticles() {
  // Generate random particles
  const hearts = Array.from({ length: 15 }, (_, i) => i);
  const sparkles = Array.from({ length: 20 }, (_, i) => i);
  const confetti = Array.from({ length: 30 }, (_, i) => i);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Floating hearts */}
      {hearts.map((i) => (
        <motion.div
          key={`heart-${i}`}
          initial={{
            x: Math.random() * window.innerWidth,
            y: window.innerHeight + 50,
            opacity: 0,
            rotate: 0,
            scale: 0
          }}
          animate={{
            y: -100,
            opacity: [0, 1, 1, 0],
            rotate: Math.random() * 360,
            scale: [0, 1, 1, 0.8],
            x: Math.random() * window.innerWidth
          }}
          transition={{
            duration: 4 + Math.random() * 3,
            delay: Math.random() * 1.5,
            ease: 'easeOut',
            repeat: Infinity,
            repeatDelay: Math.random() * 2
          }}
          className="absolute"
          style={{
            left: 0,
            top: 0
          }}
        >
          <Heart
            className="fill-pink-400 text-pink-500"
            style={{
              width: 20 + Math.random() * 30,
              height: 20 + Math.random() * 30,
              filter: 'drop-shadow(0 2px 8px rgba(255, 105, 180, 0.4))'
            }}
          />
        </motion.div>
      ))}

      {/* Sparkles */}
      {sparkles.map((i) => (
        <motion.div
          key={`sparkle-${i}`}
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            opacity: 0,
            scale: 0,
            rotate: 0
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0],
            rotate: [0, 180, 360]
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            delay: Math.random() * 2,
            ease: 'easeInOut',
            repeat: Infinity,
            repeatDelay: Math.random() * 3
          }}
          className="absolute"
          style={{
            left: 0,
            top: 0
          }}
        >
          <Sparkles
            className="text-yellow-300"
            style={{
              width: 16 + Math.random() * 24,
              height: 16 + Math.random() * 24,
              filter: 'drop-shadow(0 0 6px rgba(255, 215, 0, 0.6))'
            }}
          />
        </motion.div>
      ))}

      {/* Confetti */}
      {confetti.map((i) => {
        const colors = [
          '#FF69B4', // Hot pink
          '#FFB6D9', // Light pink
          '#87CEEB', // Sky blue
          '#DDA0DD', // Plum
          '#FFD700', // Gold
          '#FF1493'  // Deep pink
        ];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        return (
          <motion.div
            key={`confetti-${i}`}
            initial={{
              x: Math.random() * window.innerWidth,
              y: -20,
              opacity: 0,
              rotate: 0
            }}
            animate={{
              y: window.innerHeight + 20,
              opacity: [0, 1, 1, 0],
              rotate: Math.random() * 720,
              x: Math.random() * window.innerWidth
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              delay: Math.random() * 1,
              ease: 'linear',
              repeat: Infinity,
              repeatDelay: Math.random() * 2
            }}
            className="absolute"
            style={{
              left: 0,
              top: 0
            }}
          >
            <div
              style={{
                width: 6 + Math.random() * 8,
                height: 12 + Math.random() * 16,
                backgroundColor: color,
                borderRadius: Math.random() > 0.5 ? '50%' : '2px',
                filter: `drop-shadow(0 2px 4px ${color}40)`
              }}
            />
          </motion.div>
        );
      })}
    </div>
  );
}
