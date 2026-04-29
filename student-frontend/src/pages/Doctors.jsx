import { useState, useEffect } from 'react'
import { getAllDoctors, addDoctor } from '../api/hospitalApi'

function Doctors() {
  const [doctors, setDoctors] = useState([])
  const [form, setForm] = useState({ fullName: '', specialization: '', department: '', available: true })
  const [error, setError] = useState('')

  useEffect(() => { fetchDoctors() }, [])

  const fetchDoctors = () => {
    getAllDoctors()
      .then(res => setDoctors(res.data))
      .catch(() => setError('Failed to load doctors.'))
  }

  const handleChange = (e) => {
    const value = e.target.name === 'available' ? e.target.value === 'true' : e.target.value
    setForm({ ...form, [e.target.name]: value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    addDoctor(form)
      .then(() => {
        setForm({ fullName: '', specialization: '', department: '', available: true })
        fetchDoctors()
      })
      .catch(() => setError('Failed to add doctor.'))
  }

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ marginBottom: '16px' }}>Doctors</h2>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <form onSubmit={handleSubmit} style={{ background: '#f9f9f9', padding: '16px', borderRadius: '8px', marginBottom: '24px', maxWidth: '500px' }}>
        <h3 style={{ marginBottom: '12px' }}>Add New Doctor</h3>

        <div style={{ marginBottom: '10px' }}>
          <label>Full Name</label><br />
          <input name="fullName" value={form.fullName} onChange={handleChange} required
            style={{ width: '100%', padding: '8px', marginTop: '4px', borderRadius: '4px', border: '1px solid #ccc' }} />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>Specialization</label><br />
          <input name="specialization" value={form.specialization} onChange={handleChange} required
            style={{ width: '100%', padding: '8px', marginTop: '4px', borderRadius: '4px', border: '1px solid #ccc' }} />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>Department</label><br />
          <input name="department" value={form.department} onChange={handleChange} required
            style={{ width: '100%', padding: '8px', marginTop: '4px', borderRadius: '4px', border: '1px solid #ccc' }} />
        </div>

        <div style={{ marginBottom: '14px' }}>
          <label>Available</label><br />
          <select name="available" value={form.available} onChange={handleChange}
            style={{ width: '100%', padding: '8px', marginTop: '4px', borderRadius: '4px', border: '1px solid #ccc' }}>
            <option value="true">Yes</option>
            <option value="false">No</option>
          </select>
        </div>

        <button type="submit" style={{ background: '#2563eb', color: '#fff', padding: '8px 20px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Add Doctor
        </button>
      </form>

      <table style={{ width: '100%', borderCollapse: 'collapse', background: '#fff' }}>
        <thead style={{ background: '#2563eb', color: '#fff' }}>
          <tr>
            <th style={th}>Full Name</th>
            <th style={th}>Specialization</th>
            <th style={th}>Department</th>
            <th style={th}>Available</th>
          </tr>
        </thead>
        <tbody>
          {doctors.map(doc => (
            <tr key={doc.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
              <td style={td}>{doc.fullName}</td>
              <td style={td}>{doc.specialization}</td>
              <td style={td}>{doc.department}</td>
              <td style={td}>{doc.available ? 'Yes' : 'No'}</td>
            </tr>
          ))}
          {doctors.length === 0 && (
            <tr><td colSpan="4" style={{ textAlign: 'center', padding: '16px', color: '#888' }}>No doctors found.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

const th = { padding: '10px 14px', textAlign: 'left' }
const td = { padding: '10px 14px' }

export default Doctors
