import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Shield, Award, Truck, Microscope, HeartPulse, Users, TrendingUp, Leaf } from 'lucide-react';
import Hero from '../components/Hero/Hero';
import SectionTitle from '../components/SectionTitle/SectionTitle';
import ProductCard from '../components/ProductCard/ProductCard';
import ProductModal from '../components/ProductModal/ProductModal';
import Testimonials from '../components/Testimonials/Testimonials';
import CTA from '../components/CTA/CTA';
import { featuredProducts } from '../data/products';

const whyCards = [
  { icon: <Shield size={22} />, title: 'Trusted Veterinary Solutions', desc: 'Rigorously tested and certified formulations trusted by veterinarians across Pakistan for over 15 years.' },
  { icon: <Award size={22} />, title: 'Premium Quality Products', desc: 'GMP-certified manufacturing with ISO 9001:2015 accreditation, ensuring pharmaceutical-grade purity.' },
  { icon: <Microscope size={22} />, title: 'Scientific Innovation', desc: 'R&D-driven product development backed by in-house veterinary scientists and international research.' },
  { icon: <Truck size={22} />, title: 'Fast Distribution', desc: 'Nationwide cold-chain logistics network for timely delivery of temperature-sensitive products.' },
  { icon: <HeartPulse size={22} />, title: 'Animal Welfare First', desc: 'All products designed with animal welfare principles, minimizing stress and improving clinical outcomes.' },
  { icon: <Users size={22} />, title: '24/7 Customer Support', desc: 'Dedicated veterinary helpline and field technical support team available round the clock.' },
];

const stats = [
  { value: '500+', label: 'Products in Portfolio', icon: <Leaf size={20} /> },
  { value: '15+', label: 'Years of Excellence', icon: <Award size={20} /> },
  { value: '10,000+', label: 'Satisfied Clients', icon: <Users size={20} /> },
  { value: '50+', label: 'Distribution Partners', icon: <Truck size={20} /> },
];

const categories = [
  {
    type: 'livestock',
    emoji: '🐄',
    title: 'Livestock',
    subtitle: 'Cattle, Buffalo & Small Ruminants',
    desc: 'Comprehensive healthcare solutions for dairy and beef cattle, buffaloes, sheep, and goats — from vaccines to nutritional supplements.',
    items: ['Vaccines', 'Milk Powder', 'Feed Supplements', 'Minerals', 'Medicines'],
    color: 'from-primary/10 to-primary/5',
    borderColor: 'border-primary/20',
    badgeColor: 'bg-primary text-white',
  },
  {
    type: 'poultry',
    emoji: '🐔',
    title: 'Poultry',
    subtitle: 'Broilers, Layers & Breeders',
    desc: 'Advanced poultry health management products including vaccines, growth boosters, immune support, and specialized feed additives.',
    items: ['Vaccines', 'Growth Boosters', 'Feed Additives', 'Immune Support', 'Medicines'],
    color: 'from-accent/10 to-accent/5',
    borderColor: 'border-accent/20',
    badgeColor: 'bg-accent text-white',
  },
];

const Home = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <main>
      <Hero />

      {/* About Preview */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full bg-primary/10 text-primary mb-4">About VETLINE PHARMA</span>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
                Pakistan's Most Trusted{' '}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Veterinary Brand
                </span>
              </h2>
              <p className="text-gray-500 text-base leading-relaxed mb-5">
                Founded in 2008, VETLINE PHARMA has grown from a regional distributor to Pakistan's leading veterinary pharmaceutical manufacturer. Our state-of-the-art GMP facility in Karachi produces over 500 registered products serving livestock farmers and poultry producers nationwide.
              </p>
              <p className="text-gray-500 text-base leading-relaxed mb-8">
                We combine international scientific standards with deep local market knowledge, delivering products that are both clinically effective and economically accessible for Pakistani farmers.
              </p>
              <div className="space-y-3 mb-8">
                {['GMP-Certified Manufacturing Facility', 'Registered with Drug Regulatory Authority Pakistan', 'ISO 9001:2015 Quality Management System', 'Nationwide Cold Chain Distribution'].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle size={16} className="text-primary shrink-0" />
                    <span className="text-sm text-gray-600">{item}</span>
                  </div>
                ))}
              </div>
              <Link to="/about">
                <motion.span
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 bg-primary text-white px-7 py-3.5 rounded-xl font-semibold text-sm hover:bg-primary-950 hover:shadow-[0_6px_30px_rgba(23,70,158,0.3)] transition-all cursor-pointer"
                >
                  Learn More <ArrowRight size={16} />
                </motion.span>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className={`rounded-2xl p-6 ${i % 2 === 0 ? 'bg-primary text-white' : 'bg-gradient-to-br from-slate-50 to-white border border-gray-100 shadow-sm'}`}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${i % 2 === 0 ? 'bg-white/20 text-white' : 'bg-primary/10 text-primary'}`}>
                      {stat.icon}
                    </div>
                    <p className={`font-display font-bold text-3xl mb-1 ${i % 2 === 0 ? 'text-white' : 'text-gray-900'}`}>{stat.value}</p>
                    <p className={`text-sm font-medium ${i % 2 === 0 ? 'text-white/70' : 'text-gray-500'}`}>{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            label="Our Expertise"
            title="Two Specialized"
            highlight="Product Lines"
            subtitle="Dedicated pharmaceutical solutions for every segment of the animal agriculture industry."
          />
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.type}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className={`group relative bg-gradient-to-br ${cat.color} border ${cat.borderColor} rounded-3xl p-8 md:p-10 hover:shadow-[0_12px_50px_rgba(23,70,158,0.1)] transition-all duration-300 overflow-hidden`}
              >
                <div className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-white/30 transition-transform duration-500 group-hover:scale-150" />
                <div className="relative z-10">
                  <div className="text-6xl mb-5">{cat.emoji}</div>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${cat.badgeColor} mb-3 inline-block`}>{cat.subtitle}</span>
                  <h3 className="font-display text-3xl font-bold text-gray-900 mb-3">{cat.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-5">{cat.desc}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {cat.items.map((item) => (
                      <span key={item} className="text-xs font-medium bg-white/70 text-gray-700 px-3 py-1 rounded-full border border-white/50">{item}</span>
                    ))}
                  </div>
                  <Link to={`/products?type=${cat.type}`}>
                    <motion.span
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      className="inline-flex items-center gap-2 bg-white text-primary px-5 py-2.5 rounded-xl font-semibold text-sm shadow-sm hover:shadow-md transition-all cursor-pointer border border-white"
                    >
                      Explore {cat.title} Products <ArrowRight size={14} />
                    </motion.span>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            label="Featured Products"
            title="Our Most Popular"
            highlight="Solutions"
            subtitle="Rigorously tested, clinically proven pharmaceutical products trusted by veterinary professionals nationwide."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} onViewDetails={setSelectedProduct} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/products">
              <motion.span
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 border-2 border-primary text-primary px-8 py-3.5 rounded-xl font-bold text-sm hover:bg-primary hover:text-white transition-all cursor-pointer"
              >
                View All Products <ArrowRight size={15} />
              </motion.span>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            label="Why VETLINE"
            title="Why Choose"
            highlight="Us?"
            subtitle="We combine pharmaceutical expertise, quality assurance, and local market knowledge to deliver unmatched veterinary solutions."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyCards.map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group bg-white rounded-2xl p-6 md:p-7 border border-gray-100 hover:border-primary/20 hover:shadow-[0_8px_40px_rgba(23,70,158,0.1)] transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary/15 to-primary/5 flex items-center justify-center text-primary mb-5 group-hover:from-primary group-hover:to-primary-950 group-hover:text-white transition-all duration-300">
                  {card.icon}
                </div>
                <h3 className="font-display font-bold text-gray-900 text-lg mb-3">{card.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="py-12 bg-gradient-to-r from-primary via-primary-950 to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              { value: '500+', label: 'Registered Products', icon: '💊' },
              { value: '15+', label: 'Years in Market', icon: '🏆' },
              { value: '10,000+', label: 'Active Clients', icon: '👥' },
              { value: '100%', label: 'GMP Compliant', icon: '✅' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl mb-2">{stat.icon}</div>
                <p className="font-display font-bold text-3xl md:text-4xl text-white mb-1">{stat.value}</p>
                <p className="text-white/60 text-xs md:text-sm font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />
      <CTA />

      {/* Newsletter */}
      <section className="py-14 bg-white border-t border-gray-100">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="font-display text-2xl md:text-3xl font-bold text-gray-900 mb-3">Stay Updated</h3>
            <p className="text-gray-500 text-sm mb-7">Subscribe to receive product updates, veterinary insights, and seasonal healthcare guidelines.</p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input type="email" placeholder="Enter your email address" className="flex-1 px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all" />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="bg-primary text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-primary-950 transition-colors whitespace-nowrap"
              >
                Subscribe
              </motion.button>
            </form>
          </motion.div>
        </div>
      </section>

      {selectedProduct && <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />}
    </main>
  );
};

export default Home;
