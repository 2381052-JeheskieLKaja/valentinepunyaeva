import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface MemoryPhotosProps {
  isRevealed: boolean;
}

const memoryImages = [
  {
    url: 'https://images.unsplash.com/photo-1675260832247-8b8393b34a4a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjBob2xkaW5nJTIwaGFuZHMlMjBzdW5zZXQlMjByb21hbnRpY3xlbnwxfHx8fDE3NzAyNzg2ODV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Holding hands at sunset',
    initialPos: { x: -140, y: -80 },
    revealPos: { x: -160, y: -120 },
    rotate: -8
  },
  {
    url: 'https://images.unsplash.com/photo-1760669348865-75d0e9733604?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMGRpbm5lciUyMGRhdGUlMjBjYW5kbGVzfGVufDF8fHx8MTc3MDMxOTMwNnww&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Romantic dinner date',
    initialPos: { x: 140, y: -90 },
    revealPos: { x: 170, y: -110 },
    rotate: 12
  },
  {
    url: 'https://images.unsplash.com/photo-1588632258523-26242d0a8c2c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjBiZWFjaCUyMHdhbGtpbmclMjB0b2dldGhlcnxlbnwxfHx8fDE3NzAzMTM4Mjd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Beach walk together',
    initialPos: { x: -150, y: 100 },
    revealPos: { x: -180, y: 140 },
    rotate: -10
  },
  {
    url: 'https://images.unsplash.com/photo-1764211527678-878e34be0bc9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMHBpY25pYyUyMG91dGRvb3IlMjBsb3ZlfGVufDF8fHx8MTc3MDM2NTkxMXww&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Outdoor picnic',
    initialPos: { x: 150, y: 110 },
    revealPos: { x: 175, y: 150 },
    rotate: 9
  },
  {
    url: 'https://images.unsplash.com/photo-1769230376197-a7bc284a9c3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjBlbWJyYWNpbmclMjBzdW5zZXQlMjBzaWxob3VldHRlfGVufDF8fHx8MTc3MDM2NTkxMXww&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Embracing at sunset',
    initialPos: { x: 0, y: -150 },
    revealPos: { x: 0, y: -190 },
    rotate: -5
  }
];

export function MemoryPhotos({ isRevealed }: MemoryPhotosProps) {
  return (
    <div className="fixed inset-0 pointer-events-none z-5 flex items-center justify-center">
      {memoryImages.map((photo, index) => {
        const pos = isRevealed ? photo.revealPos : photo.initialPos;
        const floatDelay = index * 0.15;
        
        return (
          <motion.div
            key={`memory-${index}`}
            initial={{
              opacity: 0,
              scale: 0.8,
              x: 0,
              y: 50,
              rotate: 0
            }}
            animate={{
              opacity: isRevealed ? 0.95 : 0.85,
              scale: isRevealed ? 1.05 : 1,
              x: pos.x,
              y: pos.y,
              rotate: isRevealed ? photo.rotate * 1.2 : photo.rotate * 0.8
            }}
            transition={{
              duration: 0.8,
              delay: 0.1 + index * 0.08,
              ease: [0.16, 1, 0.3, 1]
            }}
            className="absolute"
          >
            <motion.div
              animate={isRevealed ? {
                y: [0, -12, 0],
                rotate: [photo.rotate * 1.2, photo.rotate * 1.2 + 4, photo.rotate * 1.2],
                scale: [1.05, 1.08, 1.05]
              } : {
                y: [0, -8, 0],
                rotate: [photo.rotate * 0.8, photo.rotate * 0.8 + 2, photo.rotate * 0.8],
              }}
              transition={{
                duration: 4 + index * 0.5,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: floatDelay
              }}
              className="relative w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-[20px] overflow-hidden"
              style={{
                background: 'rgba(255, 255, 255, 0.25)',
                backdropFilter: 'blur(12px) saturate(180%)',
                WebkitBackdropFilter: 'blur(12px) saturate(180%)',
                border: '1.5px solid rgba(255, 255, 255, 0.5)',
                boxShadow: isRevealed 
                  ? '0 16px 40px rgba(0, 0, 0, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.7)'
                  : '0 8px 24px rgba(0, 0, 0, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.6)',
                padding: '6px',
                transition: 'box-shadow 0.6s ease'
              }}
            >
              <div className="relative w-full h-full rounded-[14px] overflow-hidden">
                <ImageWithFallback
                  src={photo.url}
                  alt={photo.alt}
                  className="w-full h-full object-cover"
                />
                
                {/* Glass overlay for extra depth */}
                <div 
                  className="absolute inset-0 pointer-events-none transition-opacity duration-600"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.05) 50%, transparent 100%)',
                    opacity: isRevealed ? 0.6 : 0.4
                  }}
                />
                
                {/* Soft blur edge for glass effect */}
                <div 
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    boxShadow: 'inset 0 0 20px rgba(255, 255, 255, 0.2)',
                    borderRadius: '14px'
                  }}
                />
              </div>
            </motion.div>

            {/* Subtle glow effect when revealed */}
            {isRevealed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.6, 0] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: floatDelay,
                  ease: 'easeInOut'
                }}
                className="absolute inset-0 rounded-[20px] pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at center, rgba(255, 182, 217, 0.4) 0%, transparent 70%)',
                  filter: 'blur(8px)',
                  transform: 'scale(1.1)'
                }}
              />
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
