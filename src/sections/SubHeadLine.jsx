import { motion } from "framer-motion";
function SubHeadLine() {
  return (
    <motion.section
      className="w-full py-16 px-6 md:px-12"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <h3 className="text-4xl text-center text-amber-50 font-bold py-14">
        An easy to learn Party card game when you set traps for your friends
      </h3>
    </motion.section>
  );
}

export default SubHeadLine;
