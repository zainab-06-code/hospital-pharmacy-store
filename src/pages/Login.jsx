import React, { useState } from 'react';
import { Container, Card, Form, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({ email: '', password: '' });

  const handleLogin = (e) => {
    e.preventDefault();
    if (credentials.email && credentials.password) {
      navigate('/admin');
    }
  };

  return (
    <div style={{ 
      background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)', 
      minHeight: '85vh',
      display: 'flex',
      alignItems: 'center'
    }}>
      <Container>
        <div className="d-flex justify-content-center">
          <Card className="shadow-lg border-0 rounded-4 overflow-hidden" style={{ maxWidth: '420px', width: '100%' }}>
            {/* Header matches Zainith Prime branding */}
            <div className="p-4 text-center text-white" style={{ background: '#1e3a8a' }}>
              <h2 className="fw-bold mb-0">ZAINITH PRIME</h2>
              <small className="opacity-75">Secure Admin Portal</small>
            </div>

            <Card.Body className="p-5 bg-white">
              <div className="text-center mb-4">
                <h4 className="fw-bold text-dark">Welcome Back</h4>
                <p className="text-muted small">Access your management tools</p>
              </div>

              <Form onSubmit={handleLogin}>
                <Form.Group className="mb-3">
                  <Form.Label className="small fw-bold text-muted">EMAIL</Form.Label>
                  <Form.Control 
                    type="email" 
                    placeholder="admin@zainith.com" 
                    className="py-2 border-light-subtle shadow-sm"
                    required 
                    onChange={(e) => setCredentials({...credentials, email: e.target.value})}
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label className="small fw-bold text-muted">PASSWORD</Form.Label>
                  <Form.Control 
                    type="password" 
                    placeholder="••••••••" 
                    className="py-2 border-light-subtle shadow-sm"
                    required 
                    onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                  />
                </Form.Group>

                <Button 
                  type="submit" 
                  className="w-100 fw-bold py-2 mb-3 rounded-pill shadow-sm border-0"
                  style={{ backgroundColor: '#ffb300', color: '#000' }}
                >
                  LOG IN
                </Button>

                <div className="text-center">
                  <a href="/" className="text-decoration-none small text-muted">
                    ← Return to Store
                  </a>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </div>
      </Container>
    </div>
  );
};

export default LoginPage;