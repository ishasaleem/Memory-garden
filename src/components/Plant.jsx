import React, { useRef, useState, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { motion } from "framer-motion";
import { AnimatePresence} from "framer-motion";
const moodColors = {
  Happy: "#a8ffb0",
  Sad: "#558b2f",
  Relaxed: "#ffffff",
  Excited: "pink",
};

const moodEmojis = {
  Happy: "😊",
  Sad: "😢",
  Relaxed: "😌",
  Excited: "🤩",
};

const tooltipColors = {
  Happy: "from-green-200 via-green-300 to-green-100",
  Sad: "from-green-700 via-green-600 to-green-500",
  Relaxed: "from-green-100 via-green-200 to-green-150",
  Excited: "from-lime-200 via-lime-300 to-lime-100",
};

const Plant = ({ position, mood, text, image, index, selectedPlant, onSelectPlant }) => {
  const stemRef = useRef();
  const flowerRef = useRef();
  const [hovered, setHovered] = useState(false);
  const [grown, setGrown] = useState(false);
  const [imageURL, setImageURL] = useState(null);

  useEffect(() => {
    if (image) setImageURL(URL.createObjectURL(image));
    else setImageURL(null);
  }, [image]);

  useFrame(({ clock }) => {
    if (stemRef.current) stemRef.current.rotation.z = Math.sin(clock.getElapsedTime() * 1.5) * 0.08;
    if (flowerRef.current) {
      flowerRef.current.position.y = 1 + Math.sin(clock.getElapsedTime() * 2.5) * 0.15;
      flowerRef.current.rotation.y += 0.01;
    }
  });

  const flowerColor = moodColors[mood] || "#77c48f";
  const tooltipGradient = tooltipColors[mood] || "from-green-200 via-green-300 to-green-100";

  const showTooltip = hovered || selectedPlant === index; // hover or selected

  return (
    <group position={position}>
      {/* Stem */}
      <motion.mesh
        ref={stemRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        
        initial={{ scaleY: 0.2 }}
        animate={{ scaleY: grown ? 1 : 0.3 }}
        transition={{ duration: 0.8 }}
        scale={hovered ? [1.1, 1.1, 1.1] : [1, 1, 1]}
      >
        <cylinderGeometry args={[0.1, 0.2, 2, 12]} />
        <meshStandardMaterial color="#2e7d32" />
      </motion.mesh>

      {/* Flower */}
      <motion.mesh
        ref={flowerRef}
        animate={{ y: [1, 1.3, 1] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <sphereGeometry args={[0.35, 24, 24]} />
        <meshStandardMaterial
          color={imageURL ? "#77c48f" : flowerColor}
          emissive={flowerColor}
          emissiveIntensity={0.4}
          roughness={0.3}
          metalness={0.1}
        />
      </motion.mesh>
{/* Tooltip */}
<AnimatePresence>
  {hovered && (
    <Html center distanceFactor={10}>
      <motion.div
        initial={{ opacity: 0, scale: 0.7, y: -10 }}
        animate={{ opacity: 1, scale: 1, y: -10 }}
        exit={{ opacity: 0, scale: 0.7, y: -10 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className={`bg-gradient-to-tr ${tooltipGradient} p-3 rounded-3xl shadow-2xl text-center w-28`}
      >
        <div className="text-2xl">{moodEmojis[mood]}</div>
        <div className="font-bold text-xs mt-1 truncate text-white">{text}</div>
        {imageURL && (
          <img
            src={imageURL}
            alt="Memory"
            className="mt-2 w-16 h-16 object-cover rounded-xl border-2 border-white"
          />
        )}
      </motion.div>
    </Html>
  )}
</AnimatePresence>
    </group>
  );
} 
export default Plant;
