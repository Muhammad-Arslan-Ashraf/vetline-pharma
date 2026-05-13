import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';

const CTA = () => {
  return (
    <section className="py-16 md:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl overflow-hidden"
        >
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#0a1f4e] via-[#17469e] to-[#ef3940]" />
          <div className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `radial-gradient(circle at 70% 50%, rgba(255,255,255,0.3) 0%, transparent 60%)`,
            }}
          />
          {/* Grid pattern */}
          <div className="absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)`,
              backgroundSize: '40px 40px'
            }}
          />

          {/* Floating circles */}
          <div className="absolute -top-10 -right-10 w-72 h-72 rounded-full bg-white/5 border border-white/10" />
          <div className="absolute -bottom-16 -left-16 w-80 h-80 rounded-full bg-white/5 border border-white/10" />

          <div className="relative z-10 px-8 py-14 md:py-16 text-center">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-white/60 mb-4"
            >
              Trusted Across Pakistan
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="font-display text-3xl md:text-5xl font-bold text-white mb-5 leading-tight"
            >
              Ready to Elevate Your
              <br />
              <span className="italic text-white/80">Animal Healthcare?</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-white/70 text-base md:text-lg max-w-xl mx-auto mb-10"
            >
              Connect with our veterinary experts today. Get personalized product recommendations, technical support, and competitive pricing for your livestock and poultry operations.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link to="/products">
                <motion.span
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className="bg-white text-primary px-8 py-4 rounded-xl font-bold text-sm tracking-wide hover:bg-gray-50 shadow-2xl transition-all cursor-pointer inline-flex items-center gap-2"
                >
                  View All Products <ArrowRight size={16} />
                </motion.span>
              </Link>
              <a href="tel:+922134567890">
                <motion.span
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className="border-2 border-white/40 text-white px-8 py-4 rounded-xl font-bold text-sm tracking-wide hover:border-white hover:bg-white/10 transition-all cursor-pointer inline-flex items-center gap-2"
                >
                  <Phone size={15} /> Call Us Now
                </motion.span>
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
