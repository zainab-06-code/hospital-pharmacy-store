import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card, ListGroup } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

// Renamed to ShippingPage to resolve asset name conflicts
const ShippingPage = ({ cart, setCart }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ fullName: '', address: '', phone: '' });

  // Dynamically calculate the total
  const totalPrice = cart.reduce((total, item) => total + item.price, 0);

  const handleConfirmOrder = (e) => {
    e.preventDefault();
    alert(`Order Placed! Thank you, ${formData.fullName}.\nTotal: Rs. ${totalPrice}`);
    setCart([]); // Clears the cart count
    navigate('/'); // Redirect to Home
  };

  return (
    <Container className="py-5">
      <h2 className="mb-4 fw-bold" style={{ color: '#1e3a8a' }}>Shipping Details</h2>
      <Row>
        <Col md={7}>
          <Card className="shadow-sm border-0 p-4">
            <Form onSubmit={handleConfirmOrder}>
              <Form.Group className="mb-3">
                <Form.Label className="fw-bold">Full Name</Form.Label>
                <Form.Control type="text" placeholder="Receiver's Name" required 
                  onChange={(e) => setFormData({...formData, fullName: e.target.value})} />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label className="fw-bold">Address</Form.Label>
                <Form.Control as="textarea" rows={3} placeholder="Full home address" required 
                  onChange={(e) => setFormData({...formData, address: e.target.value})} />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label className="fw-bold">Phone Number</Form.Label>
                <Form.Control type="text" placeholder="03xx-xxxxxxx" required 
                  onChange={(e) => setFormData({...formData, phone: e.target.value})} />
              </Form.Group>
              <Button variant="warning" type="submit" className="w-100 fw-bold py-2 mt-3 shadow-sm rounded-pill border-0">
                Confirm Order
              </Button>
            </Form>
          </Card>
        </Col>

        <Col md={5}>
          <Card className="shadow-sm border-0 overflow-hidden">
            <Card.Header className="text-white text-center fw-bold py-3" style={{ backgroundColor: '#1e3a8a' }}>
              Order Summary
            </Card.Header>
            <ListGroup variant="flush">
              {cart.map((item, index) => (
                <ListGroup.Item key={index} className="d-flex justify-content-between">
                  <span>{item.name}</span>
                  <span className="fw-bold">Rs. {item.price}</span>
                </ListGroup.Item>
              ))}
              <ListGroup.Item className="d-flex justify-content-between fs-5 fw-bold bg-light py-3">
                <span>Total Amount:</span>
                <span style={{ color: '#1e3a8a' }}>Rs. {totalPrice}</span>
              </ListGroup.Item>
            </ListGroup>
            {/* Preserving your specific UI delivery note */}
            <div className="bg-light p-3 m-2 rounded text-center">
              <small className="text-muted d-block italic">
                * Delivery usually takes 12-24 hours within the city.
              </small>
            </div>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default ShippingPage;