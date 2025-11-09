import React, { useState } from 'react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import './WaterReport.css';
import { toast } from 'react-toastify';
import axios from 'axios';
import Spinner from '../components/Spinner';

const WaterReport = () => {
  const [formData, setFormData] = useState({
    area: '',
    date: '',
    usage: '',
    remarks: ''
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const exportToPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("💧 Water Usage Report", 20, 20);

    autoTable(doc, {
      startY: 30,
      head: [['Field', 'Value']],
      body: [
        ['Area Name', formData.area],
        ['Date', formData.date],
        ['Water Usage (Litres)', formData.usage],
        ['Remarks', formData.remarks || '—']
      ],
    });

    doc.save('Water_Report.pdf');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const today = new Date().toISOString().split('T')[0];
    const userId = localStorage.getItem('userId');

    if (!formData.area || !formData.date || Number(formData.usage) <= 0) {
      toast.error('❌ Please fill all fields correctly with positive usage.', {
        position: 'top-center',
        autoClose: 3000,
      });
      return;
    }

    if (!userId) {
      toast.error("❌ User not logged in.");
      return;
    }

    if (formData.date < today) {
      toast.warning('⚠️ Date cannot be in the past.', {
        position: 'top-center',
        autoClose: 3000,
      });
      return;
    }

    if (formData.date > today) {
      toast.warning('⚠️ Date cannot be in the future.', {
        position: 'top-center',
        autoClose: 3000,
      });
      return;
    }

    try {
      setLoading(true);

      const payload = {
        area: formData.area.trim(),
        date: formData.date,
        usage: Number(formData.usage),
        remarks: formData.remarks.trim()
      };

      const response = await axios.post('http://localhost:5000/api/report', payload, {
        headers: {
          'Content-Type': 'application/json',
        }
      });

      if (response.status === 200) {
        toast.success('✅ Report submitted successfully!', {
          position: 'top-center',
          autoClose: 3000,
        });

        // 🔁 Log user activity
        await axios.post('http://localhost:5000/api/activity/log', {
          userId,
          action: 'Water Report Submitted',
          details: `Reported usage of ${payload.usage}L in ${payload.area} on ${payload.date}`,
        });

        exportToPDF();
        setFormData({ area: '', date: '', usage: '', remarks: '' });
      } else {
        toast.error(`❌ Failed to submit report: ${response.data?.error || 'Unknown error'}`, {
          position: 'top-center',
          autoClose: 3000,
        });
      }
    } catch (error) {
      console.error("❌ Axios Error:", error.response?.data || error.message);

      toast.error(
        `❌ Server error: ${error.response?.data?.error || 'Something went wrong.'}`, {
        position: 'top-center',
        autoClose: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="report-container">
      {loading && <Spinner />}
      <h2>📄 Submit Water Usage Report</h2>
      <form onSubmit={handleSubmit} className="report-form">
        <label>Area Name:</label>
        <input
          type="text"
          name="area"
          value={formData.area}
          onChange={handleChange}
          required
        />

        <label>Date:</label>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />

        <label>Water Usage (in Litres):</label>
        <input
          type="number"
          name="usage"
          value={formData.usage}
          onChange={handleChange}
          required
          min="1"
        />

        <label>Remarks (optional):</label>
        <textarea
          name="remarks"
          value={formData.remarks}
          onChange={handleChange}
          rows="4"
        />

        <button type="submit">Submit & Export PDF</button>
      </form>
    </div>
  );
};

export default WaterReport;
