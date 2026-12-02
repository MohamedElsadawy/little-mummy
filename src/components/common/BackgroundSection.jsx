import { useRef } from "react";
import { motion, useMotionValue } from "framer-motion";

const icons = [
  "/icons/logo-icon.png",
  "/icons/eye-icon.png",
  "/icons/lock-icon.png",
];

export default function BackgroundSection({ section, id }) {
  const containerRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    mouseX.set((clientX - centerX) / centerX);
    mouseY.set((clientY - centerY) / centerY);
  };

  const generateIcons = () => {
    const positions = [];
    for (let i = 0; i < 4; i++) {
      positions.push({ top: "5%", left: `${10 + i * 20}%` });
      positions.push({ bottom: "5%", left: `${10 + i * 20}%` });
    }
    positions.push({ left: "5%", top: "30%" });
    positions.push({ left: "5%", top: "70%" });
    positions.push({ right: "5%", top: "30%" });
    positions.push({ right: "5%", top: "70%" });

    return positions.map((pos, i) => {
      const icon = icons[i % icons.length];
      const size = 28 + Math.random() * 20;
      const rotate = Math.floor(Math.random() * 360);
      return { id: i, icon, size, rotate, ...pos };
    });
  };

  const edgeIcons = generateIcons();

  return (
    <section
      id={id}
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative w-full min-h-[400px] flex items-center justify-center overflow-hidden bg-gradient-to-b from-gray-50 to-white"
    >
      {/* Background Icons */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {edgeIcons.map(
          ({ id, icon, size, rotate, top, left, right, bottom }) => (
            <motion.img
              key={id}
              src={icon}
              className="absolute opacity-40 pointer-events-none"
              style={{
                top,
                left,
                right,
                bottom,
                width: size,
                height: size,
                rotate,
                x: mouseX.get() * (5 + (id % 3) * 2),
                y: mouseY.get() * (5 + (id % 3) * 2),
              }}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5 + (id % 3), repeat: Infinity }}
            />
          )
        )}
      </div>

      {/* Foreground Section */}
      <div className="relative z-10">{section}</div>
    </section>
  );
}
