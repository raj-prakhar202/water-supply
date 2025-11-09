import React, { useState, useEffect } from "react";
import "./WaterSavingTips.css";

const tips = [
  "💧 Fix leaking taps – You can save 20 liters a day.",
  "🚿 Take shorter showers – Reduce water usage by 30%.",
  "🌱 Water plants early morning to minimize evaporation.",
  "🧺 Run washing machines with full loads to save water.",
  "🚰 Turn off the tap while brushing your teeth."
];

const WaterSavingTips = () => {
  const [currentTip, setCurrentTip] = useState(0);

  // Auto slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % tips.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const nextTip = () => {
    setCurrentTip((prev) => (prev + 1) % tips.length);
  };

  const prevTip = () => {
    setCurrentTip((prev) => (prev - 1 + tips.length) % tips.length);
  };

  return (
    <div className="tips-container">
      <h2 className="tips-title">💦 Water Saving Tips</h2>
      <div className="tip-card">
        <p>{tips[currentTip]}</p>
      </div>
      <div className="buttons">
        <button onClick={prevTip}>⬅ Prev</button>
        <button onClick={nextTip}>Next ➡</button>
      </div>
    </div>
  );
};

export default WaterSavingTips;
