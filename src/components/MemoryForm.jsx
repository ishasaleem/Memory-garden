import React, { useState } from "react";
import Sentiment from "sentiment";
import { motion, AnimatePresence } from "framer-motion";

const sentiment = new Sentiment();

const MemoryForm = ({ addMemory, showForm }) => {
  const [text, setText] = useState("");
  const [image, setImage] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    const result = sentiment.analyze(text);
    let mood = "Relaxed";
    if (result.score > 1) mood = "Happy";
    else if (result.score < -1) mood = "Sad";
    else if (result.score > 0.5) mood = "Excited";

    addMemory({ text, mood, image });
    setText("");
    setImage(null);
  };

  return (
    <AnimatePresence>
      {showForm && (
        <motion.div
          className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.form
            onSubmit={handleSubmit}
            className="pointer-events-auto bg-gradient-to-br from-purple-700 via-pink-500 to-yellow-400 p-8 rounded-3xl shadow-2xl backdrop-blur-sm w-96 flex flex-col gap-6"
            initial={{ y: -100, scale: 0.8, rotate: -5, opacity: 0 }}
            animate={{ y: 0, scale: 1, rotate: 0, opacity: 1 }}
            exit={{ y: -100, scale: 0.8, rotate: 5, opacity: 0 }}
            transition={{ type: "spring", stiffness: 120, damping: 15 }}
          >
            {/* Memory Input */}
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <label className="block mb-2 text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-pink-300 via-purple-200 to-yellow-200">
                Describe a memory ✨
              </label>
              <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Type your magical memory here..."
                className="w-full p-4 rounded-xl border-2 border-white bg-purple-900 text-white placeholder-purple-200 focus:outline-none focus:ring-4 focus:ring-pink-400 text-lg transition-all"
              />
            </motion.div>

            {/* Image Input */}
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <label className="block mb-2 text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-200 via-purple-200 to-pink-300">
                Choose a picture 🖼️
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImage(e.target.files[0])}
                className="w-full p-4 rounded-xl border-2 border-white bg-purple-900 text-white placeholder-purple-200 focus:outline-none focus:ring-4 focus:ring-purple-400 text-lg transition-all"
              />
            </motion.div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(255,255,255,0.7)" }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-gradient-to-r from-pink-400 via-purple-500 to-indigo-500 text-white font-bold px-6 py-4 rounded-xl shadow-lg text-lg"
            >
              Add Memory
            </motion.button>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MemoryForm;
