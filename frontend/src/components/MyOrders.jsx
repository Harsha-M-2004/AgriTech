import React, { useEffect, useState } from 'react';
import axios from 'axios';

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/my-orders', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (Array.isArray(res.data)) setOrders(res.data);
      else setOrders([]);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Error fetching orders');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  if (loading) return <p style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</p>;
  if (error) return <p style={{ textAlign: 'center', color: 'red', marginTop: '50px' }}>{error}</p>;
  if (orders.length === 0) return <p style={{ textAlign: 'center', marginTop: '50px' }}>No orders found.</p>;

  return (
    <div style={{ padding: '40px', background: '#f5f7fa', minHeight: '100vh' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '30px', color: '#0d7c3e', fontFamily: 'Arial, sans-serif' }}>
        🛒 My Orders
      </h2>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '25px',
        }}
      >
        {orders.map((order) => (
          <div
            key={order.id}
            style={{
              background: '#ffffff',
              borderRadius: '12px',
              padding: '20px',
              boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
              transition: 'transform 0.2s, box-shadow 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 10px rgba(0,0,0,0.1)';
            }}
          >
            <h3 style={{ marginBottom: '10px', color: '#0d7c3e' }}>{order.cropName || 'Unknown Crop'}</h3>
            <p style={{ marginBottom: '5px', fontWeight: 'bold' }}>Quantity: {order.quantity || 0} kg</p>
            <p style={{ marginBottom: '5px', fontWeight: 'bold' }}>Price: ₹{order.price || 0}</p>
            <p style={{ marginBottom: '5px' }}>
              Status:{' '}
              <span style={{ color: order.status === 'Delivered' ? 'green' : 'orange' }}>
                {order.status || 'Pending'}
              </span>
            </p>
            <p style={{ color: '#555', fontSize: '12px' }}>
              Ordered on: {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : 'N/A'}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyOrders;
