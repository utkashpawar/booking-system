# Online Appointment Booking System

## Overview
A full-stack web application that allows users to book appointments/slots for services 
(e.g., doctor consultations, tutoring, salon appointments) and allows an admin to manage 
and approve/reject bookings.

## Live Links
- Frontend: https://booking-system-six-rouge.vercel.app
- Backend API: https://booking-system-d5g1.onrender.com
- GitHub Repo: https://github.com/utkashpawar/booking-system
  
## Demo Login

You can use the following demo account to explore the application:

- **Email:** Utkarshp@gmail.com
- **Password:** Utk@1972

> **Note:** These credentials are provided for demonstration and testing purposes only.
## Tech Stack
- Frontend: React (Vite), React Router, Axios
- Backend: Node.js, Express
- Database: MongoDB Atlas (Mongoose)
- Authentication: JWT (JSON Web Tokens), bcrypt for password hashing
- Deployment: Vercel (frontend), Render (backend), MongoDB Atlas (database)

## Features
- User signup/login with secure password hashing
- Role-based access (first registered user becomes admin automatically)
- Book appointments by selecting service, date, and time
- Users can view their own booking history and status
- Admin dashboard to view all bookings and confirm/cancel them
- Fully responsive design (mobile and desktop)

## Changes Made / Development Process
- Built REST API with Express covering authentication and booking CRUD operations
- Designed MongoDB schemas for Users and Bookings with relational references
- Implemented JWT-based authentication middleware to protect routes
- Built role-based routing on the frontend (protected routes, admin-only routes)
- Styled the app with a custom responsive CSS stylesheet
- Deployed frontend and backend separately, connected via environment-configured API URL

## Challenges Faced & How They Were Solved
- [Fill this in based on what actually happened, e.g.:]
- CORS errors when connecting frontend to backend — resolved by configuring 
  the `cors` middleware with the correct frontend origin.
- Environment variables not loading correctly on Render — resolved by manually 
  adding them in the Render dashboard instead of relying on the local `.env` file.
- [Add any other real issue you hit]

## Future Scope
- Email/SMS notifications for booking confirmations
- Admin-managed available time slots (instead of open booking)
- Payment integration for paid services
- Calendar view for bookings
- Search and filter functionality for admin dashboard

## Known Limitations
- Backend is hosted on Render's free tier, which sleeps after inactivity 
  (first request may take 30-60 seconds to respond)
