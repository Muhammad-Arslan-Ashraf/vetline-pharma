import { motion } from "framer-motion";

export const PrimaryButton = ({
  children,
  onClick,
  className = "",
  type = "button",
  icon,
}) => (
  <motion.button
    type={type}
    onClick={onClick}
    whileHover={{ scale: 1.03 }}
    whileTap={{ scale: 0.97 }}
    className={`bg-primary text-white px-7 py-3.5 rounded-xl font-semibold text-sm tracking-wide transition-all duration-300 hover:bg-primary-950 hover:shadow-[0_6px_30px_rgba(23,70,158,0.35)] inline-flex items-center gap-2 ${className}`}
  >
    {children}
    {icon && <span>{icon}</span>}
  </motion.button>
);
export const AccentButton = ({
  children,
  onClick,
  className = "",
  type = "button",
  icon,
}) => (
  <motion.button
    type={type}
    onClick={onClick}
    whileHover={{ scale: 1.03 }}
    whileTap={{ scale: 0.97 }}
    className={`bg-accent text-white px-7 py-3.5 rounded-xl font-semibold text-sm tracking-wide transition-all duration-300 hover:bg-accent-700 hover:shadow-[0_6px_30px_rgba(239,57,64,0.35)] inline-flex items-center gap-2 ${className}`}
  >
    {children}
    {icon && <span>{icon}</span>}
  </motion.button>
);

export const OutlineButton = ({
  children,
  onClick,
  className = "",
  type = "button",
  icon,
  light = false,
}) => (
  <motion.button
    type={type}
    onClick={onClick}
    whileHover={{ scale: 1.03 }}
    whileTap={{ scale: 0.97 }}
    className={`border-2 px-7 py-3.5 rounded-xl font-semibold text-sm tracking-wide transition-all duration-300 inline-flex items-center gap-2 ${
      light
        ? "border-white text-white hover:bg-white hover:text-primary"
        : "border-primary text-primary hover:bg-primary hover:text-white"
    } ${className}`}
  >
    {children}
    {icon && <span>{icon}</span>}
  </motion.button>
);
