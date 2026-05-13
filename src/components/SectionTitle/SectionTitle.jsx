import { motion } from 'framer-motion';

const SectionTitle = ({ label, title, highlight, subtitle, center = true, light = false }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`mb-12 md:mb-16 ${center ? 'text-center' : ''}`}
    >
      {label && (
        <span className={`inline-block text-xs font-semibold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-4 ${
          light ? 'bg-white/20 text-white' : 'bg-primary/10 text-primary'
        }`}>
          {label}
        </span>
      )}
      <h2 className={`font-display text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4 ${
        light ? 'text-white' : 'text-gray-900'
      }`}>
        {title}{' '}
        {highlight && (
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            {highlight}
          </span>
        )}
      </h2>
      {subtitle && (
        <p className={`text-base md:text-lg max-w-2xl leading-relaxed ${
          center ? 'mx-auto' : ''
        } ${light ? 'text-white/80' : 'text-gray-500'}`}>
          {subtitle}
        </p>
      )}
      <div className={`mt-5 ${center ? 'flex justify-center' : ''}`}>
        <div className="h-1 w-16 rounded-full bg-gradient-to-r from-primary to-accent" />
      </div>
    </motion.div>
  );
};

export default SectionTitle;
