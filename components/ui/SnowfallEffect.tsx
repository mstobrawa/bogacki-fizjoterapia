"use client";

import Snowfall from "react-snowfall";

export default function SnowfallEffect() {
  return (
    <Snowfall
      snowflakeCount={220}
      speed={[0.5, 2]}
      wind={[-0.5, 1]}
      radius={[0.5, 4]}
      color="#ffffff"
      style={{
        position: "fixed",
        width: "100vw",
        height: "100vh",
        zIndex: 50,
        pointerEvents: "none",
      }}
    />
  );
}
