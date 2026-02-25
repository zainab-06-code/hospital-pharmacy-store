import React, { useState } from 'react';
import { Navbar, Nav, Container, Form, FormControl, Button, Badge } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';

function Navigation({ cartCount }) {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate('/products', { state: { search: searchTerm } });
      setSearchTerm(""); 
    }
  };

  return (
    <Navbar expand="lg" variant="dark" className="sticky-top shadow-sm" style={{ background: 'linear-gradient(90deg, #1e3a8a 0%, #3b82f6 100%)' }}>
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold fs-4">
           <span style={{ color: '#ffd700' }}>ZAINITH PRIME</span> PHARMACARE
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Form className="d-flex mx-auto my-2 my-lg-0 w-50" onSubmit={handleSearch}>
            <FormControl type="search" placeholder="Search medicines..." className="me-2 rounded-pill border-0 shadow-sm" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
            <Button variant="warning" className="rounded-pill px-4 fw-bold shadow-sm" type="submit">Search</Button>
          </Form>
          <Nav className="ms-auto align-items-center">
            <Nav.Link as={Link} to="/" className="px-3 fw-semibold">Home</Nav.Link>
            <Nav.Link as={Link} to="/products" className="px-3 fw-semibold">Medicines</Nav.Link>
            {/* Points to /login for the admin portal */}
            <Nav.Link as={Link} to="/login" className="px-3 fw-semibold">Admin</Nav.Link>
            <Nav.Link as={Link} to="/cart" className="ms-lg-3">
              <div className="btn btn-outline-light rounded-pill px-3 position-relative border-2 fw-bold">
                🛒 Cart
                {cartCount > 0 && <Badge pill bg="warning" text="dark" className="position-absolute top-0 start-100 translate-middle shadow-sm">{cartCount}</Badge>}
              </div>
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Navigation;