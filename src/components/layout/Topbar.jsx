import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

export default function Topbar({ height = 44 }) {
  const [show, setShow] = useState(true);
  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  // useEffect(() => {
  //   const onScroll = () => {
  //     if (ticking.current) return;
  //     ticking.current = true;
  //     requestAnimationFrame(() => {
  //       const currentY = window.scrollY || window.pageYOffset;
  //       const delta = currentY - lastScrollY.current;

  //       // threshold to avoid tiny movements toggling the bar
  //       if (Math.abs(delta) > 10) {
  //         if (delta > 0 && currentY > 100) {
  //           // scrolling down
  //           setShow(false);
  //         } else if (delta < 0) {
  //           // scrolling up
  //           setShow(true);
  //         }
  //       }
  //       lastScrollY.current = currentY;
  //       ticking.current = false;
  //     });
  //   };

  //   window.addEventListener("scroll", onScroll, { passive: true });
  //   return () => window.removeEventListener("scroll", onScroll);
  // }, []);

  return (
    <>
      <AnimatePresence>
        {show && (
          <motion.div
            // initial={{ y: -30, opacity: 0 }}
            // animate={{ y: 0, opacity: 1 }}
            // exit={{ y: -30, opacity: 0 }}
            // transition={{ duration: 0.35, ease: "easeInOut" }}
            // style={{ height }}
            className=" bg-gray-900 text-white text-xs md:text-xl flex 
            items-center justify-center-safe px-4 py-2"
          >
            <div className="flex gap-4">
              <p>Launching soon on kickstarter!</p>
              {/* <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="facebook"
              >
                <FaFacebookF className="hover:text-[var(--brand-yellow,#FABC3F)]" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                aria-label="twitter"
              >
                <FaTwitter className="hover:text-[var(--brand-yellow,#FABC3F)]" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="instagram"
              >
                <FaInstagram className="hover:text-[var(--brand-yellow,#FABC3F)]" />
              </a> */}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ height: show ? height : 0 }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        style={{ overflow: "hidden" }}
      /> */}
    </>
  );
}
