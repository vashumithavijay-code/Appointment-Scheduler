const express = require('express');
const router = express.Router();
const appointmentController = require('../controllers/appointmentController');

// 1. Fetch all appointments from Firebase
// Access via: GET http://localhost:5000/api/appointments/all
router.get('/all', appointmentController.getAppointments);

// 2. Book a new appointment
// Access via: POST http://localhost:5000/api/appointments/book
router.post('/book', appointmentController.createAppointment);

// 3. Update an existing record
// Access via: PUT http://localhost:5000/api/appointments/update/:id
router.put('/update/:id', appointmentController.updateAppointment);

// 4. Delete a record from the cloud
// Access via: DELETE http://localhost:5000/api/appointments/delete/:id
router.delete('/delete/:id', appointmentController.deleteAppointment);

module.exports = router;