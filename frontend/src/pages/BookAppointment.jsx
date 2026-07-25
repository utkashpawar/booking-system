import { useState } from 'react';
import API from '../api/axios';

const services = ['Doctor Consultation', 'Tutoring Session', 'Salon Appointment', 'Equipment Rental'];

const BookAppointment = () => {
  const [form, setForm] = useState({ service: services[0], date: '', time: '' });
  const [message, setMessage] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      await API.post('/bookings', form);
      setMessage('Booking created successfully!');
      setForm({ service: services[0], date: '', time: '' });
    } catch (err) {
      setMessage(err.response?.data?.message || 'Booking failed');
    }
  };

  return (
    <div className="form-container">
      <h2>Book an Appointment</h2>
      {message && <p className="info">{message}</p>}
      <form onSubmit={handleSubmit}>
        <label>Service</label>
        <select name="service" value={form.service} onChange={handleChange}>
          {services.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>

        <label>Date</label>
        <input type="date" name="date" value={form.date} onChange={handleChange} required />

        <label>Time</label>
        <input type="time" name="time" value={form.time} onChange={handleChange} required />

        <button type="submit">Book Now</button>
      </form>
    </div>
  );
};

export default BookAppointment;
