import React, { useState } from "react";
import Garden from "./components/Garden";
import MemoryForm from "./components/MemoryForm";
import "./styles/magical.css";

function App() {
  // State for controlling the form
  const [showForm, setShowForm] = useState(true);

  // State for all planted memories
  const [plants, setPlants] = useState([]);

  // Add a new memory as a plant
  const addMemory = (memory) => {
    const newPlant = {
      ...memory,
      position: [
        (Math.random() - 0.5) * 6, // x
        0,                         // y stays at ground
        (Math.random() - 0.5) * 2  // z
      ],
    };
    setPlants((prev) => [...prev, newPlant]);
  };

  return (
    <div className="magic-bg">
      {/* Floating fairy lights */}
      {[...Array(60)].map((_, i) => (
        <span
          key={i}
          className="fairy-light"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 6}s`,
          }}
        />
      ))}

      {/* Spark dust */}
      {[...Array(40)].map((_, i) => (
        <span
          key={i}
          className="spark-dust"
          style={{
            top: `${Math.random() * 80 + 20}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        />
      ))}

      {/* Mist */}
      <div className="fairy-mist"></div>

      {/* Magical ground */}
      <div className="garden-floor"></div>

      {/* Single proper memory form */}
      {showForm && <MemoryForm addMemory={addMemory} showForm={showForm} />}

      {/* Garden displaying all memories as plants */}
      <Garden plants={plants} />
    </div>
  );
}

export default App;
