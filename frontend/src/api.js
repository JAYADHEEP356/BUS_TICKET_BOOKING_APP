import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

export const getCities = () => api.get('/cities').then((r) => r.data);
export const searchBuses = (from, to, date) =>
  api.get('/buses/search', { params: { from, to, date } }).then((r) => r.data);
export const getBus = (id, date) =>
  api.get(`/buses/${id}`, { params: { date } }).then((r) => r.data);
export const createBooking = (data) => api.post('/bookings', data).then((r) => r.data);
export const getBooking = (ref) => api.get(`/bookings/${ref}`).then((r) => r.data);
export const listBookings = (email) =>
  api.get('/bookings', { params: { email } }).then((r) => r.data);
export const cancelBooking = (ref) =>
  api.post(`/bookings/${ref}/cancel`).then((r) => r.data);

export default api;
