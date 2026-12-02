// HeroSlider.jsx
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { useState } from "react";
import HeroSlide from "./HeroSlide";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react"; // icons
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const slides = [
  {
    title: "Building Brighter Futures",
    text: "Join us .",
    img: "/character-set.png",
    bg: "from-red-700 to-red-900",
  },
  {
    title: "Your Subscribe Matters",
    text: "any text here.",
    img: "/character.png",
    bg: "from-yellow-600 to-yellow-800",
  },
  {
    title: "Together We Can",
    text: "Be part of the family.",
    img: "/images/Group_Card_Game.jpeg",
    bg: "from-blue-700 to-blue-900",
  },
];

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="home"
      className="w-full relative overflow-hidden"
      style={{ height: "calc(100vh - 120px)" }}
    >
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        pagination={{
          clickable: true,
          bulletClass: "swiper-pagination-bullet custom-bullet",
          bulletActiveClass:
            "swiper-pagination-bullet-active custom-bullet-active",
        }}
        navigation={{
          nextEl: ".custom-next",
          prevEl: ".custom-prev",
        }}
        autoplay={{ delay: 4000, pauseOnMouseEnter: true }}
        loop
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        className="w-full h-full"
      >
        {slides.map((slide, idx) => (
          <SwiperSlide key={idx}>
            <HeroSlide {...slide} isActive={activeIndex === idx} />
          </SwiperSlide>
        ))}
      </Swiper>

      <motion.button
        whileHover={{ scale: 1.2, rotate: -10 }}
        whileTap={{ scale: 0.9 }}
        className="custom-prev absolute top-1/2 left-6 -translate-y-1/2 z-10 bg-black/40 hover:bg-black/60 text-white p-3 rounded-full shadow-lg"
      >
        <ChevronLeft size={28} />
      </motion.button>

      <motion.button
        whileHover={{ scale: 1.2, rotate: 10 }}
        whileTap={{ scale: 0.9 }}
        className="custom-next absolute top-1/2 right-6 -translate-y-1/2 z-10 bg-black/40 hover:bg-black/60 text-white p-3 rounded-full shadow-lg"
      >
        <ChevronRight size={28} />
      </motion.button>
    </section>
  );
}
