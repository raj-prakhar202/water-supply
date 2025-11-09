import React, { useEffect, useState } from 'react';
import axios from 'axios';

const MyActivity = ({ userId }) => {
  const [activity, setActivity] = useState({
    reports: [],
    connectionRequests: [],
    removalRequests: []
  });

  useEffect(() => {
    const fetchActivity = async () => {
      try {
        const response = await axios.get(`/api/user-activity/${userId}`);
        setActivity(response.data);
      } catch (err) {
        console.error('Error fetching activity:', err);
      }
    };

    fetchActivity();
  }, [userId]); // ✅ dependency added

  return (
    <div>
      <h2>My Activity</h2>

      <h3>📊 Water Reports</h3>
      <ul>
        {activity.reports.map((report, index) => (
          <li key={index}>
            Reported on: <span style={{ color: 'gray' }}>{new Date(report.date).toLocaleString()}</span>
          </li>
        ))}
      </ul>

      <h3>➕ Connection Requests</h3>
      <ul>
        {activity.connectionRequests.map((req, index) => (
          <li key={index}>
            Purpose: {req.reason || 'No reason provided'} —{" "}
            <span style={{ color: 'gray' }}>{new Date(req.date).toLocaleString()}</span>
          </li>
        ))}
      </ul>

      <h3>❌ Remove Requests</h3>
      <ul>
        {activity.removalRequests.map((rem, index) => (
          <li key={index}>
            Reason: {rem.reason || 'No reason'} —{" "}
            <span style={{ color: 'gray' }}>{new Date(rem.date).toLocaleString()}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MyActivity;
