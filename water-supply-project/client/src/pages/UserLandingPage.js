import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import jsPDF from 'jspdf';

// SVG Bubble Wave background as a React component
const WaveBackground = () => (
  <svg
    viewBox="0 0 1440 320"
    style={{
      width: '100%',
      height: '170px',
      position: 'absolute',
      left: 0,
      bottom: 0,
      zIndex: 0
    }}
    preserveAspectRatio="none"
  >
    <path
      fill="#2196f3"
      fillOpacity="0.3"
      d="M0,160L60,138.7C120,117,240,75,360,85.3C480,96,600,160,720,154.7C840,149,960,75,1080,42.7C1200,11,1320,21,1380,26.7L1440,32V320H1380C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
    ></path>
    <circle cx="1200" cy="240" r="22" fill="#2196f3" opacity="0.5">
      <animate
        attributeName="cy"
        values="240;270;240"
        dur="3s"
        repeatCount="indefinite"
      />
    </circle>
    <circle cx="180" cy="190" r="14" fill="#2196f3" opacity="0.28">
      <animate
        attributeName="cy"
        values="190;250;190"
        dur="2.5s"
        repeatCount="indefinite"
      />
    </circle>
    <circle cx="540" cy="130" r="18" fill="#2196f3" opacity="0.35">
      <animate
        attributeName="cy"
        values="130;180;130"
        dur="3.5s"
        repeatCount="indefinite"
      />
    </circle>
  </svg>
);

const MyActivity = ({ userId }) => {
  const [activities, setActivities] = useState([]);
  useEffect(() => {
    if (!userId) return;
    fetch(`http://localhost:5000/api/activity/${userId}`)
      .then(res => res.json())
      .then(data => Array.isArray(data) && setActivities(data))
      .catch(err => console.error("❌ Error fetching activity:", err));
  }, [userId]);
  return (
    <div style={{
      background: 'rgba(255, 255, 255, 0.9)',
      padding: '30px',
      borderRadius: '18px',
      marginTop: '25px',
      boxShadow: '0 10px 25px rgba(0,0,0,0.15)',
      width: '90%',
      maxWidth: '700px',
      textAlign: 'left'
    }}>
      <h3 style={{ marginBottom: '15px' }}>📋 Recent Activities</h3>
      {activities.length === 0 ? <p>No activity found</p> : (
        <ul style={{ listStyle: 'none', padding: 0, maxHeight: '300px', overflowY: 'auto' }}>
          {activities.map(act => (
            <li key={act._id} style={{ padding: '8px 0', borderBottom: '1px dashed #999', fontSize: '15px' }}>
              {act.action} ({new Date(act.timestamp).toLocaleString()})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

// All button hover/animation styles
const buttonHoverStyles = {
  go: { backgroundColor: '#388e3c', transform: 'scale(1.10)' },
  connection: { backgroundColor: '#1976d2', transform: 'scale(1.10)' },
  remove: { backgroundColor: '#c62828', transform: 'scale(1.10)' },
  report: { backgroundColor: '#f57c00', transform: 'scale(1.10)' },
  bill: { backgroundColor: '#7b1fa2', transform: 'scale(1.10)' },
  activity: { backgroundColor: '#303f9f', transform: 'scale(1.10)' },
  contact: { backgroundColor: '#0097a7', transform: 'scale(1.10)' },
  feedback: { backgroundColor: '#ad1457', transform: 'scale(1.10)' },
  emergency: { backgroundColor: '#e64a19', transform: 'scale(1.10)' },
  assistant: {
    backgroundColor: '#1976d2',
    boxShadow: '0 0 0 8px #2196f330, 0 2px 12px rgba(0,0,0,0.18)',
    transform: 'scale(1.12) rotate(-7deg)'
  }
};

const buttonStyles = {
  go:        { backgroundColor: '#4CAF50', color:'#fff', padding:'18px', borderRadius:'16px', fontSize:'16px', fontWeight:600, border:'none', cursor:'pointer', boxShadow:'0 6px 12px rgba(0,0,0,0.15)', margin:'5px', transition:'transform 0.2s, background-color 0.2s' },
  connection:{ backgroundColor:'#2196f3', color:'#fff', padding:'18px', borderRadius:'16px', fontSize:'16px', fontWeight:600, border:'none', cursor:'pointer', boxShadow:'0 6px 12px rgba(0,0,0,0.15)', margin:'5px', transition:'transform 0.2s, background-color 0.2s' },
  remove:    { backgroundColor:'#f44336', color:'#fff', padding:'18px', borderRadius:'16px', fontSize:'16px', fontWeight:600, border:'none', cursor:'pointer', boxShadow:'0 6px 12px rgba(0,0,0,0.15)', margin:'5px', transition:'transform 0.2s, background-color 0.2s' },
  report:    { backgroundColor:'#ff9800', color:'#fff', padding:'18px', borderRadius:'16px', fontSize:'16px', fontWeight:600, border:'none', cursor:'pointer', boxShadow:'0 6px 12px rgba(0,0,0,0.15)', margin:'5px', transition:'transform 0.2s, background-color 0.2s' },
  bill:      { backgroundColor:'#9c27b0', color:'#fff', padding:'18px', borderRadius:'16px', fontSize:'16px', fontWeight:600, border:'none', cursor:'pointer', boxShadow:'0 6px 12px rgba(0,0,0,0.15)', margin:'5px', transition:'transform 0.2s, background-color 0.2s' },
  activity:  { backgroundColor:'#3f51b5', color:'#fff', padding:'18px', borderRadius:'16px', fontSize:'16px', fontWeight:600, border:'none', cursor:'pointer', boxShadow:'0 6px 12px rgba(0,0,0,0.15)', margin:'5px', transition:'transform 0.2s, background-color 0.2s' },
  contact:   { backgroundColor:'#00bcd4', color:'#fff', padding:'18px', borderRadius:'16px', fontSize:'16px', fontWeight:600, border:'none', cursor:'pointer', boxShadow:'0 6px 12px rgba(0,0,0,0.15)', margin:'5px', transition:'transform 0.2s, background-color 0.2s' },
  feedback:  { backgroundColor:'#e91e63', color:'#fff', padding:'18px', borderRadius:'16px', fontSize:'16px', fontWeight:600, border:'none', cursor:'pointer', boxShadow:'0 6px 12px rgba(0,0,0,0.15)', margin:'5px', transition:'transform 0.2s, background-color 0.2s' },
  emergency: { backgroundColor:'#ff5722', color:'#fff', padding:'18px', borderRadius:'16px', fontSize:'16px', fontWeight:600, border:'none', cursor:'pointer', boxShadow:'0 6px 12px rgba(0,0,0,0.15)', margin:'5px', transition:'transform 0.2s, background-color 0.2s' },
  assistant: {
    background:'#1976d2',
    border: 'none',
    borderRadius: '50%',
    width: '60px',
    height: '60px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 6px 14px rgba(0,0,0,0.18)',
    transition: 'transform 0.25s cubic-bezier(.78,-0.08,.33,1.07),box-shadow 0.22s,background-color 0.26s',
    position:'relative',
    overflow:'hidden',
    padding:0,
    marginTop: '10px',
    cursor:'pointer'
  }
};

const submitHover = { background:'#176ab7', transform:'scale(1.10)' };
const submitBtnStyle = { padding:'12px', borderRadius:'10px', border:'none', background:'#2196f3', color:'#fff', fontWeight:'bold', cursor:'pointer', transition:'transform 0.2s, background-color 0.2s' };

const UserLandingPage = () => {
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");
  const [visibleForm, setVisibleForm] = useState('');
  const [showContact, setShowContact] = useState(false);
  const [showEmergency, setShowEmergency] = useState(false);
  const [emergencyData, setEmergencyData] = useState({ name: '', contact: '', address: '', message: '' });
  const [showChat, setShowChat] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState([
    { sender: 'vaani', text: "Hello! I'm Vaani 🤖, your water supply assistant. How can I help you today?" }
  ]);
  const [formData, setFormData] = useState({ name: '', address: '', contact: '', purpose: '', message: '' });
  const [removeData, setRemoveData] = useState({ name: '', contact: '', reason: '' });
  const [reportData, setReportData] = useState({ name: '', contact: '', meterReading: '', remarks: '' });
  const [billData, setBillData] = useState({ name: '', contact: '', month: '', consumption: '' });
  const [feedbackData, setFeedbackData] = useState({ name: '', email: '', message: '' });

  // Hover states for main buttons and submit buttons
  const [hoveredBtn, setHoveredBtn] = useState('');
  const [submitHoverAdd, setSubmitHoverAdd] = useState(false);
  const [submitHoverRemove, setSubmitHoverRemove] = useState(false);
  const [submitHoverReport, setSubmitHoverReport] = useState(false);
  const [submitHoverBill, setSubmitHoverBill] = useState(false);
  const [submitHoverFeedback, setSubmitHoverFeedback] = useState(false);
  const [submitHoverEmergency, setSubmitHoverEmergency] = useState(false);
  // Hover state for assistant button
  const [hoverAssistant, setHoverAssistant] = useState(false);

  const contactInfo = {
    phone: "+91-1234567890",
    email: "support@jalvibhaag.up.gov.in",
    location: "Jal Bhawan, Lucknow, Uttar Pradesh"
  };

  const isValidContact = (contact) => /^[0-9]{10}$/.test(contact);
  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleChange = (e, setData) => {
    const { name, value } = e.target;
    if (name === 'contact') {
      if (/^\d{0,10}$/.test(value)) setData(prev => ({ ...prev, [name]: value }));
    } else setData(prev => ({ ...prev, [name]: value }));
  };

  const generateBillPDF = (data, amount) => {
    const doc = new jsPDF();
    doc.setDrawColor(0);
    doc.setLineWidth(1.5);
    doc.rect(10, 10, 190, 270);
    doc.setFontSize(20).setFont('helvetica', 'bold').text('Jal Vibhaag - Uttar Pradesh', 60, 25);
    doc.setTextColor(200).setFontSize(40).text('Jal Vibhaag', 90, 150, { angle: 45 });
    doc.setTextColor(0).setFontSize(14).setFont('helvetica', 'normal');
    doc.text(`Name: ${data.name}`, 20, 50);
    doc.text(`Contact: ${data.contact}`, 20, 65);
    doc.text(`Month: ${data.month}`, 20, 80);
    doc.text(`Consumption: ${data.consumption} Litres`, 20, 95);
    doc.text(`Amount Due: Rs. ${amount.toFixed(2)}`, 20, 110);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, 125);
    doc.setFontSize(12).text('Digitally Approved by Jal Vibhaag', 20, 270);
    doc.addImage('/stamp.png', 'PNG', 140, 180, 40, 40);
    doc.save('WaterBill.pdf');
  };

  const toggleForm = (form) => {
    setShowContact(false);
    setVisibleForm(visibleForm === form ? '' : form);
  };

  const handleEmergencySubmit = async () => {
    if (!isValidContact(emergencyData.contact)) return alert("❌ Invalid contact number");
    try {
      const res = await fetch('http://localhost:5000/api/emergency', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...emergencyData, userId })
      });
      if (res.ok) {
        alert("✅ Emergency request sent successfully!");
        setEmergencyData({ name: '', contact: '', address: '', message: '' });
        setShowEmergency(false);
      } else alert("❌ Failed to send emergency request");
    } catch (err) {
      console.error("❌ Emergency request error:", err);
      alert("❌ Error sending emergency request");
    }
  };

  const handleSendMessage = async () => {
    if (!chatInput.trim()) return;
    const newMessage = { sender: 'user', text: chatInput };
    setMessages(prev => [...prev, newMessage]);
    setChatInput('');
    setMessages(prev => [...prev, { sender: 'vaani', text: "⏳ Thinking..." }]);
    try {
      const res = await fetch('http://localhost:5000/api/openai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: chatInput })
      });
      const data = await res.json();
      setMessages(prev => prev.map(msg => msg.text === "⏳ Thinking..." ? { sender: 'vaani', text: data.reply } : msg));
    } catch (err) {
      console.error("❌ GPT Error:", err);
      setMessages(prev => prev.map(msg => msg.text === "⏳ Thinking..." ? { sender: 'vaani', text: "❌ Something went wrong. Try again." } : msg));
    }
  };

  const formStyle = { background:'rgba(255,255,255,0.95)', padding:'25px', borderRadius:'16px', margin:'20px auto', maxWidth:'500px', display:'flex', flexDirection:'column', gap:'15px', boxShadow:'0 6px 20px rgba(0,0,0,0.1)' };
  const inputStyle = { padding:'12px', borderRadius:'10px', border:'1px solid #ccc', fontSize:'15px' };
  const emergencyModalOverlay = { position:'fixed', top:0, left:0, width:'100%', height:'100%', background:'rgba(0,0,0,0.6)', display:'flex', justifyContent:'center', alignItems:'center', zIndex:1000 };
  const emergencyModalStyle = { background:'#fff', padding:'25px', borderRadius:'16px', width:'90%', maxWidth:'500px', display:'flex', flexDirection:'column', gap:'15px' };

  // For layout flex wrap
  const mainBtnRow = {
    display:'flex',
    flexWrap:'wrap',
    justifyContent:'center',
    alignItems:'center',
    gap:'15px',
    marginBottom:'10px'
  };
  const bottomBtnRow = {
    display:'flex',
    flexWrap:'wrap',
    justifyContent:'center',
    alignItems:'center',
    gap:'15px',
    marginBottom:'40px',
    marginTop:'0px'
  };

  return (
    <div style={{ position:'relative', minHeight:'100vh', textAlign:'center', background:'#e3faff', backgroundImage:'url("/assets/my-image.png")', backgroundSize:'cover', backgroundPosition:'center', padding:'30px', overflow:'hidden' }}>
      <WaveBackground />
      <h2 style={{ fontSize:'36px', color:'#0d47a1', marginBottom:'40px' }}>👋 Welcome to Water Supply App</h2>
      {/* Row 1 - Main buttons */}
      <div style={mainBtnRow}>
        <button
          style={hoveredBtn==='go' ? {...buttonStyles.go, ...buttonHoverStyles.go} : buttonStyles.go}
          onMouseEnter={()=>setHoveredBtn('go')}
          onMouseLeave={()=>setHoveredBtn('')}
          onClick={()=>navigate('/dashboard')}
        >Go to Dashboard</button>
        <button
          style={hoveredBtn==='connection' ? {...buttonStyles.connection, ...buttonHoverStyles.connection} : buttonStyles.connection}
          onMouseEnter={()=>setHoveredBtn('connection')}
          onMouseLeave={()=>setHoveredBtn('')}
          onClick={()=>toggleForm('add')}
        >{visibleForm==='add'?"Cancel Add":"Add New Water Connection"}</button>
        <button
          style={hoveredBtn==='remove' ? {...buttonStyles.remove, ...buttonHoverStyles.remove} : buttonStyles.remove}
          onMouseEnter={()=>setHoveredBtn('remove')}
          onMouseLeave={()=>setHoveredBtn('')}
          onClick={()=>toggleForm('remove')}
        >{visibleForm==='remove'?"Cancel Remove":"Remove Connection"}</button>
        <button
          style={hoveredBtn==='report' ? {...buttonStyles.report, ...buttonHoverStyles.report} : buttonStyles.report}
          onMouseEnter={()=>setHoveredBtn('report')}
          onMouseLeave={()=>setHoveredBtn('')}
          onClick={()=>toggleForm('report')}
        >{visibleForm==='report'?"Cancel Report":"Submit Water Report"}</button>
        <button
          style={hoveredBtn==='bill' ? {...buttonStyles.bill, ...buttonHoverStyles.bill} : buttonStyles.bill}
          onMouseEnter={()=>setHoveredBtn('bill')}
          onMouseLeave={()=>setHoveredBtn('')}
          onClick={()=>toggleForm('bill')}
        >{visibleForm==='bill'?"Cancel Bill":"Generate Monthly Bill"}</button>
        <button
          style={hoveredBtn==='activity' ? {...buttonStyles.activity, ...buttonHoverStyles.activity} : buttonStyles.activity}
          onMouseEnter={()=>setHoveredBtn('activity')}
          onMouseLeave={()=>setHoveredBtn('')}
          onClick={()=>toggleForm('activity')}
        >{visibleForm==='activity'?"Hide Activity":"Check Activity"}</button>
      </div>
      {/* Row 2 - Contact and Feedback */}
      <div style={bottomBtnRow}>
        <button
          style={hoveredBtn==='contact' ? {...buttonStyles.contact, ...buttonHoverStyles.contact} : buttonStyles.contact}
          onMouseEnter={()=>setHoveredBtn('contact')}
          onMouseLeave={()=>setHoveredBtn('')}
          onClick={()=>{setShowContact(!showContact); setVisibleForm('');}}
        >{showContact?"Hide Contact Info":"Contact Us"}</button>
        <button
          style={hoveredBtn==='feedback' ? {...buttonStyles.feedback, ...buttonHoverStyles.feedback} : buttonStyles.feedback}
          onMouseEnter={()=>setHoveredBtn('feedback')}
          onMouseLeave={()=>setHoveredBtn('')}
          onClick={()=>toggleForm('feedback')}
        >{visibleForm==='feedback'?"Cancel Feedback":"Feedback"}</button>
        <button
          style={hoveredBtn==='emergency' ? {...buttonStyles.emergency, ...buttonHoverStyles.emergency} : buttonStyles.emergency}
          onMouseEnter={()=>setHoveredBtn('emergency')}
          onMouseLeave={()=>setHoveredBtn('')}
          onClick={()=>setShowEmergency(true)}
        >🚨Request Emergency Tanker</button>
      </div>

      {/* Forms */}
      {/* ... Rest of forms, emergency modal, and chat - code remains same as previous answer, with hover effects applied to submit buttons ... */}

      {visibleForm==='add' && (
        <form style={formStyle} onSubmit={(e)=>{
          e.preventDefault();
          if(!isValidContact(formData.contact)) return alert("❌ Invalid contact");
          fetch('http://localhost:5000/api/connection-request',{
            method:'POST',
            headers:{'Content-Type':'application/json'},
            body:JSON.stringify({...formData,userId})
          }).then(res=>res.json()).then(()=>{
            alert("✅ Connection request submitted!");
            setFormData({name:'',address:'',contact:'',purpose:'',message:''});
            setVisibleForm('');
          }).catch(()=>alert("❌ Failed to submit connection request."));
        }}>
          <input style={inputStyle} name="name" placeholder="Full Name" value={formData.name} onChange={(e)=>handleChange(e,setFormData)} required/>
          <input style={inputStyle} name="address" placeholder="Address" value={formData.address} onChange={(e)=>handleChange(e,setFormData)} required/>
          <input style={inputStyle} name="contact" placeholder="Contact" value={formData.contact} onChange={(e)=>handleChange(e,setFormData)} required/>
          <select style={inputStyle} name="purpose" value={formData.purpose} onChange={(e)=>handleChange(e,setFormData)} required>
            <option value="">-- Purpose --</option>
            <option value="Residential">Residential</option>
            <option value="Commercial">Commercial</option>
          </select>
          <textarea style={inputStyle} name="message" placeholder="Message (optional)" value={formData.message} onChange={(e)=>handleChange(e,setFormData)}/>
          <button
            type="submit"
            style={submitHoverAdd ? {...submitBtnStyle, ...submitHover} : submitBtnStyle}
            onMouseEnter={()=>setSubmitHoverAdd(true)}
            onMouseLeave={()=>setSubmitHoverAdd(false)}
          >Submit Request</button>
        </form>
      )}
      {visibleForm==='remove' && (
        <form style={formStyle} onSubmit={(e)=>{
          e.preventDefault();
          if(!isValidContact(removeData.contact)) return alert("❌ Invalid contact");
          fetch('http://localhost:5000/api/remove-connection',{
            method:'POST',
            headers:{'Content-Type':'application/json'},
            body:JSON.stringify({...removeData,userId})
          }).then(res=>res.json()).then(()=>{
            alert("✅ Removal request submitted!");
            setRemoveData({name:'',contact:'',reason:''});
            setVisibleForm('');
          }).catch(()=>alert("❌ Failed to submit removal request."));
        }}>
          <input style={inputStyle} name="name" placeholder="Full Name" value={removeData.name} onChange={(e)=>handleChange(e,setRemoveData)} required/>
          <input style={inputStyle} name="contact" placeholder="Contact" value={removeData.contact} onChange={(e)=>handleChange(e,setRemoveData)} required/>
          <textarea style={inputStyle} name="reason" placeholder="Reason for removal" value={removeData.reason} onChange={(e)=>handleChange(e,setRemoveData)} required/>
          <button
            type="submit"
            style={submitHoverRemove ? {...submitBtnStyle, ...submitHover} : submitBtnStyle}
            onMouseEnter={()=>setSubmitHoverRemove(true)}
            onMouseLeave={()=>setSubmitHoverRemove(false)}
          >Submit Removal</button>
        </form>
      )}
      {visibleForm==='report' && (
        <form style={formStyle} onSubmit={(e)=>{
          e.preventDefault();
          if(!isValidContact(reportData.contact)) return alert("❌ Invalid contact");
          fetch('http://localhost:5000/api/water-report',{
            method:'POST',
            headers:{'Content-Type':'application/json'},
            body:JSON.stringify({...reportData,userId})
          }).then(res=>res.json()).then(()=>{
            alert("✅ Water report submitted!");
            setReportData({name:'',contact:'',meterReading:'',remarks:''});
            setVisibleForm('');
          }).catch(()=>alert("❌ Failed to submit water report."));
        }}>
          <input style={inputStyle} name="name" placeholder="Full Name" value={reportData.name} onChange={(e)=>handleChange(e,setReportData)} required/>
          <input style={inputStyle} name="contact" placeholder="Contact" value={reportData.contact} onChange={(e)=>handleChange(e,setReportData)} required/>
          <input style={inputStyle} name="meterReading" placeholder="Meter Reading (in litres)" value={reportData.meterReading} onChange={(e)=>handleChange(e,setReportData)} required/>
          <textarea style={inputStyle} name="remarks" placeholder="Remarks (optional)" value={reportData.remarks} onChange={(e)=>handleChange(e,setReportData)}/>
          <button
            type="submit"
            style={submitHoverReport ? {...submitBtnStyle, ...submitHover} : submitBtnStyle}
            onMouseEnter={()=>setSubmitHoverReport(true)}
            onMouseLeave={()=>setSubmitHoverReport(false)}
          >Submit Report</button>
        </form>
      )}
      {visibleForm==='bill' && (
        <form style={formStyle} onSubmit={(e)=>{
          e.preventDefault();
          const ratePerLitre=0.005;
          const amount=parseFloat(billData.consumption||0)*ratePerLitre;
          fetch('http://localhost:5000/api/bills',{
            method:'POST',
            headers:{'Content-Type':'application/json'},
            body:JSON.stringify({...billData,userId,amount,status:'Pending',date:new Date()})
          }).then(res=>res.json()).then(()=>{
            alert("✅ Bill generated and saved!");
            generateBillPDF(billData,amount);
            setBillData({name:'',contact:'',month:'',consumption:''});
            setVisibleForm('');
          }).catch(()=>alert("❌ Failed to generate bill."));
        }}>
          <input style={inputStyle} name="name" placeholder="Full Name" value={billData.name} onChange={(e)=>handleChange(e,setBillData)} required/>
          <input style={inputStyle} name="contact" placeholder="Contact" value={billData.contact} onChange={(e)=>handleChange(e,setBillData)} required/>
          <input style={inputStyle} name="month" placeholder="Month (e.g. July)" value={billData.month} onChange={(e)=>handleChange(e,setBillData)} required/>
          <input style={inputStyle} name="consumption" placeholder="Consumption (in litres)" value={billData.consumption} onChange={(e)=>handleChange(e,setBillData)} required/>
          <button
            type="submit"
            style={submitHoverBill ? {...submitBtnStyle, ...submitHover} : submitBtnStyle}
            onMouseEnter={()=>setSubmitHoverBill(true)}
            onMouseLeave={()=>setSubmitHoverBill(false)}
          >Generate Bill & Download</button>
        </form>
      )}
      {visibleForm==='feedback' && (
        <form style={formStyle} onSubmit={(e)=>{
          e.preventDefault();
          if(!isValidEmail(feedbackData.email)) return alert("❌ Invalid email");
          fetch('http://localhost:5000/api/feedback',{
            method:'POST',
            headers:{'Content-Type':'application/json'},
            body:JSON.stringify({...feedbackData,userId})
          }).then(res=>res.json()).then(()=>{
            alert("✅ Feedback submitted!");
            setFeedbackData({name:'',email:'',message:''});
            setVisibleForm('');
          }).catch(()=>alert("❌ Failed to submit feedback."));
        }}>
          <input style={inputStyle} name="name" placeholder="Full Name" value={feedbackData.name} onChange={(e)=>handleChange(e,setFeedbackData)} required/>
          <input style={inputStyle} name="email" type="email" placeholder="Email" value={feedbackData.email} onChange={(e)=>handleChange(e,setFeedbackData)} required/>
          <textarea style={inputStyle} name="message" placeholder="Your feedback" value={feedbackData.message} onChange={(e)=>handleChange(e,setFeedbackData)} required/>
          <button
            type="submit"
            style={submitHoverFeedback ? {...submitBtnStyle, ...submitHover} : submitBtnStyle}
            onMouseEnter={()=>setSubmitHoverFeedback(true)}
            onMouseLeave={()=>setSubmitHoverFeedback(false)}
          >Send Feedback</button>
        </form>
      )}
      {showEmergency && (
        <div style={emergencyModalOverlay} onClick={()=>setShowEmergency(false)}>
          <div style={emergencyModalStyle} onClick={e=>e.stopPropagation()}>
            <h3>🚨 Emergency Water Tanker Request</h3>
            <p>Your request will be sent immediately to the water supply department.</p>
            <input style={inputStyle} name="name" placeholder="Full Name" value={emergencyData.name} onChange={(e)=>handleChange(e,setEmergencyData)} />
            <input style={inputStyle} name="contact" placeholder="Contact Number" value={emergencyData.contact} onChange={(e)=>handleChange(e,setEmergencyData)} />
            <input style={inputStyle} name="address" placeholder="Address" value={emergencyData.address} onChange={(e)=>handleChange(e,setEmergencyData)} />
            <textarea style={inputStyle} name="message" placeholder="Additional Message (optional)" value={emergencyData.message} onChange={(e)=>handleChange(e,setEmergencyData)} />
            <button
              style={submitHoverEmergency ? {...submitBtnStyle, ...submitHover} : submitBtnStyle}
              onMouseEnter={()=>setSubmitHoverEmergency(true)}
              onMouseLeave={()=>setSubmitHoverEmergency(false)}
              onClick={handleEmergencySubmit}
            >Confirm Request</button>
            <button style={{...submitBtnStyle, background:'#f44336'}} onClick={()=>setShowEmergency(false)}>Cancel</button>
          </div>
        </div>
      )}
      {visibleForm==='activity' && <MyActivity userId={userId} />}
      {showContact && (
        <div style={{background:'rgba(255,255,255,0.9)', padding:'25px', borderRadius:'16px', width:'90%', maxWidth:'500px', margin:'20px auto', boxShadow:'0 6px 20px rgba(0,0,0,0.1)'}}>
          <h3>📞 Contact Us</h3>
          <p><strong>Phone:</strong> {contactInfo.phone}</p>
          <p><strong>Email:</strong> {contactInfo.email}</p>
          <p><strong>Location:</strong> {contactInfo.location}</p>
        </div>
      )}
      {/* Chatbot Assistant Button with animation + hover */}
      <div style={{position:'fixed', bottom:'30px', right:'30px', zIndex:1000}}>
        {showChat && (
          <div style={{width:'300px', background:'#fff', borderRadius:'16px', boxShadow:'0 6px 25px rgba(0,0,0,0.2)', display:'flex', flexDirection:'column'}}>
            <div style={{background:'#2196f3', color:'#fff', padding:'10px', borderTopLeftRadius:'16px', borderTopRightRadius:'16px', fontWeight:'bold'}}>🤖 Vaani (Assistant)</div>
            <div style={{flex:1, padding:'10px', maxHeight:'250px', overflowY:'auto'}}>
              {messages.map((msg,i)=>(
                <div key={i} style={{textAlign: msg.sender==='user'?'right':'left', margin:'5px 0'}}>
                  <span style={{display:'inline-block', background: msg.sender==='user'?'#4caf50':'#e0e0e0', color: msg.sender==='user'?'#fff':'#000', padding:'8px 12px', borderRadius:'16px', maxWidth:'80%'}}>{msg.text}</span>
                </div>
              ))}
            </div>
            <div style={{display:'flex', borderTop:'1px solid #ccc'}}>
              <input type="text" value={chatInput} onChange={(e)=>setChatInput(e.target.value)} placeholder="Type your message..." style={{flex:1, padding:'10px', border:'none', borderRadius:'0 0 0 16px'}} onKeyDown={(e)=>e.key==='Enter' && handleSendMessage()} />
              <button style={{padding:'10px', background:'#2196f3', color:'#fff', border:'none', borderRadius:'0 0 16px 0'}} onClick={handleSendMessage}>Send</button>
            </div>
          </div>
        )}
        <button
          onClick={()=>setShowChat(!showChat)}
          style={hoverAssistant ? {...buttonStyles.assistant, ...buttonHoverStyles.assistant} : buttonStyles.assistant}
          onMouseEnter={()=>setHoverAssistant(true)}
          onMouseLeave={()=>setHoverAssistant(false)}
        >
          {/* Bubble pulse animation */}
          <span style={{
            position:'absolute',
            left:12,
            top:15,
            width:'34px',
            height:'34px',
            background:'rgba(33,150,243,0.18)',
            borderRadius:'50%',
            opacity: hoverAssistant ? 1 : 0,
            pointerEvents:'none',
            transition:'opacity 0.3s',
            animation: hoverAssistant ? 'bubblePulse 0.7s' : 'none'
          }} />
          {/* Assistant icon */}
          <img src="/robot-white.png" alt="Vaani" style={{position:'relative', zIndex:2, width:'60%', height:'60%', transition:'transform 0.35s', transform: hoverAssistant ? 'scale(1.18) rotate(-7deg)' : 'none'}}/>
        </button>
        {/* Bubble pulse keyframes (inject via <style> tag once) */}
        <style>
          {`
            @keyframes bubblePulse {
              0% { transform: scale(1); opacity:0.2; }
              50% { transform: scale(1.23); opacity:0.35; }
              100% { transform: scale(1); opacity:1; }
            }
          `}
        </style>
      </div>
    </div>
  );
};

export default UserLandingPage;
