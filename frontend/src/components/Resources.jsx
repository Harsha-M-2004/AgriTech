import React from 'react';

const Resources = () => {
  const resources = [
    {
      id: 1,
      name: 'Urea Fertilizer',
      description: 'Nitrogen-based fertilizer for better crop growth.',
      quantity: 'Available',
      price: '₹500/kg',
    },
    {
      id: 2,
      name: 'DAP Fertilizer',
      description: 'Phosphorus-rich fertilizer for stronger roots.',
      quantity: 'Available',
      price: '₹600/kg',
    },
    {
      id: 3,
      name: 'Maize Seeds',
      description: 'High-yield maize seeds suitable for all seasons.',
      quantity: 'Available',
      price: '₹200/pack',
    },
    {
      id: 4,
      name: 'Wheat Seeds',
      description: 'Certified wheat seeds for healthy crops.',
      quantity: 'Available',
      price: '₹180/pack',
    },
    {
      id: 5,
      name: 'Pesticides',
      description: 'Protect crops from pests and insects.',
      quantity: 'Available',
      price: '₹250/litre',
    },
    {
      id: 6,
      name: 'Organic Compost',
      description: 'Natural compost to improve soil fertility.',
      quantity: 'Available',
      price: '₹100/kg',
    },
    {
      id: 7,
      name: 'Potash Fertilizer',
      description: 'Enhances flowering and fruit quality.',
      quantity: 'Available',
      price: '₹450/kg',
    },
    {
      id: 8,
      name: 'Neem Cake',
      description: 'Organic pest repellent and soil nutrient.',
      quantity: 'Available',
      price: '₹120/kg',
    },
  ];

  return (
    <div style={{ padding: '20px', background: '#f4f4f4', minHeight: '100vh' }}>
      <h2 style={{ color: '#2e7d32', marginBottom: '20px' }}>📦 Farming Resources</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        {resources.map((res) => (
          <div
            key={res.id}
            style={{
              border: '1px solid #ccc',
              borderRadius: '12px',
              padding: '20px',
              width: '250px',
              background: '#fff',
              boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
              textAlign: 'center',
            }}
          >
            <h3 style={{ color: '#2e7d32' }}>{res.name}</h3>
            <p>{res.description}</p>
            <p><strong>Status:</strong> {res.quantity}</p>
            <p><strong>Price:</strong> {res.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Resources;
