import { Routes, Route } from 'react-router-dom'

import Events from '../Events/Events'
import EventDetails from '../EventDetails/EventDetails'
import MyBookings from '../MyBookings/MyBookings'
import Home from './../Home/Home';
import Profile from './../Profile/Profile';
import Login from './../Login/Login';
import Register from './../Register/Register';
import ProtectedRoute from './../ProtectedRoute/ProductedRoute';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/events" element={<Events />} />
      <Route path="/events/:id" element={<EventDetails />} />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/account" element={<Profile />} />
        <Route path="/account/bookings" element={<MyBookings />} />
      </Route>
    </Routes>
  )
}

export default AppRoutes