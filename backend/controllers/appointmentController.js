const db = require('../config/db'); 
const { ref, push, get, child, update, remove } = require("firebase/database");
const createAppointmentModel = require('../models/appointment');

// 1. READ: Fetch all appointments
exports.getAppointments = async (req, res) => {
    try {
        const dbRef = ref(db);
        const snapshot = await get(child(dbRef, 'appointments'));
        
        if (snapshot.exists()) {
            res.status(200).json(snapshot.val());
        } else {
            res.status(200).json({}); // Return empty if no data
        }
    } catch (err) {
        res.status(500).json({ message: "Firebase Sync Failed", error: err.message });
    }
};

// 2. CREATE: Add a new booking
exports.createAppointment = async (req, res) => {
    try {
        // Use your new model function to clean the data
        const newAptData = createAppointmentModel(req.body);
        
        const appointmentsRef = ref(db, 'appointments');
        const result = await push(appointmentsRef, newAptData);
        
        res.status(201).json({ id: result.key, ...newAptData });
    } catch (err) {
        res.status(400).json({ message: "Upload Failed", error: err.message });
    }
};

// 3. UPDATE: Modify an existing record
exports.updateAppointment = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;
        
        const aptRef = ref(db, `appointments/${id}`);
        await update(aptRef, updates);
        
        res.status(200).json({ message: "Database Updated", id });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// 4. DELETE: Remove from cloud
exports.deleteAppointment = async (req, res) => {
    try {
        const { id } = req.params;
        const aptRef = ref(db, `appointments/${id}`);
        await remove(aptRef);
        
        res.status(200).json({ message: "Node Deleted Successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};