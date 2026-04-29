import { Routes, Route, Link } from 'react-router-dom'
import Doctors from './pages/Doctors'
import Appointments from './pages/Appointments'

function App() {
  return (
    <div style={{ minHeight: '100vh', background: '#f3f4f6' }}>
      <nav style={{ background: '#2563eb', padding: '14px 24px', display: 'flex', gap: '24px', alignItems: 'center' }}>
        <span style={{ color: '#fff', fontWeight: 'bold', fontSize: '18px', marginRight: '16px' }}>
          🏥 Hospital Appointment System
        </span>
        <Link to="/" style={{ color: '#fff', textDecoration: 'none', fontWeight: '500' }}>Doctors</Link>
        <Link to="/appointments" style={{ color: '#fff', textDecoration: 'none', fontWeight: '500' }}>Appointments</Link>
      </nav>

      <div style={{ padding: '24px' }}>
        <Routes>
          <Route path="/" element={<Doctors />} />
          <Route path="/appointments" element={<Appointments />} />
        </Routes>
      </div>
    </div>
  )
}

export default App
