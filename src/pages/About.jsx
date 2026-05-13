import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Heart, Award, Microscope, Shield, Users, TrendingUp, Leaf, Globe } from 'lucide-react';
import SectionTitle from '../components/SectionTitle/SectionTitle';
import CTA from '../components/CTA/CTA';

const values = [
  { icon: <Shield size={20} />, title: 'Quality Integrity', desc: 'Uncompromising pharmaceutical standards in every product we manufacture.' },
  { icon: <Heart size={20} />, title: 'Animal Welfare', desc: 'Every formulation designed with the wellbeing of animals as the primary goal.' },
  { icon: <Microscope size={20} />, title: 'Scientific Excellence', desc: 'Evidence-based product development guided by veterinary science and innovation.' },
  { icon: <Globe size={20} />, title: 'Sustainability', desc: 'Responsible manufacturing that protects Pakistan\'s agriculture and environment.' },
  { icon: <Users size={20} />, title: 'Farmer Partnership', desc: 'Deep commitment to supporting the livelihoods of Pakistani livestock farmers.' },
  { icon: <TrendingUp size={20} />, title: 'Continuous Improvement', desc: 'Relentlessly improving our products, processes, and services year after year.' },
];

const team = [
  { name: 'Dr. Khalid Mahmood', role: 'Chief Executive Officer', dept: 'Leadership', initials: 'KM', color: 'from-primary to-primary-950' },
  { name: 'Dr. Sadia Farooq', role: 'Head of R&D', dept: 'Research', initials: 'SF', color: 'from-accent to-red-700' },
  { name: 'Muhammad Asim', role: 'Director Operations', dept: 'Operations', initials: 'MA', color: 'from-emerald-600 to-teal-700' },
  { name: 'Dr. Nadia Akhtar', role: 'Chief Veterinary Officer', dept: 'Veterinary', initials: 'NA', color: 'from-violet-600 to-purple-800' },
];

const milestones = [
  { year: '2008', title: 'Company Founded', desc: 'VETLINE PHARMA established in Karachi with a vision to transform Pakistan\'s veterinary pharmaceutical sector.' },
  { year: '2012', title: 'GMP Certification', desc: 'Achieved Good Manufacturing Practice certification, setting the standard for quality in Pakistan.' },
  { year: '2016', title: 'ISO 9001:2015', desc: 'Received international quality management accreditation, expanding export capabilities.' },
  { year: '2019', title: 'National Expansion', desc: 'Launched nationwide distribution network with 50+ regional partners across all provinces.' },
  { year: '2022', title: '500+ Products', desc: 'Crossed the milestone of 500 registered veterinary pharmaceutical products in our portfolio.' },
  { year: '2024', title: 'R&D Center Launch', desc: 'Opened state-of-the-art research and development facility in Lahore Science Park.' },
];

const About = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <main className="min-h-screen">
      {/* Header */}
      <section className="relative pt-28 pb-20 overflow-hidden bg-gradient-to-br from-[#0a1f4e] via-[#17469e] to-[#1a2d6e]">
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: `linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)`, backgroundSize: '50px 50px' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/80 mb-5">Who We Are</span>
              <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-5 leading-tight">
                Pakistan's Pioneer in{' '}
                <span className="italic text-white/80">Veterinary</span>
                <br />Pharmaceuticals
              </h1>
              <p className="text-white/70 text-base md:text-lg leading-relaxed max-w-2xl">
                For over 15 years, VETLINE PHARMA has been advancing animal health across Pakistan through science-driven pharmaceutical solutions that empower farmers and protect livestock.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: <Target size={28} />,
                label: 'Our Mission',
                title: 'Advancing Animal Health Through Science',
                desc: 'To develop, manufacture, and deliver the highest quality veterinary pharmaceutical products that improve animal health, enhance farm productivity, and support the livelihoods of Pakistani livestock farmers through innovation, integrity, and excellence.',
                color: 'primary',
              },
              {
                icon: <Eye size={28} />,
                label: 'Our Vision',
                title: 'Leading Veterinary Pharma in South Asia',
                desc: 'To become South Asia\'s most trusted veterinary pharmaceutical company by 2030 — recognized globally for scientific innovation, product quality, and our commitment to sustainable animal agriculture that feeds nations.',
                color: 'accent',
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className={`rounded-3xl p-8 md:p-10 ${item.color === 'primary' ? 'bg-primary text-white' : 'bg-gradient-to-br from-slate-50 to-white border border-gray-100'}`}
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 ${item.color === 'primary' ? 'bg-white/20 text-white' : 'bg-accent/10 text-accent'}`}>
                  {item.icon}
                </div>
                <span className={`text-xs font-bold tracking-widest uppercase ${item.color === 'primary' ? 'text-white/60' : 'text-accent'}`}>{item.label}</span>
                <h2 className={`font-display text-2xl md:text-3xl font-bold mt-2 mb-4 leading-tight ${item.color === 'primary' ? 'text-white' : 'text-gray-900'}`}>{item.title}</h2>
                <p className={`leading-relaxed text-sm md:text-base ${item.color === 'primary' ? 'text-white/75' : 'text-gray-500'}`}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-slate-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: '15+', label: 'Years of Excellence', icon: <Award size={20} /> },
              { value: '500+', label: 'Registered Products', icon: <Leaf size={20} /> },
              { value: '10,000+', label: 'Satisfied Clients', icon: <Users size={20} /> },
              { value: '50+', label: 'Distribution Points', icon: <Globe size={20} /> },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 text-center border border-gray-100 shadow-sm"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-3">{stat.icon}</div>
                <p className="font-display font-bold text-3xl text-gray-900 mb-1">{stat.value}</p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle label="Our Core Values" title="What Drives" highlight="Everything We Do" subtitle="Our values are not just words — they are the foundation of every product decision, every partnership, and every innovation at VETLINE PHARMA." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group bg-white border border-gray-100 hover:border-primary/20 rounded-2xl p-6 hover:shadow-[0_8px_30px_rgba(23,70,158,0.08)] transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  {v.icon}
                </div>
                <h3 className="font-display font-bold text-gray-900 text-lg mb-2">{v.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle label="Our Journey" title="Milestones That" highlight="Define Us" subtitle="A 15-year journey of growth, innovation, and unwavering commitment to veterinary excellence." />
          <div className="space-y-6">
            {milestones.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-5 items-start"
              >
                <div className="shrink-0 w-16 text-right">
                  <span className="font-display font-bold text-primary text-lg">{m.year}</span>
                </div>
                <div className="shrink-0 flex flex-col items-center">
                  <div className="w-4 h-4 rounded-full bg-gradient-to-br from-primary to-accent mt-1" />
                  {i < milestones.length - 1 && <div className="w-0.5 h-12 bg-gradient-to-b from-primary/30 to-transparent mt-1" />}
                </div>
                <div className="flex-1 pb-4">
                  <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                    <h3 className="font-bold text-gray-900 mb-1">{m.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{m.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle label="Leadership Team" title="The Experts" highlight="Behind VETLINE" subtitle="Our leadership team brings decades of veterinary pharmaceutical expertise, scientific rigor, and operational excellence." />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${member.color} flex items-center justify-center text-white font-display font-bold text-xl mx-auto mb-4 shadow-lg`}>
                  {member.initials}
                </div>
                <p className="font-bold text-gray-900 text-sm mb-0.5">{member.name}</p>
                <p className="text-xs text-primary font-medium mb-0.5">{member.role}</p>
                <p className="text-xs text-gray-400">{member.dept}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </main>
  );
};

export default About;
