import { useState } from "react";

// import { FaBars, FaTimes } from "react-icons/fa";
import Logo from "../ui/Logo";
import { motion, AnimatePresence } from "framer-motion";
// import Button from "../ui/Button";

const MENU = [
  { id: "home", label: "Home", href: "#home" },
  { id: "howToPlay", label: "Game Play", href: "#howToPlay" },
  { id: "contact", label: "Contact", href: "#contact" },
];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState(null);

  const onSelect = (id) => {
    setActiveId(id);
    setOpen(false);

    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav className="sticky top-0 z-50 bg-(--custom-brand-orang) text-white shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <Logo />
        <ul className="flex space-x-6 items-center">
          <li>
            <p className="text-xs md:text-xl md:px-1 px-3">
              {/* A new card game inspired by ancient Egypt */}A Card Game
              Inspired By Ancient Egypt
            </p>
          </li>
        </ul>
        {/* <ul className="hidden md:flex space-x-6 items-center">
          {MENU.map((m) => (
            <li key={m.id}>
              <a
                href={m.href}
                className="hover:text-[var(--custom-brand-dark-pink,#FABC3F)]"
              >
                {m.label}
              </a>
            </li>
          ))}
        </ul> */}

        {/* Mobile Menu Icon */}
        {/* <button className="md:hidden text-2xl" onClick={() => setOpen(!open)}>
          {open ? <FaTimes /> : <FaBars />}
        </button> */}
        {/* <Button href="#subscribe">Subscribe</Button> */}
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="md:hidden bg-(--custom-brand-yellow)"
          >
            {/* <ul className="md:hidden bg-(--custom-brand-yellow) flex flex-col items-center space-y-4 py-6">
              <li className="w-full">
                <Button href="#subscribe">Subscribe</Button>
              </li>
              {MENU.map((m) => {
                const active = activeId === m.id;
                return (
                  <li key={m.id} className="w-full">
                    <button
                      onClick={() => onSelect(m.id)}
                      className={
                        "block w-full px-4 py-3 text-center transition-colors " +
                        (active
                          ? "bg-[var(--custom-brand-dark-pink,#ff6b91)] text-white"
                          : "hover:bg-[var(--custom-brand-dark-pink,#ff6b91)]")
                      }
                    >
                      {m.label}
                    </button>
                  </li>
                );
              })}
            </ul> */}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
