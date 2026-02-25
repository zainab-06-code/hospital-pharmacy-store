import React from 'react'; 
import { Container, Row, Col, Card, Button } from "react-bootstrap";
// 1. Import useNavigate to enable page transitions
import { useNavigate } from 'react-router-dom';

function Cart({ cart, removeFromCart }) {
  // 2. Initialize the navigate function
  const navigate = useNavigate();

  // Calculate total price based on the price property in your medicines.js
  const totalPrice = cart.reduce((total, item) => total + item.price, 0);

  return (
    <Container className="my-5">
      {/* Header Section */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold" style={{ color: '#1e3a8a' }}>Your Shopping Cart</h2>
        <span className="badge p-2 fs-6" style={{ backgroundColor: '#1e3a8a' }}>{cart.length} Items</span>
      </div>

      {cart.length === 0 ? (
        /* Empty Cart View */
        <div className="text-center py-5 shadow-sm rounded bg-light border">
          <h4 className="text-muted">Your cart is currently empty.</h4>
          <p>Please browse our sections for Tablets, Syrups, or Equipment.</p>
          {/* 3. Use navigate instead of href to keep the app state */}
          <Button variant="primary" onClick={() => navigate('/products')}>Go Back to Store</Button>
        </div>
      ) : (
        <>
          {/* List of Added Medicines */}
          <Row>
            {cart.map((item, index) => (
              <Col md={6} lg={4} key={`${item.id}-${index}`} className="mb-4">
                <Card className="shadow-sm h-100 border-0">
                  <Card.Img
                    variant="top"
                    src={item.image}
                    alt={item.name}
                    style={{ height: "180px", objectFit: "contain", padding: "10px" }}
                    onError={(e) => { e.target.src = 'https://via.placeholder.com/150?text=Medicine+Image'; }}
                  />
                  <Card.Body className="d-flex flex-column">
                    <Card.Title className="fw-bold">{item.name}</Card.Title>
                    <Card.Text className="text-muted small flex-grow-1">
                      {item.description}
                    </Card.Text>
                    <div className="d-flex justify-content-between align-items-center mt-3">
                      <h6 className="fw-bold mb-0" style={{ color: '#1e3a8a' }}>
                        Rs. {item.price}
                      </h6>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => removeFromCart(index)}
                      >
                        Remove
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>

          <hr className="my-4" />

          {/* Checkout Summary Card */}
          <Card className="p-4 border-0 shadow-sm bg-white rounded-4 mb-5">
            <div className="d-flex justify-content-between align-items-center">
              <h4 className="fw-bold mb-0">Total Amount:</h4>
              <h4 className="fw-bold mb-0" style={{ color: '#1e3a8a' }}>
                Rs. {totalPrice}
              </h4>
            </div>
            {/* 4. Updated onClick to navigate to the /shipping route */}
            <Button 
              className="mt-3 py-3 fw-bold border-0 shadow" 
              style={{ backgroundColor: '#1e3a8a' }}
              size="lg"
              onClick={() => navigate('/shipping')}
            >
              Proceed to Checkout
            </Button>
          </Card>
        </>
      )}
    </Container>
  );
}

export default Cart;