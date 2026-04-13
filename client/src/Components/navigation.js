import React from "react";
import { Container, Row, Col, Nav, Dropdown, Form } from "react-bootstrap";
import { Link } from "react-router-dom";
import 'bootstrap-icons/font/bootstrap-icons.css';

function Header() {
  return (
    <div className="header py-3 bg-light">
      <Container>

        <Row className="align-items-center">

          {/* Logo */}
          <Col lg={2}>
            <h3 className="fw-bold">
              <span style={{color:"#7fad39"}}>🌿</span> nature 
            </h3>
          </Col>

          {/* Search */}
          <Col lg={5}>
            <div className="d-flex align-items-center bg-white p-2 rounded-pill shadow-sm">

              <Form.Select className="border-0 w-auto">
                <option>All Categories</option>
                <option>Vegetables</option>
                <option>Fruits</option>
                <option>Meat</option>
              </Form.Select>

              <Form.Control
                type="text"
                placeholder="Search for more than 20,000 products"
                className="border-0"
              />

              <i className="bi bi-search ms-2"></i>

            </div>
          </Col>

          {/* Navigation */}
          <Col lg={3}>
            <Nav className="justify-content-center fw-bold">

  <Nav.Link as={Link} to="/">
    HOME
  </Nav.Link>
  <Nav.Link as={Link} to="/about">
    ABOUT
  </Nav.Link>

  

  <Dropdown>
    <Dropdown.Toggle variant="light" className="border-0 fw-bold">
      PAGES
    </Dropdown.Toggle>

    <Dropdown.Menu>
       <Dropdown.Item as={Link} to="/cart">
        cart
      </Dropdown.Item>
      <Dropdown.Item as={Link} to="/register">
        Register
      </Dropdown.Item>

      <Dropdown.Item as={Link} to="/login">
        Login
      </Dropdown.Item>

      <Dropdown.Item as={Link} to="/users">
        User
      </Dropdown.Item>
    </Dropdown.Menu>
  </Dropdown>

</Nav>
          </Col>

          {/* Icons */}
          <Col lg={2} className="text-end">

            <i className="bi bi-person fs-4 me-3"></i>
            <i className="bi bi-bookmark fs-4 me-3"></i>
            <i className="bi bi-bag fs-4"></i>

          </Col>

        </Row>

      </Container>
    
    </div>
  );
}

export default Header;