import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import Register from './components/Register'; // must match filename exactly
import Login from './components/Login';       // must match filename exactly
import Home from './components/Home';
import AddCrops from './components/AddCrops';
import MarketPlace from './components/MarketPlace';
import MyCrops from './components/MyCrops';
import MyOrders from './components/MyOrders';
import ReceivedOrders from './components/ReceivedOrders';
import Resources from './components/Resources';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Pages */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        {/* Protected/Home Page */}
        <Route path="/home" element={<Home />} />
        <Route path="/add-crops" element={<AddCrops />} />
        <Route path="/marketplace" element={<MarketPlace />} />
        <Route path="/my-crops" element={<MyCrops />} />
        <Route path="/my-orders" element={<MyOrders />} />
        <Route path="/received-orders" element={<ReceivedOrders />} />
        <Route path="/resources" element={<Resources />} />
      </Routes>
    </Router>
  );
}

export default App;

