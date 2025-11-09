import React from 'react';
import './AdminLandingPage.css';
import { useNavigate } from 'react-router-dom';

const AdminLandingPage = () => {
  const navigate = useNavigate();

  const goToDashboard = () => navigate('/admin/dashboard');
  const goToReports = () => navigate('/admin/reports');
  const goToBills = () => navigate('/admin/bills');

  return (
    <div
      className="admin-landing-container"
      style={{
        backgroundImage: `url('/admin-bg.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        minHeight: '100vh',
      }}
    >
      <div className="admin-card">
        <h1>👨‍💼 Welcome, Admin!</h1>
        <p>You have access to manage and monitor all water supply activities.</p>

        <div className="button-group">
          <button className="admin-dashboard-button" onClick={goToDashboard}>
            Go to Admin Dashboard
          </button>
          <button className="admin-dashboard-button" onClick={goToReports}>
            Water Reports
          </button>
          <button className="admin-dashboard-button" onClick={goToBills}>
            View Monthly Usage Bills 💰
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminLandingPage;
