import React from "react";
import { Canvas } from "@react-three/fiber";
import Plant from "./Plant";

const Garden = ({ plants }) => {
  return (
    <Canvas
      camera={{ position: [0, 3, 6], fov: 50 }}
      style={{ height: "100vh", width: "100%" }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 10, 5]} intensity={1} />
      {plants.map((plant, i) => (
        <Plant
          key={i}
          position={plant.position}
          mood={plant.mood}
          text={plant.text}
          image={plant.image}
        />
      ))}
    </Canvas>
  );
};

export default Garden;
