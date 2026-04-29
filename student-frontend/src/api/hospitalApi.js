import axios from 'axios'

const API = axios.create({ baseURL: 'http://localhost:8081/api' })

export const getAllDoctors = () => API.get('/doctors')
export const getDoctorById = (id) => API.get(`/doctors/${id}`)
export const addDoctor = (doctor) => API.post('/doctors', doctor)
export const updateDoctor = (id, doctor) => API.put(`/doctors/${id}`, doctor)

export const getAllAppointments = () => API.get('/appointments')
export const bookAppointment = (appointment) => API.post('/appointments', appointment)
export const cancelAppointment = (id) => API.delete(`/appointments/${id}`)
