import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
// Importing the medicines array from your data file
import medicines from '../data/medicines'; 
import MedicineCard from '../components/MedicineCard';
import { Container, Row, Col, Button } from 'react-bootstrap';

const Products = ({ addToCart }) => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // 1. Capture filters from the navigation state
  const activeFilter = location.state?.filter;   // From "View All" buttons
  const searchQuery = location.state?.search;    // From Navbar Search Bar

  const categories = [
    "Tablets", 
    "Syrups", 
    "Medical Equipment", 
    "Health and Safety"
  ];

  // Auto-scroll to top whenever the filter or search changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeFilter, searchQuery]);

  // Function to clear all filters and show everything
  const clearFilters = () => {
    navigate('/products', { state: {} });
  };

  return (
    <Container className="py-5">
      {/* Dynamic Page Title */}
      <h1 className="text-center mb-5 fw-bold" style={{ color: '#1e3a8a' }}>
        {searchQuery ? `Search Results for: "${searchQuery}"` : 
         activeFilter ? `${activeFilter} Section` : "Pharmacy Products"}
      </h1>

      {categories.map((category) => {
        // FILTER LOGIC: If a category button was clicked, skip other categories
        if (activeFilter && activeFilter !== category) return null;

        // SEARCH LOGIC: Filter items by name based on the search bar input
        let filteredItems = medicines.filter((item) => item.category === category);
        
        if (searchQuery) {
          filteredItems = filteredItems.filter((item) =>
            item.name.toLowerCase().includes(searchQuery.toLowerCase())
          );
        }

        // Don't show the category header if no items match the search
        if (filteredItems.length === 0) return null;

        return (
          <div key={category} className="mb-5">
            <h2 className="text-uppercase border-bottom border-3 pb-2 mb-4" 
                style={{ color: '#1e3a8a', borderColor: '#3b82f6' }}>
              {category}
            </h2>
            
            <Row className="g-4">
              {filteredItems.map((item) => (
                <Col key={item.id} xs={12} sm={6} md={4} lg={3}>
                  <MedicineCard 
                    medicine={item} 
                    addToCart={addToCart} 
                  />
                </Col>
              ))}
            </Row>
          </div>
        );
      })}

      {/* Show "No Results" message if search matches nothing */}
      {searchQuery && medicines.filter(m => m.name.toLowerCase().includes(searchQuery.toLowerCase())).length === 0 && (
        <div className="text-center py-5">
          <p className="lead text-muted">No medicines found matching "{searchQuery}"</p>
          <Button variant="primary" onClick={clearFilters}>View All Products</Button>
        </div>
      )}

      {/* Helper button to reset filters */}
      {(activeFilter || searchQuery) && (
        <div className="text-center mt-4">
          <Button 
            variant="outline-primary" 
            onClick={clearFilters}
            style={{ borderRadius: '20px' }}
          >
            ← Back to All Products
          </Button>
        </div>
      )}
    </Container>
  );
};

export default Products;