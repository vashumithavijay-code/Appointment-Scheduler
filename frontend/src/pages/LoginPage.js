import React, { useState } from 'react';

function LoginPage({ onLogin }) {
  const [formData, setFormData] = useState({ email: '', username: '', password: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simplified login for your project
    if (formData.password === 'vashumitha1234') {
      onLogin();
    } else {
      alert("Try password");
    }
  };

  return (
    <div className="page-bg" style={{backgroundColor: '#2c2c2c', display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
      <div className="white-box" style={{width: '380px', textAlign: 'center'}}>
        <h2 style={{textTransform: 'uppercase', marginBottom: '20px'}}>Admin Access</h2>
        <form onSubmit={handleSubmit}>
          <input type="email" placeholder="Email Id" className="white-input" required 
            onChange={(e) => setFormData({...formData, email: e.target.value})} />
          <input type="text" placeholder="Username" className="white-input" required 
            onChange={(e) => setFormData({...formData, username: e.target.value})} />
          <input type="password" placeholder="Password" className="white-input" required 
            onChange={(e) => setFormData({...formData, password: e.target.value})} />
          <button type="submit" className="black-btn">Enter System</button>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;