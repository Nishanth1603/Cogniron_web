import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const CTA = () => {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#020617]" />
      
      {/* Gradient Orb */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(0, 200, 255, 0.15) 0%, rgba(138, 43, 226, 0.1) 40%, transparent 70%)',
          filter: 'blur(60px)'
        }}
      />

      {/* Noise Texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          opacity: 0.05
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white mb-8"
            style={{ letterSpacing: '-0.05em', lineHeight: 1.1 }}
          >
            Ready to unify<br />your intelligence?
          </h2>
          
          <p className="text-slate-400 text-lg sm:text-xl max-w-2xl mx-auto mb-12">
            Join thousands of enterprises that have already transformed their operations 
            with Cogniron&apos;s unified AI platform.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              className="group flex items-center gap-3 px-10 py-5 bg-white text-black font-semibold text-base hover:bg-slate-100 transition-all"
              style={{ borderRadius: 0 }}
            >
              <span>Request Access</span>
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
            <button 
              className="group flex items-center gap-3 px-10 py-5 bg-white/5 text-white font-semibold text-base border border-white/10 hover:bg-white/10 transition-all"
              style={{ borderRadius: 0 }}
            >
              <span>Talk to Sales</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
