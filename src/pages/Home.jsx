import React from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Home = () => {
  // These categories match the 'category' strings in your data for filtering
  const categories = [
    { title: "Tablets", icon: "💊", color: "#e3f2fd" }, 
    { title: "Syrups", icon: "🧴", color: "#e1f5fe" }, 
    { title: "Medical Equipment", icon: "🩺", color: "#e0f2f1" }, 
    { title: "Health and Safety", icon: "🛡️", color: "#e8eaf6" } 
  ];

  return (
    <Container fluid className="p-0">
      {/* HERO SECTION - Updated with ZAINITH PRIME PHARMACARE branding */}
      <div style={{ 
        position: 'relative',
        background: `linear-gradient(rgba(30, 58, 138, 0.85), rgba(30, 58, 138, 0.85)), url('/images/Background.jpeg')`, 
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        padding: '100px 0', 
        color: 'white',
      }}>
        <Container>
          <Row className="align-items-center">
            <Col md={7}>
              {/* Updated Heading as requested */}
              <h1 className="display-3 fw-bold mb-3 text-uppercase">
                HOSPITAL <br/>
                <span style={{ color: '#ffd700' }}>PHARMACY STORE</span>
              </h1>
              <p className="lead mb-4 opacity-90">
                Welcome to <strong>Zainith Prime Pharmacare</strong>. Your trusted source for authentic medicines, 
                healthcare equipment, and safety supplies. Quality healthcare delivered right to 
                your doorstep with professional care.
              </p>
              <Button as={Link} to="/products" variant="warning" size="lg" className="fw-bold px-5 rounded-pill shadow border-0">
                Browse Medicines
              </Button>
            </Col>
            
            <Col md={5} className="text-center d-none d-md-block">
              {/* Featured Photo Frame */}
              <div className="p-2 bg-white rounded-4 shadow-lg d-inline-block">
                <img 
                  src="/images/Background.jpeg" 
                  alt="Zainith Prime Pharmacare Store" 
                  className="rounded-3"
                  style={{ width: '100%', maxWidth: '450px', height: '300px', objectFit: 'cover' }}
                />
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* CATEGORY CARDS SECTION */}
      <Container className="my-5 py-5">
        <h2 className="text-center fw-bold mb-5" style={{ color: '#1e3a8a' }}>Shop By Category</h2>
        <Row className="g-4">
          {categories.map((cat) => (
            <Col key={cat.title} md={3} sm={6}>
              <Card className="text-center border-0 shadow-sm h-100 py-4 card-hover-effect" style={{ backgroundColor: cat.color }}>
                <Card.Body>
                  <div className="display-4 mb-3">{cat.icon}</div>
                  <h5 className="fw-bold" style={{ color: '#1e3a8a' }}>{cat.title}</h5>
                  
                  {/* Category Filter Logic: Passes state to Products.jsx */}
                  <Button 
                    as={Link} 
                    to="/products" 
                    state={{ filter: cat.title }}
                    variant="primary" 
                    size="sm" 
                    className="mt-3 rounded-pill px-4 border-0"
                    style={{ backgroundColor: '#1e3a8a' }}
                  >
                    View All
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </Container>
  );
};

export default Home;