import React from 'react';
import { Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  return (
    <div className="bg-dark text-white p-3 vh-100 shadow" style={{ minWidth: '250px' }}>
      <h4 className="text-success fw-bold mb-4">Admin Panel</h4>
      <Nav className="flex-column">
        <Link to="/admin" className="nav-link text-white mb-2 hover-effect">📊 Dashboard Overview</Link>
        <Link to="/products" className="nav-link text-white mb-2">💊 Manage Products</Link>
        <Link to="/" className="nav-link text-white mb-2">🛒 View Storefront</Link>
        <Link to="/login" className="nav-link text-danger mt-5">🚪 Logout</Link>
      </Nav>
    </div>
  );
};

export default Sidebar;