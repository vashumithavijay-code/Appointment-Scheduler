import React, { useState, useEffect, useCallback } from 'react';
import '../assets/App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [appointments, setAppointments] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', time: '', date: '', purpose: '' });
  const [loginData, setLoginData] = useState({ email: '', username: '', password: '' });
  const [editId, setEditId] = useState(null);

  const API = 'http://localhost:5000/api/appointments';

  const fetchApts = useCallback(async () => {
    try {
      const res = await fetch(`${API}/all`);
      const data = await res.json();
      if (data) {
        const list = Object.keys(data).map(key => ({ _id: key, ...data[key] }));
        setAppointments(list);
      }
    } catch (e) { console.error("Fetch failed"); }
  }, [API]);

  const handleLogin = async () => {
    if (!loginData.email.endsWith('@gmail.com')) return alert("Use @gmail.com only");
    if (loginData.password !== 'vashumitha123') return alert("Access Denied");

    try {
      await fetch('http://localhost:5000/api/logins', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...loginData, date: new Date().toLocaleString() })
      });
      setIsLoggedIn(true);
    } catch (e) { setIsLoggedIn(true); }
  };

  const handleSubmit = async () => {
    if(!form.name || !form.email || !form.date) return alert("Required fields missing");
    const method = editId ? 'PUT' : 'POST';
    const url = editId ? `${API}/update/${editId}` : `${API}/book`;

    try {
      await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      setForm({ name: '', email: '', time: '', date: '', purpose: '' });
      setEditId(null);
      fetchApts(); 
    } catch (e) { alert("Operation failed"); }
  };

  const handleCancel = async (id) => {
    if(window.confirm("Permanent delete?")) {
      await fetch(`${API}/delete/${id}`, { method: 'DELETE' });
      fetchApts();
    }
  };

  const startEdit = (apt) => {
    setEditId(apt._id);
    setForm({ ...apt });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => { if (isLoggedIn) fetchApts(); }, [isLoggedIn, fetchApts]);

  if (!isLoggedIn) {
    return (
      <div className="login-bg">
        <div className="login-box">
          <h1 style={{fontSize: '32px', fontWeight: '700'}}>Appointify Pro</h1>
          <p style={{color: '#94a3b8', marginBottom: '30px'}}>Secure Admin Portal</p>
          <input className="white-input" placeholder="Email Address" onChange={e => setLoginData({...loginData, email:e.target.value})} />
          <input className="white-input" placeholder="Username" onChange={e => setLoginData({...loginData, username:e.target.value})} />
          <input className="white-input" type="password" placeholder="Password" onChange={e => setLoginData({...loginData, password:e.target.value})} />
          <button className="black-btn" style={{width: '100%'}} onClick={handleLogin}>Authenticate</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{padding: '50px 10%'}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'40px'}}>
        <h1 style={{margin:0}}>Dashboard Overview</h1>
        <div style={{fontSize: '14px', color:'#94a3b8'}}>Connected to Firebase Realtime</div>
      </div>

      <div className="glass-container">
        <h3 style={{marginBottom:'25px'}}>{editId ? "Modify Record" : "Create New Appointment"}</h3>
        <div className="row">
          <input className="white-input" placeholder="Client Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
          <input className="white-input" placeholder="Contact Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
        </div>
        <div className="row">
          <input className="white-input" type="time" value={form.time} onChange={e=>setForm({...form, time:e.target.value})} />
          <input className="white-input" type="date" value={form.date} onChange={e=>setForm({...form, date:e.target.value})} />
        </div>
        <textarea className="white-input" style={{height:'100px', resize:'none'}} placeholder="Consultation Purpose" value={form.purpose} onChange={e=>setForm({...form, purpose:e.target.value})} />
        <button className="black-btn" onClick={handleSubmit}>{editId ? "Update Database" : "Confirm Booking"}</button>
      </div>

      <div className="glass-container">
        <table className="appointment-table">
          <thead>
            <tr><th>Client Details</th><th>Date & Time</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {appointments.map((apt) => (
              <tr key={apt._id}>
                <td>
                  <div style={{fontWeight: '600'}}>{apt.name}</div>
                  <div style={{fontSize: '12px', color:'#94a3b8'}}>{apt.email}</div>
                </td>
                <td>{apt.date} at {apt.time}</td>
                <td><span style={{background:'#10b981', padding:'4px 10px', borderRadius:'20px', fontSize:'11px'}}>Confirmed</span></td>
                <td>
                  <button className="action-btn" onClick={() => startEdit(apt)}>Edit</button>
                  <button className="action-btn" style={{borderColor:'#ef4444', color:'#ef4444'}} onClick={() => handleCancel(apt._id)}>Remove</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;

