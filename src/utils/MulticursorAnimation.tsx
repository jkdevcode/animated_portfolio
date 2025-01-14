import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

const CursorAnimation: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isCursorStatic, setIsCursorStatic] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null); // Referencia al contenedor principal

  // Estado para almacenar movimientos aleatorios de las bolitas
  const [randomOffsets, setRandomOffsets] = useState(
    Array.from({ length: 6 }, () => ({
      offsetX: Math.random() * 100 - 50, // Valores aleatorios entre -50 y 50
      offsetY: Math.random() * 100 - 50,
    }))
  );

  useEffect(() => {
    let timer: number;

    const handleMouseMove = (event: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect(); // Obtener el tamaño y posición del contenedor
        setMousePosition({
          x: event.clientX - rect.left, // Coordenada relativa al contenedor
          y: event.clientY - rect.top,
        });
        setIsCursorStatic(false); // Cursor en movimiento

        // Actualizar offsets aleatorios en cada movimiento del cursor
        setRandomOffsets(
          randomOffsets.map(() => ({
            offsetX: Math.random() * 100 - 50, // Nuevos valores aleatorios
            offsetY: Math.random() * 100 - 50,
          }))
        );

        // Reiniciar el temporizador para detectar inactividad
        clearTimeout(timer);
        timer = setTimeout(() => {
          setIsCursorStatic(true); // Cursor inactivo
        }, 300); // Cursor se considera estático después de 300ms
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      clearTimeout(timer);
    };
  }, [randomOffsets]);

  const circleColors = [
    "#4B0082", // Morado oscuro
    "#8A2BE2", // Morado medio
    "#9370DB", // Morado claro
    "#FF1493", // Rosado
    "#FF69B4", // Rosado claro
    "#1E90FF", // Azul
  ];

  return (
    <div
      ref={containerRef} // Asignar referencia al contenedor principal
      className="relative h-screen w-screen overflow-hidden z-10"
    >
      {/* Cursor principal (blanco) */}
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
                  // Posición final cuando el cursor está estático
                  x: mousePosition.x + Math.cos((index / 6) * Math.PI * 2) * 40,
                  y: mousePosition.y + Math.sin((index / 6) * Math.PI * 2) * 40,
                }
              : {
                  // Movimiento dinámico cuando el cursor está en movimiento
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
                  repeat: Infinity, // Rebote continuo
                  repeatType: "reverse", // Movimiento de ida y vuelta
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
    </div>
  );
};

export default CursorAnimation;