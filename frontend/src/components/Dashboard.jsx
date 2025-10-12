import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { Home, PackageCheck, ShoppingCart, Users, AlertCircle, LogOut } from 'lucide-react';
import { ShoppingCart } from 'lucide-react';
import './Auth.css';

const Dashboard = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ myCrops: 0, myOrders: 0, receivedOrders: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      setError('');
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get('http://localhost:5000/api/dashboard-stats', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setStats(response.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load dashboard stats.');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <Home size={48} />
          <h1>Welcome, {user.name}</h1>
          <p>Dashboard Overview</p>
          <button className="btn-auth" onClick={onLogout}>
            <LogOut size={18} /> Logout
          </button>
        </div>

        {error && (
          <div className="alert alert-error">
            <AlertCircle size={20} />
            <span>{error}</span>
          </div>
        )}

        {loading ? (
          <p>Loading stats...</p>
        ) : (
          <div className="auth-form">
            <Link to="/my-crops" className="form-group btn-auth">
              <PackageCheck size={20} /> My Crops: {stats.myCrops}
            </Link>

            <Link to="/my-orders" className="form-group btn-auth">
              <ShoppingCart size={20} /> My Orders: {stats.myOrders}
            </Link>

            <Link to="/MarketPlace" className="form-group btn-auth">
            <ShoppingCart size={20} /> MarketPlace: {stats.marketplace}
            </Link>

            {user.userType === 'farmer' && (
              <Link to="/received-orders" className="form-group btn-auth">
                <Users size={20} /> Received Orders: {stats.receivedOrders}
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
