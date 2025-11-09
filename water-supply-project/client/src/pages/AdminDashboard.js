import React, { useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

const socket = io('http://localhost:5000'); // connect to backend Socket.io

// Common button style
const mainBtn = {
  background: '#2196f3',
  color: '#fff',
  border: 'none',
  fontWeight: 600,
  fontSize: '16px',
  borderRadius: '13px',
  padding: '13px 32px',
  margin: '0 8px 12px 0',
  cursor: 'pointer',
  boxShadow: '0 4px 12px rgba(35,122,190,0.1)',
  transition: 'background 0.20s, transform 0.15s'
};
const mainBtnHover = {
  background: '#176ab7',
  transform: 'scale(1.07)'
};
const iconBtn = {
  background: '#fff',
  color: '#1976d2',
  border: '2px solid #90caf9',
  borderRadius: '8px',
  fontSize: '20px',
  cursor: 'pointer',
  padding: '8px 13px',
  margin: '0 2px',
  transition: 'background 0.17s, color 0.18s, border-color 0.17s, transform 0.15s'
};
const iconBtnHover = {
  background: '#1976d2',
  color: '#fff',
  borderColor: '#176ab7',
  transform: 'scale(1.13)'
};

const AdminDashboard = () => {
  const [requests, setRequests] = useState([]);
  const [removalRequests, setRemovalRequests] = useState([]);
  const [reports, setReports] = useState([]);
  const [bills, setBills] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [emergencies, setEmergencies] = useState([]);
  const [showEmergenciesOnly, setShowEmergenciesOnly] = useState(false);

  // Hover state
  const [hoverTop, setHoverTop] = useState('');
  const [hoverActionId, setHoverActionId] = useState('');
  const [hoverRemoveId, setHoverRemoveId] = useState('');
  const [hoverEmergencyActionId, setHoverEmergencyActionId] = useState('');
  const [hoverReportId, setHoverReportId] = useState('');
  const [hoverBillId, setHoverBillId] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [connRes, removalRes, reportRes, billRes, feedbackRes, emergencyRes] = await Promise.all([
          fetch("http://localhost:5000/api/connection-request"),
          fetch("http://localhost:5000/api/remove-connection"),
          fetch("http://localhost:5000/api/water-report"),
          fetch("http://localhost:5000/api/bills"),
          fetch("http://localhost:5000/api/feedback"),
          fetch("http://localhost:5000/api/emergency")
        ]);
        const [connData, removalData, reportData, billData, feedbackData, emergencyData] = await Promise.all([
          connRes.json(),
          removalRes.json(),
          reportRes.json(),
          billRes.json(),
          feedbackRes.json(),
          emergencyRes.json()
        ]);
        setRequests(connData);
        setRemovalRequests(removalData);
        setReports(reportData);
        setBills(billData);
        setFeedbacks(feedbackData);
        setEmergencies(emergencyData);
      } catch (err) {
        console.error("Data fetch error:", err);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    socket.on('new-emergency', (emergency) => {
      setEmergencies(prev => [emergency, ...prev]);
    });
    return () => socket.off('new-emergency');
  }, []);

  const updateBillStatus = async (id, status) => {
    try {
      const res = await fetch(`http://localhost:5000/api/bills/${id}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        const updated = await res.json();
        setBills(prev => prev.map(bill => bill._id === id ? updated : bill));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteBill = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/bills/${id}`, { method: 'DELETE' });
      if (res.ok) setBills(prev => prev.filter(bill => bill._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const res = await fetch(`http://localhost:5000/api/connection-request/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setRequests(prev =>
          prev.map(req => req._id === id ? { ...req, status: newStatus } : req)
        );
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/connection-request/${id}`, { method: 'DELETE' });
      if (res.ok) setRequests(prev => prev.filter(req => req._id !== id));
    } catch (err) { console.error(err); }
  };

  const handleRemoveDelete = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/remove-connection/${id}`, { method: 'DELETE' });
      if (res.ok) setRemovalRequests(prev => prev.filter(req => req._id !== id));
    } catch (err) { console.error(err); }
  };

  const handleReportDelete = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/water-report/${id}`, { method: 'DELETE' });
      if (res.ok) setReports(prev => prev.filter(r => r._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ Emergency Actions: Accept, Reject, Delete
  const handleEmergencyStatus = async (id, newStatus) => {
    try {
      const res = await fetch(`http://localhost:5000/api/emergency/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        const updated = await res.json();
        setEmergencies(prev => prev.map(e => e._id === id ? updated : e));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleEmergencyDelete = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/emergency/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setEmergencies(prev => prev.filter(e => e._id !== id));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const downloadCSV = () => {
    const headers = ["Name", "Address", "Contact", "Purpose", "Status"];
    const rows = requests.map(r => [r.name, r.address, r.contact, r.purpose, r.status]);
    let csvContent = "data:text/csv;charset=utf-8," + headers.join(",") + "\n" +
      rows.map(e => e.join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "all_users.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const generatePDF = () => {
    const doc = new jsPDF();
    doc.text("Monthly Water Management Report", 14, 10);
    doc.autoTable({
      head: [["Name", "Contact", "Month", "Consumption (L)", "Amount", "Status"]],
      body: bills.map(b => [b.name, b.contact, b.month, b.consumption, `₹${b.amount}`, b.status])
    });
    doc.save("monthly_report.pdf");
  };

  const toggleEmergencyView = () => setShowEmergenciesOnly(prev => !prev);

  const topBtnWrap = {
    display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'flex-start', gap: '22px',
    margin: '14px 0 30px 0',
    padding: '6px 0'
  };

  return (
    <div className="admin-dashboard-container" style={{fontFamily:'Inter,sans-serif',padding:'27px'}}>
      <h1 style={{marginBottom:'10px',textAlign:'center',color:'#1976d2'}}>🛠 Admin Dashboard</h1>

      {/* Top Buttons */}
      <div style={topBtnWrap}>
        <button
          style={hoverTop==='download' ? {...mainBtn, ...mainBtnHover} : mainBtn}
          onMouseEnter={()=>setHoverTop('download')}
          onMouseLeave={()=>setHoverTop('')}
          onClick={downloadCSV}
        >⬇ Download All New Connection Requests</button>
        <button
          style={hoverTop==='report' ? {...mainBtn, ...mainBtnHover} : mainBtn}
          onMouseEnter={()=>setHoverTop('report')}
          onMouseLeave={()=>setHoverTop('')}
          onClick={generatePDF}
        >📄 Generate Monthly Report</button>
        <button
          style={hoverTop==='emergency' ? {...mainBtn, ...mainBtnHover} : mainBtn}
          onMouseEnter={()=>setHoverTop('emergency')}
          onMouseLeave={()=>setHoverTop('')}
          onClick={toggleEmergencyView}
        >{showEmergenciesOnly ? "🔙 Show All Data" : "🚨 Emergency Alerts Only"}</button>
      </div>

      {/* Emergency Section */}
      <div className="emergency-section card-section" style={{background:'#fff',padding:'20px',borderRadius:'15px',boxShadow:'0 6px 26px rgba(30,70,130,.10)',marginTop:'24px'}}>
        <h3 style={{marginBottom:'14px',color:'#d32f2f'}}>🚨 Emergency Requests</h3>
        {emergencies.length === 0 ? <p>No emergencies</p> : (
          <table style={{width:'100%',margin:'auto',borderCollapse:'collapse'}}>
            <thead>
              <tr style={{background:'#e3f2fd',fontWeight:600}}>
                <th>Name</th><th>Contact</th><th>Message</th><th>Status</th><th>Time</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {emergencies.map((e, i) => (
                <tr key={e._id || i} style={{borderBottom:'1px solid #eee'}}>
                  <td>{e.name}</td>
                  <td>{e.contact}</td>
                  <td>{e.message || '—'}</td>
                  <td>{e.status || 'Pending'}</td>
                  <td>{new Date(e.createdAt).toLocaleString()}</td>
                  <td>
                    <button
                      style={hoverEmergencyActionId===e._id+'accept' ? {...iconBtn,...iconBtnHover} : iconBtn}
                      onMouseEnter={()=>setHoverEmergencyActionId(e._id+'accept')}
                      onMouseLeave={()=>setHoverEmergencyActionId('')}
                      onClick={()=>handleEmergencyStatus(e._id,'Accepted')}
                      disabled={e.status === 'Accepted'}
                      title="Accept"
                    >✅</button>
                    <button
                      style={hoverEmergencyActionId===e._id+'reject' ? {...iconBtn,...iconBtnHover} : iconBtn}
                      onMouseEnter={()=>setHoverEmergencyActionId(e._id+'reject')}
                      onMouseLeave={()=>setHoverEmergencyActionId('')}
                      onClick={()=>handleEmergencyStatus(e._id,'Rejected')}
                      disabled={e.status === 'Rejected'}
                      title="Reject"
                    >❌</button>
                    <button
                      style={{...iconBtn, marginLeft:'8px'}}
                      onClick={()=>handleEmergencyDelete(e._id)}
                      title="Delete"
                    >🗑️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Recent Water Usage Reports */}
      <div className="report-table card-section" style={{background:'#fff',padding:'20px',borderRadius:'15px',boxShadow:'0 6px 26px rgba(30,70,130,.10)',marginTop:'28px'}}>
        <h3 style={{marginBottom:'14px'}}>📄 Recent Water Usage Reports</h3>
        {reports.length === 0 ? <p>No reports available</p> : (
          <table style={{width:'100%',margin:'auto',borderCollapse:'collapse'}}>
            <thead>
              <tr style={{background:'#e3f2fd',fontWeight:600}}>
                <th>Name</th><th>Contact</th><th>Meter Reading</th><th>Remarks</th><th>Date</th><th>Action</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((r, i) => (
                <tr key={r._id || i} style={{borderBottom:'1px solid #eee'}}>
                  <td>{r.name}</td>
                  <td>{r.contact}</td>
                  <td>{r.meterReading}</td>
                  <td>{r.remarks || '—'}</td>
                  <td>{new Date(r.createdAt).toLocaleDateString()}</td>
                  <td>
                    <button
                      style={hoverReportId===r._id ? {...iconBtn,...iconBtnHover} : iconBtn}
                      onMouseEnter={()=>setHoverReportId(r._id)}
                      onMouseLeave={()=>setHoverReportId('')}
                      onClick={() => handleReportDelete(r._id)}
                      title="Delete"
                    >🗑️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
        <>
          {/* Connection Requests */}
          <div className="connection-requests card-section" style={{background:'#fff',padding:'20px',borderRadius:'15px',boxShadow:'0 6px 26px rgba(30,70,130,.10)',marginTop:'28px'}}>
            <h3 style={{marginBottom:'14px'}}>📝 New Connection Requests</h3>
            {requests.length === 0 ? <p>No new requests</p> : (
              <table style={{width:'100%',margin:'auto',borderCollapse:'collapse'}}>
                <thead>
                  <tr style={{background:'#e3f2fd',fontWeight:600}}>
                    <th>Name</th><th>Address</th><th>Contact</th><th>Purpose</th><th>Message</th><th>Status</th><th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {requests.map((req, i) => (
                    <tr key={req._id || i} style={{borderBottom:'1px solid #eee'}}>
                      <td>{req.name}</td>
                      <td>{req.address}</td>
                      <td>{req.contact}</td>
                      <td>{req.purpose}</td>
                      <td>{req.message || '—'}</td>
                      <td>{req.status}</td>
                      <td>
                        <button
                          style={hoverActionId===req._id+'approve' ? {...iconBtn,...iconBtnHover} : iconBtn}
                          onMouseEnter={()=>setHoverActionId(req._id+'approve')}
                          onMouseLeave={()=>setHoverActionId('')}
                          onClick={() => handleStatusChange(req._id, 'Approved')}
                          disabled={req.status === 'Approved'}
                          title="Approve"
                        >✅</button>
                        <button
                          style={hoverActionId===req._id+'reject' ? {...iconBtn,...iconBtnHover} : iconBtn}
                          onMouseEnter={()=>setHoverActionId(req._id+'reject')}
                          onMouseLeave={()=>setHoverActionId('')}
                          onClick={() => handleStatusChange(req._id, 'Rejected')}
                          disabled={req.status === 'Rejected'}
                          title="Reject"
                        >❌</button>
                        <button
                          style={hoverActionId===req._id+'delete' ? {...iconBtn,...iconBtnHover} : iconBtn}
                          onMouseEnter={()=>setHoverActionId(req._id+'delete')}
                          onMouseLeave={()=>setHoverActionId('')}
                          onClick={() => handleDelete(req._id)}
                          title="Delete"
                        >🗑️</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {/* Removal Requests */}
          <div className="removal-requests card-section" style={{background:'#fff',padding:'20px',borderRadius:'15px',boxShadow:'0 6px 26px rgba(30,70,130,.10)',marginTop:'28px'}}>
            <h3 style={{marginBottom:'14px'}}>🗑️ Water Connection Removal Requests</h3>
            {removalRequests.length === 0 ? <p>No removal requests</p> : (
              <table style={{width:'100%',margin:'auto',borderCollapse:'collapse'}}>
                <thead>
                  <tr style={{background:'#e3f2fd',fontWeight:600}}>
                    <th>Name</th><th>Contact</th><th>Reason</th><th>Date</th><th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {removalRequests.map((req, i) => (
                    <tr key={req._id || i} style={{borderBottom:'1px solid #eee'}}>
                      <td>{req.name}</td>
                      <td>{req.contact}</td>
                      <td>{req.reason}</td>
                      <td>{new Date(req.date).toLocaleDateString()}</td>
                      <td>
                        <button
                          style={hoverRemoveId===req._id ? {...iconBtn,...iconBtnHover} : iconBtn}
                          onMouseEnter={()=>setHoverRemoveId(req._id)}
                          onMouseLeave={()=>setHoverRemoveId('')}
                          onClick={() => handleRemoveDelete(req._id)}
                          title="Delete"
                        >🗑️</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {/* Monthly Bills */}
         <div className="bill-table card-section" style={{background:'#fff',padding:'20px',borderRadius:'15px',boxShadow:'0 6px 26px rgba(30,70,130,.10)',marginTop:'28px'}}>
            <h3 style={{marginBottom:'14px'}}>💸 Generated Monthly Bills</h3>
            {bills.length === 0 ? <p>No bills generated yet</p> : (
              <table style={{width:'100%',margin:'auto',borderCollapse:'collapse'}}>
                <thead>
                  <tr style={{background:'#e3f2fd',fontWeight:600}}>
                    <th>Name</th><th>Contact</th><th>Month</th><th>Consumption</th><th>Amount</th><th>Status</th><th>Date</th><th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {bills.map((bill, i) => (
                    <tr key={bill._id || i} style={{borderBottom:'1px solid #eee'}}>
                      <td>{bill.name}</td>
                      <td>{bill.contact}</td>
                      <td>{bill.month}</td>
                      <td>{bill.consumption} L</td>
                      <td>₹{bill.amount.toFixed(2)}</td>
                      <td>{bill.status}</td>
                      <td>{new Date(bill.date).toLocaleDateString()}</td>
                      <td>
                        <button
                           style={hoverBillId===bill._id+'pending' ? {...iconBtn,...iconBtnHover} : iconBtn}
                      onMouseEnter={()=>setHoverBillId(bill._id+'pending')}
                      onMouseLeave={()=>setHoverBillId('')}
                      disabled={bill.status === 'Pending'}
                      onClick={() => updateBillStatus(bill._id, 'Pending')}
                      title="Set Pending"
                    >⏳</button>
                        <button
                        style={hoverBillId===bill._id+'complete' ? {...iconBtn,...iconBtnHover} : iconBtn}
                      onMouseEnter={()=>setHoverBillId(bill._id+'complete')}
                      onMouseLeave={()=>setHoverBillId('')}
                      disabled={bill.status === 'Completed'}
                      onClick={() => updateBillStatus(bill._id, 'Completed')}
                      title="Set Completed"
                    >✅</button>
                    <button
                      style={{...iconBtn, marginLeft:'8px'}}
                      onClick={()=>handleDeleteBill(bill._id)}
                      title="Delete"
                    >🗑️</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {/* User Feedback */}
          <div className="feedback-section card-section" style={{background:'#fff',padding:'20px',borderRadius:'15px',boxShadow:'0 6px 26px rgba(30,70,130,.10)',marginTop:'28px',marginBottom:'40px'}}>
            <h3 style={{marginBottom:'14px'}}>🗣️ User Feedback</h3>
            {feedbacks.length === 0 ? <p>No feedback submitted</p> : (
              <table style={{width:'100%',margin:'auto',borderCollapse:'collapse'}}>
                <thead>
                  <tr style={{background:'#e3f2fd',fontWeight:600}}>
                    <th>Name</th><th>Email</th><th>Message</th><th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {feedbacks.map((f, i) => (
                    <tr key={f._id || i} style={{borderBottom:'1px solid #eee'}}>
                      <td>{f.name}</td>
                      <td>{f.email}</td>
                      <td>{f.message}</td>
                      <td>{new Date(f.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </>
      )
    </div>
  );
};

export default AdminDashboard;
