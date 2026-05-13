import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Shield, Award, Microscope } from 'lucide-react';

const floatBadges = [
  { icon: <Shield size={16} />, label: 'GMP Certified', color: 'bg-blue-500' },
  { icon: <Award size={16} />, label: 'ISO 9001:2015', color: 'bg-accent' },
  { icon: <Microscope size={16} />, label: 'Research-Backed', color: 'bg-emerald-500' },
];

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a1f4e] via-[#17469e] to-[#2c0a0b]" />

      {/* Animated mesh overlay */}
      <div className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `radial-gradient(ellipse at 20% 50%, rgba(239,57,64,0.4) 0%, transparent 60%),
                           radial-gradient(ellipse at 80% 20%, rgba(23,70,158,0.6) 0%, transparent 50%),
                           radial-gradient(ellipse at 60% 80%, rgba(239,57,64,0.2) 0%, transparent 40%)`
        }}
      />

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />

      {/* Floating orbs */}
      <motion.div
        animate={{ y: [-20, 20, -20], rotate: [0, 180, 360] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
        className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full opacity-5 bg-white"
        style={{ filter: 'blur(60px)' }}
      />
      <motion.div
        animate={{ y: [20, -20, 20], x: [-10, 10, -10] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-1/4 left-1/3 w-64 h-64 rounded-full opacity-10 bg-accent"
        style={{ filter: 'blur(80px)' }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              Pakistan's Premier Veterinary Pharmaceutical Company
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.05] mb-6"
            >
              Advancing{' '}
              <span className="italic text-white/90">Animal</span>
              <br />
              <span className="bg-gradient-to-r from-red-300 to-red-400 bg-clip-text text-transparent">
                Health
              </span>{' '}
              Through{' '}
              <br className="hidden lg:block" />
              Science
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-white/70 text-base md:text-lg leading-relaxed mb-8 max-w-lg"
            >
              VETLINE PHARMA delivers cutting-edge veterinary medicines, vaccines, and nutritional solutions for livestock and poultry — trusted by thousands of farmers and veterinarians across Pakistan.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-wrap gap-4 mb-10"
            >
              <Link to="/products">
                <motion.span
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className="bg-white text-primary px-8 py-4 rounded-xl font-bold text-sm tracking-wide hover:bg-gray-50 shadow-2xl hover:shadow-white/20 transition-all cursor-pointer inline-flex items-center gap-2"
                >
                  Explore Products <ArrowRight size={16} />
                </motion.span>
              </Link>
              <Link to="/contact">
                <motion.span
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className="border-2 border-white/40 text-white px-8 py-4 rounded-xl font-bold text-sm tracking-wide hover:border-white hover:bg-white/10 transition-all cursor-pointer inline-flex items-center gap-2"
                >
                  Contact Us
                </motion.span>
              </Link>
            </motion.div>

            {/* Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-wrap gap-3"
            >
              {floatBadges.map((badge, i) => (
                <div key={i} className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/15 text-white/85 text-xs font-medium px-3 py-1.5 rounded-full">
                  <span className={`${badge.color} p-0.5 rounded text-white`}>{badge.icon}</span>
                  {badge.label}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right visual */}
          <div className="relative hidden lg:block">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.3 }}
              className="relative"
            >
              {/* Central circle display */}
              <div className="relative mx-auto w-80 h-80 xl:w-96 xl:h-96">
                {/* Outer ring */}
                <div className="absolute inset-0 rounded-full border-2 border-white/10 animate-spin" style={{ animationDuration: '20s' }}>
                  {[0, 60, 120, 180, 240, 300].map((deg, i) => (
                    <div key={i} className="absolute w-2 h-2 rounded-full bg-accent/60"
                      style={{
                        top: '50%', left: '50%',
                        transform: `rotate(${deg}deg) translateX(155px) translateY(-50%)`
                      }}
                    />
                  ))}
                </div>
                {/* Middle ring */}
                <div className="absolute inset-8 rounded-full border border-white/5" />
                {/* Core */}
                <div className="absolute inset-16 rounded-full bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-sm border border-white/20 flex items-center justify-center shadow-2xl">
                  <div className="text-center">
                    <div className="text-5xl mb-2">🐄</div>
                    <p className="text-white/80 text-xs font-medium">Livestock</p>
                  </div>
                </div>

                {/* Floating product cards */}
                <motion.div
                  animate={{ y: [-8, 8, -8] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -top-4 -right-4 bg-white rounded-2xl px-4 py-3 shadow-2xl"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-base">💉</div>
                    <div>
                      <p className="text-xs font-bold text-gray-900">Vaccines</p>
                      <p className="text-[10px] text-gray-400">12+ formulations</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [8, -8, 8] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                  className="absolute -bottom-4 -left-4 bg-white rounded-2xl px-4 py-3 shadow-2xl"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center text-base">🐔</div>
                    <div>
                      <p className="text-xs font-bold text-gray-900">Poultry</p>
                      <p className="text-[10px] text-gray-400">20+ solutions</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ x: [-8, 8, -8] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                  className="absolute top-1/2 -left-16 -translate-y-1/2 bg-white rounded-2xl px-4 py-3 shadow-2xl"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-base">🌿</div>
                    <div>
                      <p className="text-xs font-bold text-gray-900">Nutrition</p>
                      <p className="text-[10px] text-gray-400">Supplements</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Stats floating */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute -right-4 top-1/2 -translate-y-1/2 flex flex-col gap-3"
            >
              {[
                { value: '500+', label: 'Products' },
                { value: '15+', label: 'Years' },
                { value: '10K+', label: 'Clients' },
              ].map((stat, i) => (
                <div key={i} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-3 text-center min-w-[70px]">
                  <p className="font-display font-bold text-xl text-white">{stat.value}</p>
                  <p className="text-[10px] text-white/60 font-medium">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Mobile stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="lg:hidden mt-8 grid grid-cols-3 gap-4"
        >
          {[
            { value: '500+', label: 'Products' },
            { value: '15+', label: 'Years' },
            { value: '10K+', label: 'Clients' },
          ].map((stat, i) => (
            <div key={i} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 text-center">
              <p className="font-display font-bold text-2xl text-white">{stat.value}</p>
              <p className="text-xs text-white/60 font-medium">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 flex flex-col items-center gap-1"
      >
        <span className="text-[10px] tracking-widest uppercase font-medium">Scroll</span>
        <ChevronDown size={16} />
      </motion.div>
    </section>
  );
};

export default Hero;
