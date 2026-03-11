const createAppointmentModel = (data) => {
    return {
        name: data.name || "Unknown",
        email: data.email || "No Email",
        time: data.time || "00:00",
        date: data.date || "2026-01-01",
        purpose: data.purpose || "General Consultation",
        createdAt: new Date().toISOString() // Useful for sorting in Firebase
    };
};

module.exports = createAppointmentModel;