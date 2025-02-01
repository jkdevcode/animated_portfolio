import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

const CursorAnimation: React.FC = () => {
  const [mousePosition, setMousePosition] = useState<{
    x: number;
    y: number;
  } | null>(null);
  const [isCursorStatic, setIsCursorStatic] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const [randomOffsets, setRandomOffsets] = useState(
    Array.from({ length: 6 }, () => ({
      offsetX: Math.random() * 100 - 50,
      offsetY: Math.random() * 100 - 50,
    }))
  );

  useEffect(() => {
    let timer: number;

    const handleMouseMove = (event: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePosition({
          x: event.clientX - rect.left,
          y: event.clientY - rect.top,
        });
        setIsCursorStatic(false);

        setRandomOffsets(
          randomOffsets.map(() => ({
            offsetX: Math.random() * 100 - 50,
            offsetY: Math.random() * 100 - 50,
          }))
        );

        clearTimeout(timer);
        timer = setTimeout(() => {
          setIsCursorStatic(true);
        }, 300);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      clearTimeout(timer);
    };
  }, [randomOffsets]);

  const circleColors = [
    "#4B0082",
    "#8A2BE2",
    "#9370DB",
    "#FF1493",
    "#FF69B4",
    "#1E90FF",
  ];

  return (
    <div
      ref={containerRef}
      className="relative h-screen w-screen overflow-hidden z-10"
    >
      {/* Mostrar cursor solo si mousePosition no es null */}
      {mousePosition && (
        <>
          {/* Cursor principal */}
          <motion.div
            className="fixed w-4 h-4 rounded-full dark:bg-white bg-slate-500 z-50"
            animate={{
              x: mousePosition.x - 10,
              y: mousePosition.y - 10,
            }}
            transition={{
              type: "spring",
              stiffness: 150,
              damping: 20,
            }}
          />

          {/* Círculos de colores */}
          {circleColors.map((color, index) => (
            <motion.div
              key={index}
              className="absolute w-3 h-3 rounded-full"
              style={{
                backgroundColor: color,
              }}
              animate={
                isCursorStatic
                  ? {
                      x:
                        mousePosition.x +
                        Math.cos((index / 6) * Math.PI * 2) * 40,
                      y:
                        mousePosition.y +
                        Math.sin((index / 6) * Math.PI * 2) * 40,
                    }
                  : {
                      x: mousePosition.x + randomOffsets[index].offsetX,
                      y: mousePosition.y + randomOffsets[index].offsetY,
                    }
              }
              transition={
                isCursorStatic
                  ? {
                      type: "spring",
                      stiffness: 300,
                      damping: 15,
                      repeat: Infinity,
                      repeatType: "reverse",
                    }
                  : {
                      type: "spring",
                      stiffness: 200 - index * 20,
                      damping: 15 + index * 5,
                      mass: 1 + index * 0.1,
                    }
              }
            />
          ))}
        </>
      )}
    </div>
  );
};

export default CursorAnimation;
