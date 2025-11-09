import React, { useState, useEffect } from 'react';
import './Dashboard.css';
import { FaUsers, FaTint, FaMapMarkedAlt, FaLightbulb } from 'react-icons/fa';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const waterUsageData = [
  { day: 'Mon', usage: 15000 },
  { day: 'Tue', usage: 18000 },
  { day: 'Wed', usage: 21000 },
  { day: 'Thu', usage: 17000 },
  { day: 'Fri', usage: 22000 },
  { day: 'Sat', usage: 25000 },
  { day: 'Sun', usage: 18000 },
];

const waterTips = [
  "Fix leaking taps – You can save up to 20 liters a day.",
  "Use a bucket instead of a shower to save water.",
  "Turn off the tap while brushing your teeth.",
  "Collect rainwater for gardening purposes.",
  "Use a washing machine with a full load to save water.",
  "Reuse RO waste water for cleaning floors."
];

const Dashboard = () => {
  const waterLevel = 88;

  // State for tips
  const [currentTipIndex, setCurrentTipIndex] = useState(0);

  // Auto change tips every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTipIndex((prevIndex) => (prevIndex + 1) % waterTips.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Function to manually change tip
  const handleNextTip = () => {
    setCurrentTipIndex((prevIndex) => (prevIndex + 1) % waterTips.length);
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h2 className="dashboard-title">📊 Dashboard Overview</h2>
      </div>

      {/* Cards Section */}
      <div className="cards-container">
        <div className="card">
          <FaUsers className="card-icon" />
          <h3>Total Users</h3>
          <p>15,600</p>
        </div>

        <div className="card">
          <FaTint className="card-icon" />
          <h3>Total Water Used</h3>
          <p>1,36,000 Litres</p>
        </div>

        <div className="card">
          <FaMapMarkedAlt className="card-icon" />
          <h3>Areas Covered</h3>
          <p>23 Localities</p>
        </div>
      </div>

      {/* Water Tank Level */}
      <div className="water-level-section">
        <h3>💧 Current Water Tank Level</h3>
        <div className="water-level-bar">
          <div
            className="water-level-fill"
            style={{ width: `${waterLevel}%` }}
          >
            {waterLevel}%
          </div>
        </div>
      </div>

      {/* Water Saving Tips Section */}
      <div className="tips-section">
        <h3><FaLightbulb /> Water Saving Tips</h3>
        <p className="tip-text">{waterTips[currentTipIndex]}</p>
        <button className="next-tip-btn" onClick={handleNextTip}>Next Tip ➡</button>
      </div>

      {/* Chart Section */}
      <div className="form-chart-container">
        <div className="graph-section">
          <h3>📈 Weekly Water Usage</h3>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={waterUsageData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="usage" stroke="#00bcd4" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
