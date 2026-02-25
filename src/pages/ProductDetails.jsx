import { useParams, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Button, Card, Badge } from 'react-bootstrap';
import medicines from '../data/medicines';

function ProductDetails({ addToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // Find the medicine that matches the ID from the URL
  const product = medicines.find((m) => m.id === parseInt(id));

  // Safety check if product doesn't exist
  if (!product) {
    return (
      <Container className="py-5 text-center">
        <h2 className="text-danger">Product not found!</h2>
        <Button variant="primary" onClick={() => navigate('/products')}>Return to Shop</Button>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      {/* Navigation back button */}
      <Button 
        variant="link" 
        onClick={() => navigate(-1)} 
        className="text-success mb-3 p-0 text-decoration-none fw-bold"
      >
        ← Back to Medicines
      </Button>

      <Card className="shadow border-0 p-4 bg-white">
        <Row className="align-items-center">
          {/* Product Image Section */}
          <Col md={5} className="text-center mb-4 mb-md-0">
            <img 
              src={product.image} 
              alt={product.name} 
              className="img-fluid rounded shadow-sm" 
              style={{ maxHeight: '400px', width: '100%', objectFit: 'contain' }} 
            />
          </Col>

          {/* Product Info Section */}
          <Col md={7}>
            <Badge bg="info" className="mb-2 px-3 py-2">{product.category}</Badge>
            <h1 className="fw-bold text-success display-5">{product.name}</h1>
            <h3 className="text-dark mb-4 fw-bold">Rs. {product.price}</h3>
            
            <p className="text-muted fs-5 leading-relaxed">
              {product.description}
            </p>
            
            <hr className="my-4" />
            
            {/* Action Buttons */}
            <div className="d-grid gap-3 d-md-flex">
              <Button 
                variant="primary" 
                size="lg" 
                className="px-5 shadow-sm"
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </Button>
              <Button variant="outline-success" size="lg" className="px-5">
                Buy Now
              </Button>
            </div>
            
            <p className="mt-4 small text-muted">
              <i className="bi bi-shield-check text-success me-2"></i>
              🛡️ Verified by Hospital Pharmacist
            </p>
          </Col>
        </Row>
      </Card>
    </Container>
  );
}

// CRITICAL: This line must match the function name and have no typos
export default ProductDetails;