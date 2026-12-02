// HeroSlide.jsx
import { motion } from "framer-motion";
import Button from "./Button";

export default function HeroSlide({ title, text, img, bg, isActive }) {
  return (
    <div
      className={`w-full h-full flex flex-col md:flex-row items-center justify-center bg-gradient-to-r ${bg}`}
    >
      {/* Image Section */}
      <div className="flex-1 flex justify-center items-center md:order-2">
        <motion.img
          src={img}
          alt={title}
          className="max-h-[200px] sm:max-h-[280px] md:max-h-[400px] object-contain"
          initial={{ opacity: 0, y: -20 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          transition={{ duration: 0.6 }}
        />
      </div>

      {/* Text Section */}
      <div className="flex-1 flex flex-col justify-center items-center md:items-start text-white px-4 sm:px-6 md:px-12">
        <motion.h1
          initial={{ opacity: 0, x: -30 }}
          animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
          transition={{ duration: 0.7 }}
          className="text-lg sm:text-2xl md:text-5xl font-bold mb-3"
        >
          {title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, x: -30 }}
          animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
          transition={{ duration: 0.9 }}
          className="text-sm sm:text-base md:text-lg mb-4 max-w-md text-center md:text-left"
        >
          {text}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7 }}
        >
          <Button
            href="#subscribe"
            className="px-4 cursor-pointer py-2 text-sm sm:px-6 sm:py-3 sm:text-lg rounded-full shadow-md"
          >
            Subscribe Now
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
