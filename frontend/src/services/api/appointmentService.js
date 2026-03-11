// src/services/api/appointmentService.js
const API_URL = 'http://localhost:5000/api/appointments';

export const getAppointments = async () => {
    const response = await fetch(API_URL);
    return response.json();
};

export const createAppointment = async (data) => {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    return response.json();
};