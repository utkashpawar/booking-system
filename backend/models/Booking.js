const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  service: { type: String, required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  status: { type: String, enum: ['pending', 'confirmed', 'cancelled'], default: 'pending' }
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);


// router.post('/', auth, async (req, res) => {
//   try {
//     const { service, date, time } = req.body;

//     // Check if this exact slot is already booked (pending or confirmed)
//     const existing = await Booking.findOne({
//       service,
//       date,
//       time,
//       status: { $in: ['pending', 'confirmed'] }
//     });

//     if (existing) {
//       return res.status(409).json({
//         message: 'This slot is already booked. Please choose a different date or time.'
//       });
//     }

//     const booking = new Booking({ user: req.user.id, service, date, time, status: 'pending' });
//     await booking.save();
//     res.json(booking);
//   } catch (err) {
//     res.status(500).json({ message: 'Server error creating booking' });
//   }
// });