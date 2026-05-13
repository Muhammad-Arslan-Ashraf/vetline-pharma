import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import ContactForm from '../components/ContactForm/ContactForm';
import { FacebookIcon, TwitterIcon, LinkedinIcon, InstagramIcon } from '../components/Shared/SocialIcons';

const contactInfo = [
  {
    icon: <Phone size={20} />,
    title: 'Phone Numbers',
    lines: ['+92-21-345-6789', '+92-300-123-4567', '+92-42-876-5432'],
    color: 'primary',
  },
  {
    icon: <Mail size={20} />,
    title: 'Email Addresses',
    lines: ['info@vetlinepharma.com', 'support@vetlinepharma.com', 'orders@vetlinepharma.com'],
    color: 'accent',
  },
  {
    icon: <MapPin size={20} />,
    title: 'Office Address',
    lines: ['Plot 45, Korangi Industrial Area', 'Near KIA Road, Karachi', 'Sindh, Pakistan — 74900'],
    color: 'emerald',
  },
  {
    icon: <Clock size={20} />,
    title: 'Working Hours',
    lines: ['Monday – Saturday', '9:00 AM – 6:00 PM', 'Emergency: 24/7 Hotline'],
    color: 'amber',
  },
];

const colorMap = {
  primary: { bg: 'bg-primary/10', text: 'text-primary', border: 'border-primary/20' },
  accent: { bg: 'bg-accent/10', text: 'text-accent', border: 'border-accent/20' },
  emerald: { bg: 'bg-emerald-50', text: 'text-emerald-600', border: 'border-emerald-200' },
  amber: { bg: 'bg-amber-50', text: 'text-amber-600', border: 'border-amber-200' },
};

const socials = [
  { icon: <FacebookIcon size={18} />, label: 'Facebook', href: '#', hover: 'hover:bg-blue-600' },
  { icon: <TwitterIcon size={18} />, label: 'Twitter', href: '#', hover: 'hover:bg-sky-500' },
  { icon: <LinkedinIcon size={18} />, label: 'LinkedIn', href: '#', hover: 'hover:bg-blue-700' },
  { icon: <InstagramIcon size={18} />, label: 'Instagram', href: '#', hover: 'hover:bg-pink-600' },
];

const Contact = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <main className="min-h-screen">
      {/* Header */}
      <section className="relative pt-28 pb-16 overflow-hidden bg-gradient-to-br from-[#0a1f4e] via-[#17469e] to-[#1a2d6e]">
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: `linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)`, backgroundSize: '50px 50px' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/80 mb-4">Get In Touch</span>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">
              Contact{' '}
              <span className="italic text-white/80">VETLINE</span>
              <br />PHARMA
            </h1>
            <p className="text-white/70 text-base md:text-lg max-w-xl mx-auto">
              Our veterinary experts and support team are ready to assist you with product inquiries, technical questions, and business partnerships.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 md:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {contactInfo.map((info, i) => {
              const c = colorMap[info.color];
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`bg-white rounded-2xl p-6 border ${c.border} hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all`}
                >
                  <div className={`w-11 h-11 rounded-xl ${c.bg} ${c.text} flex items-center justify-center mb-4`}>
                    {info.icon}
                  </div>
                  <h3 className="font-bold text-gray-900 text-sm mb-3">{info.title}</h3>
                  {info.lines.map((line, j) => (
                    <p key={j} className="text-gray-500 text-sm leading-relaxed">{line}</p>
                  ))}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main content: Form + Map */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-8">
                <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full bg-primary/10 text-primary mb-3">Send a Message</span>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                  How Can We{' '}
                  <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Help You?</span>
                </h2>
                <p className="text-gray-500 text-sm leading-relaxed">Fill out the form and our team will respond within 24 business hours. For urgent inquiries, please call our direct line.</p>
              </div>
              <ContactForm />
            </motion.div>

            {/* Map + Social */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              {/* Map placeholder */}
              <div className="rounded-3xl overflow-hidden border border-gray-100 shadow-sm h-72 bg-gradient-to-br from-slate-100 to-blue-50 relative">
                <div className="absolute inset-0"
                  style={{ backgroundImage: `radial-gradient(circle, #17469e22 1px, transparent 1px)`, backgroundSize: '20px 20px' }} />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                  <div className="w-14 h-14 rounded-2xl bg-white shadow-md flex items-center justify-center mb-4">
                    <MapPin size={24} className="text-accent" />
                  </div>
                  <p className="font-bold text-gray-800 mb-1">VETLINE PHARMA HQ</p>
                  <p className="text-sm text-gray-500 mb-4">Plot 45, Korangi Industrial Area, Karachi</p>
                  <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer"
                    className="bg-primary text-white px-5 py-2 rounded-xl text-sm font-semibold hover:bg-primary-950 transition-colors">
                    Open in Google Maps
                  </a>
                </div>
              </div>

              {/* Company info card */}
              <div className="bg-gradient-to-br from-primary to-primary-950 rounded-2xl p-6 text-white">
                <h3 className="font-bold text-lg mb-1">VETLINE PHARMA</h3>
                <p className="text-white/60 text-xs uppercase tracking-widest font-semibold mb-4">Veterinary Pharmaceutical</p>
                <p className="text-white/75 text-sm leading-relaxed mb-5">
                  Pakistan's leading veterinary pharmaceutical company with 15+ years of delivering premium animal healthcare solutions nationwide.
                </p>
                <div className="flex gap-2">
                  {socials.map((s, i) => (
                    <motion.a key={i} href={s.href} whileHover={{ scale: 1.1, y: -2 }} whileTap={{ scale: 0.95 }}
                      aria-label={s.label}
                      className={`w-9 h-9 rounded-lg bg-white/10 ${s.hover} flex items-center justify-center text-white transition-all`}>
                      {s.icon}
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* Regional Offices */}
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                <h3 className="font-bold text-gray-400 mb-4 text-xs uppercase tracking-widest">Regional Offices</h3>
                <div className="space-y-3">
                  {[
                    { city: 'Lahore', address: '124 Gulberg III, Main Boulevard' },
                    { city: 'Islamabad', address: 'F-7 Markaz, Islamabad' },
                    { city: 'Faisalabad', address: 'Peoples Colony, D-Ground' },
                    { city: 'Multan', address: 'Gulgasht Colony, Sector B' },
                  ].map((office, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-md bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                        <MapPin size={12} className="text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-800">{office.city}</p>
                        <p className="text-xs text-gray-400">{office.address}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
