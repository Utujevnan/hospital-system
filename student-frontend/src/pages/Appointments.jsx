import { useState, useEffect } from 'react'
import { getAllDoctors, getAllAppointments, bookAppointment, cancelAppointment } from '../api/hospitalApi'

function Appointments() {
  const [doctors, setDoctors] = useState([])
  const [appointments, setAppointments] = useState([])
  const [form, setForm] = useState({ patientName: '', patientId: '', doctorId: '', appointmentDate: '', timeSlot: '' })
  const [message, setMessage] = useState({ text: '', type: '' })

  useEffect(() => {
    getAllDoctors().then(res => setDoctors(res.data)).catch(() => {})
    fetchAppointments()
  }, [])

  const fetchAppointments = () => {
    getAllAppointments().then(res => setAppointments(res.data)).catch(() => {})
  }

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    bookAppointment({ ...form, doctorId: Number(form.doctorId) })
      .then(() => {
        setMessage({ text: 'Appointment booked successfully!', type: 'success' })
        setForm({ patientName: '', patientId: '', doctorId: '', appointmentDate: '', timeSlot: '' })
        fetchAppointments()
      })
      .catch(() => setMessage({ text: 'Failed to book appointment.', type: 'error' }))
  }

  const handleCancel = (id) => {
    if (!window.confirm('Cancel this appointment?')) return
    cancelAppointment(id)
      .then(() => setAppointments(prev => prev.filter(a => a.id !== id)))
      .catch(() => setMessage({ text: 'Failed to cancel appointment.', type: 'error' }))
  }

  const getDoctorName = (doctorId) => {
    const doc = doctors.find(d => d.id === doctorId)
    return doc ? doc.fullName : doctorId
  }

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ marginBottom: '16px' }}>Book an Appointment</h2>

      {message.text && (
        <p style={{ color: message.type === 'success' ? 'green' : 'red', marginBottom: '12px' }}>
          {message.text}
        </p>
      )}

      <form onSubmit={handleSubmit} style={{ background: '#f9f9f9', padding: '16px', borderRadius: '8px', marginBottom: '32px', maxWidth: '500px' }}>
        <div style={{ marginBottom: '10px' }}>
          <label>Patient Name</label><br />
          <input name="patientName" value={form.patientName} onChange={handleChange} required
            style={inputStyle} />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>Patient ID</label><br />
          <input name="patientId" value={form.patientId} onChange={handleChange} required
            style={inputStyle} />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>Doctor</label><br />
          <select name="doctorId" value={form.doctorId} onChange={handleChange} required style={inputStyle}>
            <option value="">-- Select Doctor --</option>
            {doctors.map(doc => (
              <option key={doc.id} value={doc.id}>{doc.fullName} — {doc.specialization}</option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>Appointment Date</label><br />
          <input type="date" name="appointmentDate" value={form.appointmentDate} onChange={handleChange} required
            style={inputStyle} />
        </div>

        <div style={{ marginBottom: '14px' }}>
          <label>Time Slot</label><br />
          <select name="timeSlot" value={form.timeSlot} onChange={handleChange} required style={inputStyle}>
            <option value="">-- Select Time Slot --</option>
            <option value="08:00-09:00">08:00 - 09:00</option>
            <option value="10:00-11:00">10:00 - 11:00</option>
            <option value="14:00-15:00">14:00 - 15:00</option>
          </select>
        </div>

        <button type="submit" style={{ background: '#2563eb', color: '#fff', padding: '8px 20px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Book Appointment
        </button>
      </form>

      <h2 style={{ marginBottom: '16px' }}>All Appointments</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', background: '#fff' }}>
        <thead style={{ background: '#2563eb', color: '#fff' }}>
          <tr>
            <th style={th}>Patient Name</th>
            <th style={th}>Patient ID</th>
            <th style={th}>Doctor</th>
            <th style={th}>Date</th>
            <th style={th}>Time Slot</th>
            <th style={th}>Action</th>
          </tr>
        </thead>
        <tbody>
          {appointments.map(appt => (
            <tr key={appt.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
              <td style={td}>{appt.patientName}</td>
              <td style={td}>{appt.patientId}</td>
              <td style={td}>{getDoctorName(appt.doctorId)}</td>
              <td style={td}>{appt.appointmentDate}</td>
              <td style={td}>{appt.timeSlot}</td>
              <td style={td}>
                <button onClick={() => handleCancel(appt.id)}
                  style={{ background: '#ef4444', color: '#fff', padding: '6px 14px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                  Cancel
                </button>
              </td>
            </tr>
          ))}
          {appointments.length === 0 && (
            <tr><td colSpan="6" style={{ textAlign: 'center', padding: '16px', color: '#888' }}>No appointments found.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

const inputStyle = { width: '100%', padding: '8px', marginTop: '4px', borderRadius: '4px', border: '1px solid #ccc' }
const th = { padding: '10px 14px', textAlign: 'left' }
const td = { padding: '10px 14px' }

export default Appointments
