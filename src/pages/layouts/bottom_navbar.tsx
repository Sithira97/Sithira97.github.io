import { useState } from "react";

interface iconProps {
  title: string;
  iconSrc: string;
  route: string;
  click?: () => void;
}

const BottomNavbar = ({ Icons }: { Icons: iconProps[] }) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const handleMouseEnter = (index: number) => {
    setHoveredIndex(index);
  };

  const handleMouseLeave = () => {
    setHoveredIndex(null);
  };

  return (
    <div className="hidden md:flex absolute shadow-2xl mx-auto left-0 right-0 bottom-3 md:h-20 h-0 z-10 bg-white/15 w-max grow text-sm text-white rounded-lg items-center">
      {Icons.map((icon, index) => (
        <div
          key={index}
          onMouseEnter={() => handleMouseEnter(index)}
          onMouseLeave={handleMouseLeave}
          className="group size-16 justify-center items-center text-center "
          style={{
            marginLeft: index === 0 ? "0.75rem" : "0.25rem",
            marginRight: index === Icons.length - 1 ? "0.75rem" : "0.25rem",
            transform:
              hoveredIndex === index ? "translateY(-1.5rem)" : "translateY(0)",
            width: hoveredIndex === index ? "5rem" : "4rem",
            height: hoveredIndex === index ? "5rem" : "4rem",
            transition:
              "transform 0.2s ease-in-out, width 0.2s ease-in-out, height 0.2s ease-in-out",
          }}
        >
          <button
            onClick={icon.click}
            className="ease-in size-16 justify-center group-hover:size-20 group-hover:size-20 group-hover:delay-200 group-hover:duration-200 items-center"
            style={{
              width: hoveredIndex === index ? "5rem" : "4rem",
              height: hoveredIndex === index ? "5rem" : "4rem",
              transition: "width 0.2s ease-in-out, height 0.2s ease-in-out",
            }}
          >
            <img src={icon.iconSrc} alt={icon.title} />
          </button>
          <p
            className="text-nowrap font-semibold leading-3"
            style={{
              fontSize: hoveredIndex === index ? "0.8rem" : "0",
              opacity: hoveredIndex === index ? 1 : 0,
              transition: "opacity 0.2s ease-in-out 0.1s",
            }}
          >
            {icon.title}
          </p>
        </div>
      ))}
    </div>
  );
};

export default BottomNavbar;
