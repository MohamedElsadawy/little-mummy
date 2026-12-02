// SandstormBackground.jsx
import React, { useEffect, useRef } from "react";

const SandstormBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // إعدادات الحبيبات (pixels)
    const grains = [];
    const numGrains = 200; // كثافة العاصفة

    const sandColors = [
      "rgba(194, 178, 128, 0.4)", // بيج
      "rgba(210, 180, 140, 0.4)", // تان
      "rgba(222, 184, 135, 0.4)", // بورلي وود
      "rgba(244, 164, 96, 0.35)", // رملي
    ];

    for (let i = 0; i < numGrains; i++) {
      grains.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.floor(Math.random() * 3) + 2, // مربعات 2–4px
        speedX: Math.random() * 1.5 + 0.5,
        speedY: Math.random() * 0.6 - 0.3,
        color: sandColors[Math.floor(Math.random() * sandColors.length)],
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      grains.forEach((g) => {
        ctx.fillStyle = g.color;
        ctx.fillRect(g.x, g.y, g.size, g.size);

        // حركة
        g.x += g.speedX;
        g.y += g.speedY;

        // لو خرج من الشاشة يرجع من الشمال
        if (g.x > width) g.x = 0;
        if (g.y > height) g.y = 0;
        if (g.y < 0) g.y = height;
      });

      requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full -z-10"
    />
  );
};

export default SandstormBackground;
