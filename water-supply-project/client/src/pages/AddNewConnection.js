import React, { useState } from 'react';
import './AddNewConnection.css';

const AddNewConnection = () => {
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    contact: '',
    purpose: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const userId = localStorage.getItem('userId');

    if (!userId) {
      alert('❌ User not logged in.');
      return;
    }

    try {
      const res = await fetch('http://localhost:5000/api/connection/request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        alert("✅ Connection Request Sent");

        // 🔁 Log activity
        await fetch('http://localhost:5000/api/activity/log', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            userId,
            action: 'Connection Request',
            details: `Applied for ${formData.purpose} connection.`,
          }),
        });

        setFormData({
          name: '',
          address: '',
          contact: '',
          purpose: '',
          message: ''
        });
      } else {
        alert(`❌ ${data.message || 'Failed to send request'}`);
      }
    } catch (error) {
      alert("❌ Server Error");
      console.error(error);
    }
  };

  return (
    <div className="new-connection-container">
      <h2>Apply for New Water Connection</h2>
      <form onSubmit={handleSubmit} className="connection-form">
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="address"
          placeholder="Full Address"
          value={formData.address}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="contact"
          placeholder="Contact Number"
          value={formData.contact}
          onChange={handleChange}
          required
        />
        <select
          name="purpose"
          value={formData.purpose}
          onChange={handleChange}
          required
        >
          <option value="">Select Purpose</option>
          <option value="Residential">Residential</option>
          <option value="Commercial">Commercial</option>
        </select>
        <textarea
          name="message"
          placeholder="Message (optional)"
          value={formData.message}
          onChange={handleChange}
        />
        <button type="submit">Submit Request</button>
      </form>
    </div>
  );
};

export default AddNewConnection;
