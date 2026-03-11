const express = require('express');
const router = express.Router();
const loginController = require('../controllers/loginController');

// Path: POST http://localhost:5000/api/logins
// This handles the login process and saves the log to Firebase
router.post('/', loginController.handleLogin);

module.exports = router;