import { a, useSpring } from "@react-spring/web";
import React, { useEffect } from "react";

const Logo = () => {
  const [spring, api] = useSpring(() => ({
    scale: 0.85,
    opacity: 0,
    config: {
      tension: 220,
      friction: 18,
    },
  }));

  useEffect(() => {
    api.start({ scale: 1, opacity: 1 });
  }, []);

  return (
    <a.svg
      xmlns="http://www.w3.org/2000/svg"
      width="64"
      height="64"
      viewBox="0 0 64 64"
      fill="none"
      style={spring}
      aria-label="Prashant logo"
    >
      <rect width="64" height="64" rx="14" fill="#0070F3" />
      <text
        x="50%"
        y="50%"
        dominantBaseline="central"
        textAnchor="middle"
        fill="white"
        fontFamily="Inter, Arial, sans-serif"
        fontSize="38"
        fontWeight="800"
      >
        P
      </text>
    </a.svg>
  );
};

export default Logo;
