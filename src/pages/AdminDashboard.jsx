import React from 'react';
import { Container, Row, Col, Card, Table } from 'react-bootstrap';
import { Link } from 'react-router-dom'; // Added for internal navigation

function AdminDashboard() {
  return (
    <Container fluid className="p-0">
      <Row className="g-0">
        {/* Sidebar - Dark Green Theme matching your Navbar */}
        <Col md={2} className="text-white p-4 d-none d-md-block" style={{ minHeight: '100vh', backgroundColor: '#0B3D2E' }}>
          <h4 className="fw-bold mb-4">Admin Portal</h4>
          <hr />
          <nav className="d-flex flex-column gap-3">
            {/* Using Link instead of div for actual navigation */}
            <Link to="/admin" className="text-decoration-none" style={{ color: '#ffd700' }}>📊 Dashboard</Link>
            <Link to="/products" className="text-decoration-none text-white">📦 Inventory</Link>
            <Link to="/cart" className="text-decoration-none text-white">📝 Orders</Link>
            <Link to="/" className="text-decoration-none text-white">🏠 View Store</Link>
          </nav>
        </Col>

        {/* Main Content Area */}
        <Col md={10} className="p-4" style={{ backgroundColor: '#f8f9fa' }}>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="fw-bold text-dark">Pharmacy Overview</h2>
            <span className="text-muted">Last Updated: {new Date().toLocaleDateString()}, 2:50 PM</span>
          </div>
          
          {/* Stats Cards Row */}
          <Row className="mb-4">
            <Col md={4} className="mb-3">
              <Card className="text-white border-0 shadow-sm" style={{ backgroundColor: '#145a44' }}>
                <Card.Body className="p-4">
                  <h6 className="text-uppercase small opacity-75">Total Medicines</h6>
                  <h2 className="fw-bold">16</h2> {/* Updated to match your actual list count */}
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-3">
              <Card className="bg-info text-white border-0 shadow-sm">
                <Card.Body className="p-4">
                  <h6 className="text-uppercase small opacity-75">Pending Orders</h6>
                  <h2 className="fw-bold">18</h2>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-3">
              <Card className="bg-secondary text-white border-0 shadow-sm">
                <Card.Body className="p-4">
                  <h6 className="text-uppercase small opacity-75">Today's Sales</h6>
                  <h2 className="fw-bold">Rs. 15,400</h2>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* Data Table Card */}
          <Card className="p-4 border-0 shadow-sm rounded-4">
            <h5 className="fw-bold mb-3">Recent Medicine Orders</h5>
            <Table responsive hover className="align-middle">
              <thead className="table-light">
                <tr>
                  <th>Order ID</th>
                  <th>Patient Name</th>
                  <th>Medicine</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>#PH-992</td>
                  <td>Ali Khan</td>
                  <td>Paracetamol 500mg</td>
                  <td><span className="badge bg-success rounded-pill px-3">Delivered</span></td>
                </tr>
                <tr>
                  <td>#PH-993</td>
                  <td>Sara Ahmed</td>
                  <td>Cough Syrup</td>
                  <td><span className="badge bg-warning text-dark rounded-pill px-3">Pending</span></td>
                </tr>
                <tr>
                  <td>#PH-994</td>
                  <td>John Smith</td>
                  <td>Amoxicillin 250mg</td>
                  <td><span className="badge bg-info text-white rounded-pill px-3">In Transit</span></td>
                </tr>
              </tbody>
            </Table>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default AdminDashboard;