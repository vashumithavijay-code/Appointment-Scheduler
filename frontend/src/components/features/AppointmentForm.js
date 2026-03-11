import React, { useState, useEffect } from 'react';
import axios from 'axios'; // Ensure axios is installed: npm install axios

const AppointmentForm = ({ editData, onCancel, refreshList }) => {
  const [formData, setFormData] = useState({ name: '', email: '', date: '', time: '', purpose: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editData) setFormData(editData);
    else setFormData({ name: '', email: '', date: '', time: '', purpose: '' });
  }, [editData]);

  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevents the page from refreshing
    setLoading(true);

    try {
      if (editData) {
        // Logic for UPDATE (CRUD) can go here later
        alert("Update logic pending implementation");
      } else {
        // SEND TO YOUR FIREBASE BACKEND
        const response = await axios.post('http://localhost:5000/api/appointments/book', formData);
        
        if (response.status === 201) {
          alert("✅ Appointment Booked! Check your Firebase Console.");
          // Clear form ONLY after a successful save
          setFormData({ name: '', email: '', date: '', time: '', purpose: '' });
          if (refreshList) refreshList(); // Refreshes the table if you have a list component
        }
      }
    } catch (error) {
      console.error("Booking Error:", error);
      alert("❌ Failed to book. Is your backend server running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="appointment-form">
      <h3>{editData ? "Edit Appointment" : "Book Appointment"}</h3>
      <input type="text" placeholder="Name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
      <input type="email" placeholder="Email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required />
      <div style={{display: 'flex', gap: '10px'}}>
        <input type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} required />
        <input type="time" value={formData.time} onChange={e => setFormData({...formData, time: e.target.value})} required />
      </div>
      <textarea placeholder="Purpose" value={formData.purpose} onChange={e => setFormData({...formData, purpose: e.target.value})} required />
      <button type="submit" disabled={loading}>
        {loading ? "Processing..." : (editData ? "Update" : "Confirm Booking")}
      </button>
      {editData && <button type="button" onClick={onCancel} style={{marginLeft: '10px', background: '#ccc'}}>Cancel</button>}
    </form>
  );
};

export default AppointmentForm;