import React from 'react';
import { Link } from 'react-router-dom';
import { Home as HomeIcon, PlusCircle, ShoppingCart, List, Package, Database, Inbox } from 'lucide-react';

const Home = () => {
  const styles = {
    container: {
      display: 'flex',
      minHeight: '100vh',
      fontFamily: 'Arial, sans-serif',
      background: '#f4f7f9'
    },
    sidebar: {
      width: '250px',
      background: '#0d7c3e',
      color: '#fff',
      display: 'flex',
      flexDirection: 'column',
      padding: '30px 20px'
    },
    sidebarItem: {
      display: 'flex',
      alignItems: 'center',
      padding: '15px 10px',
      marginBottom: '10px',
      borderRadius: '8px',
      cursor: 'pointer',
      textDecoration: 'none',
      color: '#fff',
      fontWeight: 'bold',
      transition: '0.3s'
    },
    sidebarItemHover: {
      background: '#0a5c2e'
    },
    sidebarIcon: {
      marginRight: '10px'
    },
    mainContent: {
      flex: 1,
      padding: '30px'
    },
    header: {
      fontSize: '32px',
      fontWeight: 'bold',
      marginBottom: '20px',
      color: '#0d7c3e'
    },
    cardsContainer: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '20px'
    },
    card: {
      flex: '1 1 300px',
      background: '#fff',
      padding: '20px',
      borderRadius: '12px',
      boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center',
      transition: '0.3s',
      cursor: 'pointer'
    },
    cardHover: {
      transform: 'translateY(-5px)',
      boxShadow: '0 8px 25px rgba(0,0,0,0.15)'
    },
    cardIcon: {
      marginBottom: '15px',
      color: '#0d7c3e'
    },
    cardTitle: {
      fontSize: '20px',
      fontWeight: 'bold',
      marginBottom: '10px'
    },
    cardText: {
      fontSize: '14px',
      color: '#555'
    }
  };

  const sidebarLinks = [
    { name: 'Dashboard', path: '/home', icon: <HomeIcon size={20} /> },
    { name: 'Add Crops', path: '/add-crops', icon: <PlusCircle size={20} /> },
    { name: 'Marketplace', path: '/marketplace', icon: <ShoppingCart size={20} /> },
    { name: 'My Crops', path: '/my-crops', icon: <List size={20} /> },
    { name: 'My Orders', path: '/my-orders', icon: <Package size={20} /> },
    { name: 'Received Orders', path: '/received-orders', icon: <Inbox size={20} /> },
    { name: 'Resources', path: '/resources', icon: <Database size={20} /> }
  ];

  const cardDetails = [
    { title: 'Add Crops', text: 'Add your crops and manage inventory easily.', path: '/add-crops', icon: <PlusCircle size={40} /> },
    { title: 'Marketplace', text: 'Buy and sell crops directly with buyers.', path: '/marketplace', icon: <ShoppingCart size={40} /> },
    { title: 'My Crops', text: 'View and manage your crops efficiently.', path: '/my-crops', icon: <List size={40} /> },
    { title: 'My Orders', text: 'Track orders placed by you.', path: '/my-orders', icon: <Package size={40} /> },
    { title: 'Received Orders', text: 'Manage orders received from buyers.', path: '/received-orders', icon: <Inbox size={40} /> },
    { title: 'Resources', text: 'Manage fertilizers, seeds, and other resources.', path: '/resources', icon: <Database size={40} /> }
  ];

  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <h2>AgriTech</h2>
        {sidebarLinks.map((link, index) => (
          <Link
            key={index}
            to={link.path}
            style={styles.sidebarItem}
            onMouseOver={e => e.currentTarget.style.background = styles.sidebarItemHover.background}
            onMouseOut={e => e.currentTarget.style.background = 'transparent'}
          >
            <span style={styles.sidebarIcon}>{link.icon}</span>
            {link.name}
          </Link>
        ))}
      </div>

      {/* Main Content */}
      <div style={styles.mainContent}>
        <div style={styles.header}>Welcome to AgriTech Dashboard</div>
        <div style={styles.cardsContainer}>
          {cardDetails.map((card, index) => (
            <Link
              to={card.path}
              key={index}
              style={styles.card}
              onMouseOver={e => e.currentTarget.style.transform = 'translateY(-5px)'}
              onMouseOut={e => e.currentTarget.style.transform = 'translateY(0px)'}
            >
              <div style={styles.cardIcon}>{card.icon}</div>
              <div style={styles.cardTitle}>{card.title}</div>
              <div style={styles.cardText}>{card.text}</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
