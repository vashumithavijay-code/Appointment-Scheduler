import React from 'react';

const AppointmentList = ({ appointments, onEdit, onDelete }) => {
  // Sorting logic remains the same - it's a great feature!
  const sorted = [...appointments].sort((a, b) => 
    new Date(`${a.date}T${a.time}`) - new Date(`${b.date}T${b.time}`)
  );

  return (
    <div className="list-container">
      <h3>Scheduled Appointments</h3>
      {sorted.length === 0 ? (
        <p>No bookings yet.</p>
      ) : (
        <table border="1" width="100%" style={{ borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Date & Time</th>
              <th>Purpose</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((appt) => (
              // FIX 1: Use appt._id for the unique key
              <tr key={appt._id}>
                <td>{appt.name}</td>
                <td>{appt.date} at {appt.time}</td>
                <td>{appt.purpose}</td>
                <td>
                  <button onClick={() => onEdit(appt)}>Edit</button>
                  <button 
                    // FIX 2: Pass appt._id to the delete function
                    onClick={() => onDelete(appt._id)} 
                    style={{ color: 'red', marginLeft: '5px' }}
                  >
                    Cancel
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AppointmentList;