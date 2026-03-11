const express = require('express');
const cors = require('cors');
const { ref, push } = require("firebase/database");
const db = require('./config/db'); // Initializes Firebase
const appointmentRoutes = require('./routes/appointmentRoutes');

const app = express();

// --- 1. Middleware ---
app.use(cors()); 
app.use(express.json()); 

// --- 2. Login Route (Fixed & Cleaned) ---
app.post('/api/logins', async (req, res) => {
    try {
        const loginRef = ref(db, 'logins'); 
        const loginData = {
            ...req.body,
            loginTime: new Date().toLocaleString() // Adds the time they logged in
        };
        await push(loginRef, loginData);
        res.status(201).json({ message: "Login recorded in Firebase!" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// --- 3. Appointment Routes ---
app.use('/api/appointments', appointmentRoutes);

// --- 4. Server Start ---
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`✅ Firebase is connected and ready`);
});