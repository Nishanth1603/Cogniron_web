import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Sparkles, Users, Database, Brain, Bot } from 'lucide-react';

const iconMap = {
  Shield,
  Sparkles,
  Users,
  Database,
  Brain,
  Bot
};

const SpotlightCard = ({ service, index }) => {
  const cardRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  const Icon = iconMap[service.icon];
  const isFeatured = service.featured;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative group rounded-2xl overflow-hidden ${
        service.size === 'large' ? 'md:col-span-2 md:row-span-2' :
        service.size === 'medium' ? 'md:col-span-1 md:row-span-2' : 'md:col-span-1 md:row-span-1'
      }`}
      style={{
        background: 'rgba(0, 0, 0, 0.4)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)'
      }}
    >
      {/* Spotlight Effect */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: isHovered
            ? `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(100, 200, 255, 0.1), transparent 40%)`
            : 'none'
        }}
      />

      {/* Border Glow Effect */}
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        style={{
          padding: '1px',
          background: isHovered
            ? `radial-gradient(400px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(100, 200, 255, 0.4), transparent 40%)`
            : 'transparent',
          mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          maskComposite: 'exclude',
          WebkitMaskComposite: 'xor'
        }}
      />

      {/* Static Border */}
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        style={{
          border: '1px solid rgba(255, 255, 255, 0.1)'
        }}
      />

      {/* Featured Pulsing Border (Gretah AI) */}
      {isFeatured && (
        <>
          <div
            className="absolute inset-0 rounded-2xl pointer-events-none animate-pulse"
            style={{
              boxShadow: '0 0 30px rgba(0, 180, 255, 0.3), inset 0 0 30px rgba(0, 180, 255, 0.05)',
            }}
          />
          <div
            className="absolute inset-0 rounded-2xl pointer-events-none"
            style={{
              border: '1px solid rgba(0, 180, 255, 0.5)',
              animation: 'borderPulse 2s ease-in-out infinite'
            }}
          />
        </>
      )}

      {/* Card Content */}
      <div className={`relative z-10 p-8 h-full flex flex-col ${
        service.size === 'large' ? 'min-h-[400px]' :
        service.size === 'medium' ? 'min-h-[320px]' : 'min-h-[200px]'
      }`}>
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${
          isFeatured 
            ? 'bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30' 
            : 'bg-white/5 border border-white/10'
        }`}>
          {Icon && <Icon className={`w-6 h-6 ${isFeatured ? 'text-cyan-400' : 'text-white/70'}`} />}
        </div>

        <h3 className={`font-extrabold tracking-tighter mb-3 ${
          service.size === 'large' ? 'text-3xl' : 'text-xl'
        } ${isFeatured ? 'text-white' : 'text-white/90'}`}
        style={{ letterSpacing: '-0.05em' }}
        >
          {service.title}
        </h3>

        <p className={`text-slate-400 leading-relaxed flex-grow ${
          service.size === 'large' ? 'text-lg' : 'text-sm'
        }`}>
          {service.description}
        </p>

        {isFeatured && (
          <div className="mt-6 pt-6 border-t border-white/10">
            <button className="group/btn flex items-center gap-2 text-cyan-400 font-medium text-sm hover:text-cyan-300 transition-colors">
              <span>Explore Gretah AI</span>
              <span className="transform group-hover/btn:translate-x-1 transition-transform">→</span>
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default SpotlightCard;
