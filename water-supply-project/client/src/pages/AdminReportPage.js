import React, { useEffect, useState, useRef } from 'react';
import './AdminReportPage.css';
import axios from 'axios';
import Spinner from '../components/Spinner';
import { useNavigate } from 'react-router-dom';

const AdminReportPage = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const audioRef = useRef(null);
  const prevCountRef = useRef(0);
  const navigate = useNavigate();

  useEffect(() => {
    const adminToken = localStorage.getItem('adminToken');
    if (!adminToken) {
      navigate('/admin-login');
    }
  }, [navigate]);

  const fetchReports = async () => {
    try {
      setLoading(true);
      const res = await axios.get('http://localhost:5000/api/water-report');
      setReports(res.data);

      if (res.data.length > prevCountRef.current) {
        audioRef.current?.play().catch((err) => {
          console.warn('Sound play failed:', err.message);
        });
      }

      prevCountRef.current = res.data.length;
    } catch (err) {
      console.error('Error fetching reports:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
    const interval = setInterval(fetchReports, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleDelete = async (id) => {
    try {
      setLoading(true);
      await axios.delete(`http://localhost:5000/api/water-report/${id}`);
      fetchReports();
    } catch (err) {
      console.error('Delete failed:', err);
    }
  };

  const filteredReports = reports.filter((report) => {
    const name = report?.name || '';
    const dateStr = report?.date ? new Date(report.date).toLocaleDateString() : '';
    return (
      name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dateStr.includes(searchTerm)
    );
  });

  return (
    <div className="admin-report-container">
      <h2>📋 Water Reports (Admin View)</h2>
      <audio ref={audioRef} src="/notification.mp3" preload="auto" />

      <input
        type="text"
        placeholder="Search by name or date (YYYY-MM-DD)"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />

      {loading ? (
        <Spinner />
      ) : (
        <table className="admin-report-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Contact</th>
              <th>Meter Reading (L)</th>
              <th>Remarks</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredReports.length === 0 ? (
              <tr><td colSpan="6">No matching reports.</td></tr>
            ) : (
              filteredReports.map((report, index) => (
                <tr key={report._id || index}>
                  <td>{report.name || '—'}</td>
                  <td>{report.contact || '—'}</td>
                  <td>{report.meterReading || '—'}</td>
                  <td>{report.remarks || '—'}</td>
                  <td>
                    <button className="delete-btn" onClick={() => handleDelete(report._id)}>Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminReportPage;
