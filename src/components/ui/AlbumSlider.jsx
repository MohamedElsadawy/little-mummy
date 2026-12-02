// AlbumSlider.jsx
import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const slides = [
  { image: "/slider/IMG_0770.png" },
  { image: "/slider/IMG_0771.png" },
  { image: "/slider/IMG_0772.png" },
  { image: "/slider/IMG_0773.png" },
  { image: "/slider/IMG_0774.png" },
  { image: "/slider/IMG_0775.png" },
  { image: "/slider/IMG_0776.png" },
  { image: "/slider/IMG_0777.png" },
  { image: "/slider/IMG_0778.png" },
  { image: "/slider/IMG_0779.png" },
];

export default function AlbumSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalIndex, setModalIndex] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  const openModal = (index) => setModalIndex(index);
  const closeModal = () => setModalIndex(null);

  const showPrevInModal = () => {
    setModalIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const showNextInModal = () => {
    setModalIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 1023px)");

    const handleMediaChange = (e) => {
      setIsMobile(e.matches);
    };

    setIsMobile(mediaQuery.matches);

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleMediaChange);
    } else {
      mediaQuery.addListener(handleMediaChange);
    }

    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener("change", handleMediaChange);
      } else {
        mediaQuery.removeListener(handleMediaChange);
      }
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (modalIndex === null) return;

      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") showPrevInModal();
      if (e.key === "ArrowRight") showNextInModal();
    };

    window.addEventListener("keydown", handleKeyDown);

    if (modalIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [modalIndex]);

  return (
    <>
      <section
        id="album-slider"
        className="relative w-full overflow-hidden py-6 md:py-8"
      >
        <div className="mx-auto w-full max-w-7xl px-4">
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            loop={true}
            centeredSlides={true}
            speed={700}
            autoplay={{
              delay: 3500,
              pauseOnMouseEnter: true,
              disableOnInteraction: false,
            }}
            navigation={{
              nextEl: ".album-next",
              prevEl: ".album-prev",
            }}
            pagination={{
              clickable: true,
              bulletClass: "swiper-pagination-bullet album-bullet",
              bulletActiveClass:
                "swiper-pagination-bullet-active album-bullet-active",
            }}
            breakpoints={{
              0: {
                slidesPerView: 1.25,
                spaceBetween: 14,
              },
              640: {
                slidesPerView: 1.4,
                spaceBetween: 16,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 20,
              },
            }}
            onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
            className="album-swiper h-[42vh] md:h-[50vh]"
          >
            {slides.map((slide, idx) => {
              const isActive = activeIndex === idx;
              const shouldBlur = isMobile && !isActive;

              return (
                <SwiperSlide key={idx}>
                  <motion.button
                    type="button"
                    onClick={() => openModal(idx)}
                    whileHover={{ y: -4 }}
                    className={`group relative cursor-pointer block h-[42vh] md:h-[50vh] w-full overflow-hidden rounded-2xl bg-neutral-200 shadow-md transition-all duration-500 ${
                      isActive
                        ? "scale-100 opacity-100"
                        : "scale-[0.94] opacity-80 md:scale-[0.97] md:opacity-100"
                    }`}
                  >
                    <img
                      src={slide.image}
                      alt={`Album ${idx + 1}`}
                      className={`h-full w-full object-cover transition-all duration-500 ${
                        shouldBlur ? "blur-[3px]" : "blur-0"
                      }`}
                      loading="lazy"
                    />

                    <div
                      className={`absolute inset-0 transition duration-500 ${
                        isActive
                          ? "bg-black/10"
                          : "bg-black/25 md:bg-black/10 group-hover:bg-black/10"
                      }`}
                    />

                    <div className="absolute inset-x-0 bottom-0 p-3 md:p-4">
                      <div className="inline-flex rounded-full bg-black/45 px-3 py-1 text-xs md:text-sm text-white backdrop-blur-sm">
                        show image
                      </div>
                    </div>
                  </motion.button>
                </SwiperSlide>
              );
            })}
          </Swiper>

          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            className="album-prev absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/45 p-2 text-white shadow-lg transition hover:bg-black/65 md:left-6 md:p-3"
            aria-label="Previous slide"
            type="button"
          >
            <ChevronLeft size={22} />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            className="album-next absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/45 p-2 text-white shadow-lg transition hover:bg-black/65 md:right-6 md:p-3"
            aria-label="Next slide"
            type="button"
          >
            <ChevronRight size={22} />
          </motion.button>
        </div>
      </section>

      <AnimatePresence>
        {modalIndex !== null && (
          <motion.div
            className="fixed inset-0 z-[999] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
          >
            <motion.div
              className="relative flex h-auto w-full max-w-6xl items-center justify-center"
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={closeModal}
                className="absolute right-2 top-2 z-30 rounded-full bg-black/55 p-2 text-white hover:bg-black/75 md:right-4 md:top-4"
                aria-label="Close modal"
              >
                <X size={22} />
              </button>

              <button
                type="button"
                onClick={showPrevInModal}
                className="absolute left-2 top-1/2 z-30 -translate-y-1/2 rounded-full bg-black/55 p-2 text-white hover:bg-black/75 md:left-4 md:p-3"
                aria-label="Previous image"
              >
                <ChevronLeft size={24} />
              </button>

              <img
                src={slides[modalIndex].image}
                alt={`Preview ${modalIndex + 1}`}
                className="max-h-[85vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
              />

              <button
                type="button"
                onClick={showNextInModal}
                className="absolute right-2 top-1/2 z-30 -translate-y-1/2 rounded-full bg-black/55 p-2 text-white hover:bg-black/75 md:right-4 md:p-3"
                aria-label="Next image"
              >
                <ChevronRight size={24} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
