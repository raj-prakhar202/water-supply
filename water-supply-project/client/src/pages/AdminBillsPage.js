import React, { useEffect, useState } from 'react';
import jsPDF from 'jspdf';
import axios from 'axios';
import './AdminDashboard.css'; // reuse styling

const AdminBillsPage = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/water-report');
        setReports(res.data);
      } catch (err) {
        console.error('Error fetching water reports:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, []);

  const calculateBill = (meterReading) => {
    const litres = parseFloat(meterReading) || 0;
    return ((litres / 1000) * 5).toFixed(2);
  };

  const exportBillPDF = (report) => {
    const doc = new jsPDF();

    // Border
    doc.setDrawColor(0);
    doc.setLineWidth(1.5);
    doc.rect(10, 10, 190, 270);

    // Title
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text('Monthly Water Bill - Jal Vibhaag', 55, 30);

    // Watermark
    doc.setTextColor(200);
    doc.setFontSize(40);
    doc.text('Jal Vibhaag', 85, 150, { angle: 45 });

    // Main content
    doc.setFontSize(14);
    doc.setTextColor(0);
    doc.setFont('helvetica', 'bold');
    doc.text(`Name: ${report.name}`, 20, 60);
    doc.text(`Contact: ${report.contact}`, 20, 70);
    doc.text(`Total Usage: ${report.meterReading} litres`, 20, 80);

    const bill = calculateBill(report.meterReading);
    doc.text(`Total Bill: Rs. ${bill}`, 20, 100);

    doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, 90);

    // Footer + stamp
    doc.setFontSize(12);
    doc.text('Digitally Approved by Jal Vibhaag', 20, 270);
    doc.addImage('/stamp.png', 'PNG', 140, 180, 40, 40);

    doc.save('MonthlyWaterBill.pdf');
  };

  return (
    <div className="admin-dashboard-container">
      <h2>💰 Monthly Bills Overview</h2>
      {loading ? (
        <p>Loading reports...</p>
      ) : reports.length === 0 ? (
        <p>No reports available.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Contact</th>
              <th>Usage (Litres)</th>
              <th>Monthly Bill (₹)</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((report, index) => (
              <tr key={index}>
                <td>{report.name || '—'}</td>
                <td>{report.contact || '—'}</td>
                <td>{report.meterReading || '—'}</td>
                <td>₹{calculateBill(report.meterReading)}</td>
                <td>
                  <button onClick={() => exportBillPDF(report)}>Download PDF</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminBillsPage;
