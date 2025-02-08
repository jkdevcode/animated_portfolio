import { useState, useEffect, useCallback } from "react";
import { useSpring, animated, useSprings } from "@react-spring/web";
import { ProjectModel } from "../models/ProjectsModels";
import { TechnologyType } from "../models/ProjectsModels";
import { Chip } from "@nextui-org/react";

type Position = "bottom" | "top" | "left" | "right";

interface DockProps {
  position?: Position;
  collapsible?: boolean;
  responsive?: Position;
  project: ProjectModel; // Se recibe el proyecto para mostrar sus tecnologías
}

const Dock = ({
  position = "bottom",
  collapsible = false,
  responsive = "bottom",
  project,
}: DockProps) => {
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [isDockVisible, setDockVisible] = useState(!collapsible);
  const [currentPosition, setCurrentPosition] = useState<Position>(position);

  const { technologies } = project; // Extraemos tecnologías del proyecto

  // Animaciones
  const [springs, api] = useSprings(
    technologies.length,
    (index) => ({
      scale: 1,
      translate: "translateX(0px) translateY(0px)",
      config: { tension: 200, friction: 15 },
    }),
    [currentPosition]
  );

  useEffect(() => {
    api.start((index) => {
      const isHovered = index === hoverIndex;
      const isNeighbor =
        hoverIndex !== null && Math.abs(hoverIndex - index) === 1;

      return {
        scale: isHovered ? 1.5 : isNeighbor ? 1 : 1,
        immediate: false,
      };
    });
  }, [hoverIndex, api]);

  const handleMouseEnter = useCallback(
    (index: number) => setHoverIndex(index),
    []
  );
  const handleMouseLeave = useCallback(() => setHoverIndex(null), []);

  useEffect(() => {
    const updatePosition = () => {
      setCurrentPosition(
        responsive && window.innerWidth <= 768 ? responsive : position
      );
    };

    updatePosition();
    window.addEventListener("resize", updatePosition);
    return () => window.removeEventListener("resize", updatePosition);
  }, [position, responsive]);

  // Estilos según la posición
  const getDockStyle = useCallback((position: Position): string => {
    const styles = {
      left: "flex-col items-start justify-center h-full left-4",
      right: "flex-col items-end justify-center h-full right-4",
      top: "flex-row items-start justify-center w-full top-4",
      bottom: "flex-row items-end justify-center w-full bottom-4",
    };
    return styles[position] || styles.bottom;
  }, []);

  const visibilitySpring = useSpring({
    opacity: isDockVisible ? 1 : 0,
    config: { tension: 120, friction: 14 },
  });

  return (
    <>
      <div className={`${getDockStyle(currentPosition)}`}>
        <animated.div
          className="flex flex-wrap gap-2 pointer-events-auto transition-all duration-200 ease-out"
          style={visibilitySpring}
        >
          {technologies.map(({ name, icon }: TechnologyType, index: number) => (
            <animated.div
              key={`technology-item-${index}`}
              className="cursor-pointer transition-all duration-200 ease-out hover:scale-110"
              style={{
                transform: springs[index].scale.to((s) => `scale(${s})`),
              }}
              onMouseEnter={() => handleMouseEnter(index)}
              onMouseLeave={handleMouseLeave}
            >
              <Chip key={`technology-item-${index}`} size="sm">
                <span className="flex items-center gap-2">
                  {icon}
                  {name}
                </span>
              </Chip>
            </animated.div>
          ))}
        </animated.div>
      </div>
    </>
  );
};

export default Dock;
