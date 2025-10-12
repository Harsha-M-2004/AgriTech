import React, { useEffect, useState } from 'react';
import axios from 'axios';

const MarketPlace = () => {
  const [crops, setCrops] = useState([]);
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchCrops = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/crops', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setCrops(res.data);
      } catch (err) {
        console.error('Error fetching crops:', err);
        alert('Error fetching crops');
      }
    };

    fetchCrops();
  }, [token]);

const handleBuy = async (crop) => {
  let quantity = prompt(`Enter quantity to buy (available: ${crop.quantity} kg):`);
  quantity = Number(quantity); // convert to number

  if (!quantity || isNaN(quantity) || quantity <= 0) {
    alert('Invalid quantity');
    return;
  }

  if (quantity > Number(crop.quantity)) { // convert crop quantity to number
    alert('Quantity exceeds available stock');
    return;
  }

  try {
    const res = await axios.post(
      'http://localhost:5000/api/buy-crop',
      { cropId: crop.id, quantity },
      { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
    );

    alert(`✅ ${res.data.message}`);

    // Update frontend crop quantity immediately
    setCrops((prevCrops) =>
      prevCrops.map((c) =>
        c.id === crop.id ? { ...c, quantity: Number(c.quantity) - quantity } : c
      )
    );
  } catch (err) {
    console.error('Error placing order:', err);
    alert(err.response?.data?.message || 'Error placing order');
  }
};
  

  return (
    <div style={{ padding: '20px', background: '#f4f4f4', minHeight: '100vh' }}>
      <h1 style={{ textAlign: 'center', color: '#2e7d32', marginBottom: '30px' }}>🌾 Marketplace</h1>

      {crops.length === 0 ? (
        <p style={{ textAlign: 'center', fontSize: '18px' }}>No crops available at the moment.</p>
      ) : (
        <div
          style={{
            display: 'grid',
            gap: '20px',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          }}
        >
          {crops.map((crop) => (
            <div
              key={crop.id}
              style={{
                background: '#fff',
                borderRadius: '12px',
                padding: '20px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                textAlign: 'center',
                transition: 'transform 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.03)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
            >
              <h2 style={{ color: '#2e7d32', marginBottom: '10px' }}>{crop.cropName}</h2>
              <p><strong>Quantity:</strong> {crop.quantity} kg</p>
              <p><strong>Price:</strong> ₹{crop.price}</p>
              <p style={{ fontSize: '14px', color: '#555' }}>{crop.description}</p>
              <button
                onClick={() => handleBuy(crop)}
                style={{
                  marginTop: '15px',
                  background: '#2e7d32',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '10px 15px',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  transition: 'background 0.2s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = '#27632a')}
                onMouseLeave={(e) => (e.currentTarget.style.background = '#2e7d32')}
              >
                Buy
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MarketPlace;
