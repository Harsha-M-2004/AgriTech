import React from 'react';
import { Link } from 'react-router-dom';
import { Sprout } from 'lucide-react';

const LandingPage = () => {
  const styles = {
    landingPage: { fontFamily: 'Arial, sans-serif' },
    hero: { 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'space-between', 
      padding: '80px', 
      background: '#e6f4ea' 
    },
    heroContent: { maxWidth: '700px' },
    heroTitle: { 
      fontSize: '70px',        // bigger title
      marginBottom: '25px', 
      color: '#0d7c3e', 
      fontWeight: 'bold' 
    },
    heroText: { 
      fontSize: '24px',        // bigger description
      marginBottom: '35px', 
      lineHeight: '1.7' 
    },
    heroButtons: {},
    btn: { 
      marginRight: '20px', 
      padding: '15px 30px', 
      background: '#0d7c3e', 
      color: '#fff', 
      textDecoration: 'none', 
      borderRadius: '6px', 
      fontSize: '18px' 
    },
    btnOutline: { 
      background: 'transparent', 
      border: '3px solid #0d7c3e', 
      color: '#0d7c3e' 
    },
    heroImage: { maxWidth: '600px', borderRadius: '15px' },
    features: { padding: '50px', textAlign: 'center' },
    featureCards: { display: 'flex', justifyContent: 'center', gap: '30px', marginTop: '30px' },
    card: { background: '#fff', padding: '20px', borderRadius: '15px', width: '250px', boxShadow: '0 5px 15px rgba(0,0,0,0.1)' },
    cardImg: { width: '100%', borderRadius: '10px', marginBottom: '15px' },
    howItWorks: { background: '#f4f4f4', padding: '50px', textAlign: 'center' },
    steps: { display: 'flex', justifyContent: 'center', gap: '40px', marginTop: '30px' },
    step: { background: '#fff', padding: '20px', borderRadius: '15px', width: '200px', boxShadow: '0 5px 10px rgba(0,0,0,0.1)' },
    stepNumber: { background: '#0d7c3e', color: '#fff', width: '40px', height: '40px', lineHeight: '40px', borderRadius: '50%', margin: '0 auto 10px auto', fontWeight: 'bold' },
    cta: { background: '#0d7c3e', color: '#fff', textAlign: 'center', padding: '50px' },
    btnLarge: { fontSize: '20px', padding: '15px 30px', marginTop: '20px', textDecoration: 'none', color: '#fff', background: '#0d7c3e', borderRadius: '5px' }
  };

  return (
    <div style={styles.landingPage}>

      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <h1 style={styles.heroTitle}>AgriTech</h1>
          <p style={styles.heroText}>
            Bridging farmers, buyers, and technology together for a sustainable agricultural future.
          </p>
          <div style={styles.heroButtons}>
            <Link to="/register" style={styles.btn}>Get Started</Link>
            <Link to="/login" style={{...styles.btn, ...styles.btnOutline}}>Login</Link>
          </div>
        </div>
        <div>
          <img src="/assets/hero-farm.jpg" alt="Farming" style={styles.heroImage} />
        </div>
      </section>

      {/* Features Section */}
      <section style={styles.features}>
        <h2>Why Choose AgriTech?</h2>
        <div style={styles.featureCards}>
          <div style={styles.card}>
            <img src="/assets/Feature1.jpg" alt="Direct Market" style={styles.cardImg} />
            <h3>Direct Marketplace</h3>
            <p>Farmers can sell crops directly to buyers without any middlemen.</p>
          </div>
          <div style={styles.card}>
            <img src="/assets/Feature2.jpg" alt="Resource Management" style={styles.cardImg} />
            <h3>Resource Management</h3>
            <p>Manage crops, fertilizers, seeds, and other resources efficiently.</p>
          </div>
          <div style={styles.card}>
            <img src="/assets/Feature3.jpg" alt="Secure Login" style={styles.cardImg} />
            <h3>Secure & Trusted</h3>
            <p>Safe authentication and secure data handling for all users.</p>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section style={styles.howItWorks}>
        <h2>How It Works</h2>
        <div style={styles.steps}>
          <div style={styles.step}>
            <div style={styles.stepNumber}>1</div>
            <h4>Register</h4>
            <p>Create your account as a farmer or buyer.</p>
          </div>
          <div style={styles.step}>
            <div style={styles.stepNumber}>2</div>
            <h4>Manage Crops</h4>
            <p>Add crops, check inventory, and manage resources easily.</p>
          </div>
          <div style={styles.step}>
            <div style={styles.stepNumber}>3</div>
            <h4>Buy & Sell</h4>
            <p>Farmers sell directly and buyers purchase crops seamlessly.</p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section style={styles.cta}>
        <Sprout size={40} />
        <h2>Start your AgriTech journey today!</h2>
        <Link to="/register" style={styles.btnLarge}>Get Started</Link>
      </section>

    </div>
  );
};

export default LandingPage;
