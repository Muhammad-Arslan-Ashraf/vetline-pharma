import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, ArrowRight, Send } from 'lucide-react';
import { useState } from 'react';
import { FacebookIcon, TwitterIcon, LinkedinIcon, InstagramIcon } from '../Shared/SocialIcons';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) { setSubscribed(true); setEmail(''); setTimeout(() => setSubscribed(false), 3000); }
  };

  const quickLinks = [
    { label: 'Home', path: '/' },
    { label: 'Products', path: '/products' },
    { label: 'About Us', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ];

  const categories = [
    'Vaccines', 'Milk Powder', 'Feed Supplements', 'Veterinary Medicines',
    'Immune Support', 'Growth Products', 'Nutritional Products'
  ];

  const socials = [
    { icon: <FacebookIcon size={16} />, href: '#', label: 'Facebook' },
    { icon: <TwitterIcon size={16} />, href: '#', label: 'Twitter' },
    { icon: <LinkedinIcon size={16} />, href: '#', label: 'LinkedIn' },
    { icon: <InstagramIcon size={16} />, href: '#', label: 'Instagram' },
  ];

  return (
    <footer className="bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-5 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-sm font-display">VP</span>
              </div>
              <div>
                <p className="font-display font-bold text-base leading-tight text-white">VETLINE PHARMA</p>
                <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-accent/80">Veterinary Pharmaceutical</p>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Pakistan's trusted veterinary pharmaceutical company delivering premium livestock and poultry healthcare solutions since 2008.
            </p>
            <div className="flex gap-2">
              {socials.map((s, i) => (
                <motion.a
                  key={i}
                  href={s.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg bg-white/5 hover:bg-primary flex items-center justify-center text-gray-400 hover:text-white transition-all"
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-widest text-white/40 mb-5">Quick Links</h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-gray-400 hover:text-white text-sm flex items-center gap-2 group transition-colors">
                    <ArrowRight size={12} className="text-accent/50 group-hover:text-accent transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-widest text-white/40 mb-5">Products</h3>
            <ul className="space-y-2.5">
              {categories.map((cat) => (
                <li key={cat}>
                  <Link to="/products" className="text-gray-400 hover:text-white text-sm flex items-center gap-2 group transition-colors">
                    <ArrowRight size={12} className="text-accent/50 group-hover:text-accent transition-colors" />
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-widest text-white/40 mb-5">Contact</h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-2.5 text-sm text-gray-400">
                <Phone size={14} className="text-primary mt-0.5 shrink-0" />
                <span>+92-21-345-6789<br />+92-300-123-4567</span>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-gray-400">
                <Mail size={14} className="text-primary mt-0.5 shrink-0" />
                <span>info@vetlinepharma.com<br />support@vetlinepharma.com</span>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-gray-400">
                <MapPin size={14} className="text-primary mt-0.5 shrink-0" />
                <span>Plot 45, Korangi Industrial Area<br />Karachi, Pakistan</span>
              </li>
            </ul>

            <div>
              <p className="text-sm font-semibold text-white mb-2">Newsletter</p>
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="flex-1 min-w-0 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-xs placeholder-gray-500 focus:outline-none focus:border-primary transition-colors"
                />
                <button type="submit" className="w-9 h-9 rounded-lg bg-primary hover:bg-primary-950 flex items-center justify-center text-white transition-colors shrink-0">
                  {subscribed ? '✓' : <Send size={13} />}
                </button>
              </form>
              {subscribed && <p className="text-xs text-green-400 mt-1.5">Successfully subscribed!</p>}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} VETLINE PHARMA. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {['Privacy Policy', 'Terms of Service', 'Sitemap'].map((item) => (
              <a key={item} href="#" className="text-gray-500 hover:text-gray-300 text-xs transition-colors">{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
