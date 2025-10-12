import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ReceivedOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchReceivedOrders = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/received-orders', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setOrders(res.data);
      } catch (err) {
        console.error('Error fetching received orders:', err);
        setError(err.response?.data?.message || 'Error fetching received orders');
      } finally {
        setLoading(false);
      }
    };

    fetchReceivedOrders();
  }, [token]);

  if (loading) return <p style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</p>;
  if (error) return <p style={{ textAlign: 'center', marginTop: '50px', color: 'red' }}>{error}</p>;
  if (orders.length === 0) return <p style={{ textAlign: 'center', marginTop: '50px' }}>No received orders yet.</p>;

  return (
    <div style={{ padding: '20px', minHeight: '100vh', background: '#f9f9f9' }}>
      <h1 style={{ textAlign: 'center', color: '#2e7d32', marginBottom: '30px' }}>📦 Received Orders</h1>

      <div
        style={{
          display: 'grid',
          gap: '20px',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        }}
      >
        {orders.map((order) => (
          <div
            key={order.id}
            style={{
              background: '#fff',
              borderRadius: '12px',
              padding: '20px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              transition: 'transform 0.2s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.03)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          >
            <h2 style={{ color: '#2e7d32', marginBottom: '5px' }}>{order.cropName}</h2>
            <p><strong>Buyer:</strong> {order.buyerName}</p>
            <p><strong>Quantity:</strong> {order.quantity}</p>
            <p><strong>Price:</strong> ₹{order.price}</p>
            <p><strong>Status:</strong> <span style={{ color: order.status === 'completed' ? 'green' : 'orange' }}>{order.status}</span></p>
            <p style={{ fontSize: '12px', color: '#555' }}>Ordered on: {new Date(order.createdAt).toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReceivedOrders;
