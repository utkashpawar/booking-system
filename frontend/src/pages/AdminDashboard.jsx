import { useEffect, useState } from 'react';
import API from '../api/axios';

const AdminDashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    try {
      const res = await API.get('/bookings');
      setBookings(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBookings(); }, []);

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/bookings/${id}`, { status });
      fetchBookings();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="page-container">
      <h2>Admin Dashboard</h2>
      <table>
        <thead>
          <tr><th>User</th><th>Service</th><th>Date</th><th>Time</th><th>Status</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {bookings.map((b) => (
            <tr key={b._id}>
              <td data-label="User">{b.user?.name} ({b.user?.email})</td>
<td data-label="Service">{b.service}</td>
<td data-label="Date">{b.date}</td>
<td data-label="Time">{b.time}</td>
<td data-label="Status"><span className={`status ${b.status}`}>{b.status}</span></td>
<td data-label="Actions">
                <button onClick={() => updateStatus(b._id, 'confirmed')}>Confirm</button>
                <button onClick={() => updateStatus(b._id, 'cancelled')}>Cancel</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDashboard;
