import { motion } from "framer-motion";

export default function Button({
  children,
  className = "",
  onClick,
  type = "button",
  href,
  target,
}) {
  const baseClasses =
    "bg-[#FABC3F]  text-black font-semibold px-6 py-3 rounded-full shadow-md hover:bg-[#e0a832] transition-colors";

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`${baseClasses} ${className}`}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${baseClasses} ${className}`}
    >
      {children}
    </motion.button>
  );
}
