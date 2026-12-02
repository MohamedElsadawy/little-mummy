import { motion } from "framer-motion";

export default function AboutSection({ type = "video", src }) {
  return (
    <section
      id="about"
      className="w-full text-gray-50 py-16 px-6 md:px-12 lg:px-20"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10">
        {/* Left Side (Video / Image) */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="w-full flex justify-center"
        >
          {type === "video" ? (
            <div className="w-full aspect-video rounded-2xl overflow-hidden shadow-lg">
              <iframe
                className="w-full h-full"
                src={src || "https://www.youtube.com/embed/dQw4w9WgXcQ"}
                title="About Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          ) : (
            <img
              src={src || "https://via.placeholder.com/600x400"}
              alt="About"
              className="w-full h-auto rounded-2xl shadow-lg object-cover"
            />
          )}
        </motion.div>

        {/* Right Side (Text) */}
        <motion.div
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center md:text-left"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-stone-400 mb-4">
            About Our Game
          </h2>
          <p className="text-gray-200 leading-relaxed mb-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur
            vel sapien a nulla pharetra tristique. Fusce ac nisl sed turpis
            gravida pretium at eu nunc. Nulla facilisi. Suspendisse potenti.
          </p>
          <button className="px-6 py-3 bg-(--custom-brand-dark-pink) text-white rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300">
            Learn More
          </button>
        </motion.div>
      </div>
    </section>
  );
}
