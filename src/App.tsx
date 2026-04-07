/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import Layout from './components/Layout';
import AdminLayout from './components/AdminLayout';
import Home from './pages/Home';
import Menu from './pages/Menu';
import About from './pages/About';
import Reservations from './pages/Reservations';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Login from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';
import ManageMenu from './pages/admin/ManageMenu';
import ManageReservations from './pages/admin/ManageReservations';
import ManageBlog from './pages/admin/ManageBlog';
import ManageTestimonials from './pages/admin/ManageTestimonials';
import ManageEvents from './pages/admin/ManageEvents';
import ManageContact from './pages/admin/ManageContact';
import ManageTeam from './pages/admin/ManageTeam';
import ManageSettings from './pages/admin/ManageSettings';
import { getToken } from './lib/auth';

const ProtectedAdminRoute = () => {
  const token = getToken();
  if (!token) {
    return <Navigate to="/admin" replace />;
  }
  return <Outlet />;
};

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="menu" element={<Menu />} />
          <Route path="about" element={<About />} />
          <Route path="reservations" element={<Reservations />} />
          <Route path="blog" element={<Blog />} />
          <Route path="blog/:slug" element={<BlogPost />} />
          <Route path="contact" element={<Contact />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="terms" element={<Terms />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin">
          <Route index element={<Login />} />
          <Route element={<ProtectedAdminRoute />}>
            <Route element={<AdminLayout />}>
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="menu" element={<ManageMenu />} />
              <Route path="reservations" element={<ManageReservations />} />
              <Route path="blog" element={<ManageBlog />} />
              <Route path="testimonials" element={<ManageTestimonials />} />
              <Route path="events" element={<ManageEvents />} />
              <Route path="messages" element={<ManageContact />} />
              <Route path="team" element={<ManageTeam />} />
              <Route path="settings" element={<ManageSettings />} />
            </Route>
          </Route>
        </Route>
      </Routes>
    </Router>
  );
}

