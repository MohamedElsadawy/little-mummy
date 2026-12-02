import Tabs from "../components/ui/Tabs";
import { motion } from "framer-motion";
function GamePlay() {
  return (
    <motion.section
      id="howToPlay"
      className="w-full py-16 px-6 md:px-12"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <h2 className="text-4xl text-center text-gray-800 font-bold">
        Game Play
      </h2>
      <Tabs />
    </motion.section>
  );
}

export default GamePlay;
