import { motion } from 'framer-motion';
import { Eye, Tag, FlaskConical } from 'lucide-react';

const badgeColors = {
  Bestseller: 'bg-accent/10 text-accent border-accent/20',
  Premium: 'bg-primary/10 text-primary border-primary/20',
  New: 'bg-emerald-50 text-emerald-600 border-emerald-200',
  RX: 'bg-amber-50 text-amber-600 border-amber-200',
};

const ProductCard = ({ product, onViewDetails, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group relative bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-[0_12px_40px_rgba(23,70,158,0.12)] hover:border-primary/20 transition-all duration-300"
    >
      {/* Color accent line */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Icon area */}
      <div className="relative p-6 pb-4">
        <div className="flex items-start justify-between">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-sm border border-gray-50 bg-gradient-to-br"
            style={{ background: `linear-gradient(135deg, ${product.color}15, ${product.color}05)` }}
          >
            {product.icon}
          </div>
          {product.badge && (
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${badgeColors[product.badge] || badgeColors.Premium}`}>
              {product.badge}
            </span>
          )}
        </div>

        <div className="mt-4">
          <div className="flex items-center gap-1.5 mb-2">
            <Tag size={11} className="text-gray-400" />
            <span className="text-xs font-medium text-gray-400 uppercase tracking-wide">{product.category}</span>
          </div>
          <h3 className="font-display font-bold text-gray-900 text-lg leading-tight mb-2 group-hover:text-primary transition-colors duration-200">
            {product.name}
          </h3>
          <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">
            {product.description}
          </p>
        </div>
      </div>

      {/* Dosage snippet */}
      <div className="mx-6 mb-4 px-3 py-2 bg-gray-50 rounded-lg flex items-center gap-2">
        <FlaskConical size={12} className="text-primary shrink-0" />
        <p className="text-xs text-gray-500 truncate">{product.dosage}</p>
      </div>

      {/* CTA */}
      <div className="px-6 pb-6">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onViewDetails(product)}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border-2 border-primary/20 text-primary text-sm font-semibold hover:bg-primary hover:text-white hover:border-primary transition-all duration-200"
        >
          <Eye size={15} />
          View Details
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
