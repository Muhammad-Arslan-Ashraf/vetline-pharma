import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { testimonials } from '../../data/testimonials';
import SectionTitle from '../SectionTitle/SectionTitle';

const TestimonialCard = ({ testimonial }) => (
  <div className="bg-white rounded-2xl p-6 md:p-8 shadow-[0_4px_30px_rgba(0,0,0,0.06)] border border-gray-100 h-full flex flex-col">
    <Quote size={32} className="text-primary/15 mb-4 shrink-0" />
    <p className="text-gray-600 text-sm md:text-base leading-relaxed flex-1 mb-6">
      "{testimonial.text}"
    </p>
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-sm shrink-0">
        {testimonial.initials}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-bold text-gray-900 text-sm">{testimonial.name}</p>
        <p className="text-xs text-gray-500 truncate">{testimonial.role}</p>
        <p className="text-xs font-medium text-primary truncate">{testimonial.company}</p>
      </div>
      <div className="flex gap-0.5 shrink-0">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} size={12} className="text-amber-400 fill-amber-400" />
        ))}
      </div>
    </div>
  </div>
);

const Testimonials = () => {
  const [active, setActive] = useState(0);
  const total = testimonials.length;

  const prev = () => setActive((a) => (a - 1 + total) % total);
  const next = () => setActive((a) => (a + 1) % total);

  // Show 1 on mobile, 2 on tablet, 3 on desktop
  const getVisible = () => {
    return [
      testimonials[active % total],
      testimonials[(active + 1) % total],
      testimonials[(active + 2) % total],
    ];
  };

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-slate-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          label="Client Testimonials"
          title="Trusted by Veterinary"
          highlight="Professionals"
          subtitle="Hear from the farmers, veterinarians, and farm managers who rely on VETLINE PHARMA every day."
        />

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {getVisible().map((t, i) => (
            <motion.div
              key={`${active}-${i}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className={i === 2 ? 'hidden lg:block' : i === 1 ? 'hidden md:block' : ''}
            >
              <TestimonialCard testimonial={t} />
            </motion.div>
          ))}
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-400 hover:border-primary hover:text-primary transition-colors"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`h-2 rounded-full transition-all duration-300 ${i === active ? 'w-6 bg-primary' : 'w-2 bg-gray-200 hover:bg-gray-300'}`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="w-10 h-10 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-400 hover:border-primary hover:text-primary transition-colors"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
