import React, { useEffect, useState } from 'react';
import axios from 'axios';

const MyCrops = () => {
  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchCrops = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/my-crops', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCrops(res.data);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Error fetching crops');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCrops();
  }, []);

  if (loading) return <p style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</p>;
  if (error) return <p style={{ textAlign: 'center', color: 'red', marginTop: '50px' }}>{error}</p>;
  if (crops.length === 0) return <p style={{ textAlign: 'center', marginTop: '50px' }}>No crops found.</p>;

  return (
    <div style={{ padding: '40px', background: '#f5f7fa', minHeight: '100vh' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '30px', color: '#0d7c3e', fontFamily: 'Arial, sans-serif' }}>
        🌾 My Crops
      </h2>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '25px',
        }}
      >
        {crops.map((crop) => (
          <div
            key={crop.id}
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
            <h3 style={{ marginBottom: '10px', color: '#0d7c3e' }}>{crop.cropName}</h3>
            <p style={{ marginBottom: '5px', fontWeight: 'bold' }}>Quantity: {crop.quantity} kg</p>
            <p style={{ marginBottom: '5px', fontWeight: 'bold' }}>Price: ₹{crop.price}</p>
            <p style={{ color: '#555' }}>{crop.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyCrops;
