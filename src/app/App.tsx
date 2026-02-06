import { useState } from 'react';
import { ValentineCard } from './components/ValentineCard';

export default function App() {
  return (
    <div className="min-h-screen w-full overflow-hidden relative" style={{
      background: 'linear-gradient(135deg, #87CEEB 0%, #FFB6D9 50%, #FFC0E3 100%)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", system-ui, sans-serif'
    }}>
      {/* Animated gradient overlay for depth */}
      <div className="absolute inset-0 opacity-30" style={{
        background: 'radial-gradient(circle at 20% 50%, rgba(255, 182, 217, 0.4) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(135, 206, 235, 0.4) 0%, transparent 50%)',
        animation: 'pulseGlow 8s ease-in-out infinite'
      }} />
      
      <ValentineCard />
      
      <style>{`
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
}
