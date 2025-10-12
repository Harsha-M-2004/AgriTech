import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import Marketplace from './components/MarketPlace';
import AddCrop from './components/AddCrop';
import MyCrops from './components/MyCrops';
import MyOrders from './components/MyOrders';
import ReceivedOrders from './components/ReceivedOrders';
import Resources from './components/Resources';
import Navbar from './components/Navbar';

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (token && userData) setUser(JSON.parse(userData));
  }, []);

  const handleLogin = (userData) => setUser(userData);
  const handleLogout = () => setUser(null);

  return (
    <Router>
      {user && <Navbar user={user} onLogout={handleLogout} />}
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route
          path="/login"
          element={user ? <Navigate to="/dashboard" /> : <Login onLogin={handleLogin} />}
        />
        <Route
          path="/register"
          element={user ? <Navigate to="/dashboard" /> : <Register />}
        />
        <Route
          path="/dashboard"
          element={user ? <Dashboard user={user} onLogout={handleLogout} /> : <Navigate to="/login" />}
        />
        <Route
          path="/marketplace"
          element={user ? <Marketplace user={user} /> : <Navigate to="/login" />}
        />
        <Route
          path="/add-crops"
          element={user?.userType === 'farmer' ? <AddCrop user={user} /> : <Navigate to="/dashboard" />}
        />
        <Route
          path="/my-crops"
          element={user?.userType === 'farmer' ? <MyCrops user={user} /> : <Navigate to="/dashboard" />}
        />
        <Route
          path="/my-orders"
          element={user ? <MyOrders user={user} /> : <Navigate to="/login" />}
        />
        <Route
          path="/received-orders"
          element={user?.userType === 'farmer' ? <ReceivedOrders user={user} /> : <Navigate to="/dashboard" />}
        />
        <Route
          path="/resources"
          element={user ? <Resources user={user} /> : <Navigate to="/login" />}
        />
      </Routes>
    </Router>
  );
}

export default App;
