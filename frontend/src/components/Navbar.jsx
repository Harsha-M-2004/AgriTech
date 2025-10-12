import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Home, PackageCheck, ShoppingCart, Users, BookOpen, LogOut } from 'lucide-react';
import './Auth.css';

const Navbar = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    onLogout();
    navigate('/login');
  };

  return (
    <nav className="auth-container">
      <div className="auth-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 20px' }}>
        <div style={{ display: 'flex', gap: '20px' }}>
          <Link to="/dashboard" className="btn-auth">
            <Home size={16} /> Dashboard
          </Link>

          {user.userType === 'farmer' && (
            <>
              <Link to="/AddCrops" className="btn-auth">
                <PackageCheck size={16} /> Add Crop
              </Link>
              <Link to="/my-crops" className="btn-auth">
                <PackageCheck size={16} /> My Crops
              </Link>
              <Link to="/received-orders" className="btn-auth">
                <Users size={16} /> Received Orders
              </Link>
            </>
          )}

          {user.userType === 'buyer' && (
            <>
              <Link to="/MarketPlace" className="btn-auth">
                <ShoppingCart size={16} /> Marketplace
              </Link>
              <Link to="/my-orders" className="btn-auth">
                <ShoppingCart size={16} /> My Orders
              </Link>
            </>
          )}

          <Link to="/resources" className="btn-auth">
            <BookOpen size={16} /> Resources
          </Link>
        </div>

        <button className="btn-auth" onClick={handleLogout}>
          <LogOut size={16} /> Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
