import { motion, AnimatePresence } from 'framer-motion';
import { X, FlaskConical, Thermometer, Tag, Info, Package } from 'lucide-react';
import { useEffect } from 'react';

const badgeColors = {
  Bestseller: 'bg-accent text-white',
  Premium: 'bg-primary text-white',
  New: 'bg-emerald-500 text-white',
  RX: 'bg-amber-500 text-white',
};

const ProductModal = ({ product, onClose }) => {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const handleKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKey);
    };
  }, [onClose]);

  if (!product) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', damping: 30, stiffness: 400 }}
          className="relative bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden z-10"
        >
          {/* Header gradient */}
          <div className="relative p-8 pb-6" style={{ background: `linear-gradient(135deg, ${product.color}18, ${product.color}06)` }}>
            <button
              onClick={onClose}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/80 hover:bg-white flex items-center justify-center text-gray-500 hover:text-gray-800 transition-colors shadow-sm"
            >
              <X size={16} />
            </button>

            <div className="flex items-start gap-4">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-md shrink-0"
                style={{ background: `linear-gradient(135deg, ${product.color}20, ${product.color}08)` }}
              >
                {product.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="flex items-center gap-1 text-xs font-medium text-gray-400 uppercase tracking-wide">
                    <Tag size={10} /> {product.category}
                  </span>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full capitalize ${
                    product.type === 'livestock' ? 'bg-blue-50 text-blue-600' : 'bg-orange-50 text-orange-600'
                  }`}>
                    {product.type}
                  </span>
                  {product.badge && (
                    <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${badgeColors[product.badge]}`}>
                      {product.badge}
                    </span>
                  )}
                </div>
                <h2 className="font-display font-bold text-xl text-gray-900 leading-tight">{product.name}</h2>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="px-8 pb-8 space-y-5">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">
                <Info size={12} /> Description
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">{product.details}</p>
            </div>

            <div className="grid grid-cols-1 gap-3">
              <div className="bg-blue-50 rounded-xl p-4 flex items-start gap-3">
                <FlaskConical size={16} className="text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-bold text-primary mb-0.5 uppercase tracking-wide">Dosage & Administration</p>
                  <p className="text-sm text-gray-700">{product.dosage}</p>
                </div>
              </div>
              <div className="bg-red-50 rounded-xl p-4 flex items-start gap-3">
                <Thermometer size={16} className="text-accent mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-bold text-accent mb-0.5 uppercase tracking-wide">Storage Conditions</p>
                  <p className="text-sm text-gray-700">{product.storage}</p>
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 bg-primary text-white py-3 rounded-xl font-semibold text-sm hover:bg-primary-950 transition-colors flex items-center justify-center gap-2"
              >
                <Package size={15} /> Inquire Now
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onClose}
                className="px-5 py-3 rounded-xl border-2 border-gray-200 text-gray-600 font-semibold text-sm hover:border-gray-300 hover:bg-gray-50 transition-colors"
              >
                Close
              </motion.button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ProductModal;
