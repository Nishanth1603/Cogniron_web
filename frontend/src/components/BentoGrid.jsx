import React from 'react';
import { motion } from 'framer-motion';
import SpotlightCard from './SpotlightCard';
import { services } from '../data/mock';

const BentoGrid = () => {
  return (
    <section className="relative py-32 px-6">
      {/* Background */}
      <div className="absolute inset-0 bg-[#020617]" />
      
      {/* Noise Texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          opacity: 0.05
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-cyan-400 text-sm font-semibold uppercase tracking-widest mb-4 block">
            The Platform
          </span>
          <h2 
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-6"
            style={{ letterSpacing: '-0.05em' }}
          >
            Everything you need.<br />
            <span className="text-slate-500">Nothing you don&apos;t.</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            A complete suite of AI-powered tools designed to transform how enterprises operate.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[180px]">
          {services.map((service, index) => (
            <SpotlightCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BentoGrid;
