import React, { Component } from 'react';
import { Navbar, Container, Col } from 'react-bootstrap';

class Footer extends Component {
  render() {
    const currentYear = new Date().getFullYear();
    
    return (
      <Navbar fixed="bottom" bg="dark" variant="dark">
        <Container>
          <Col className="text-center text-white">
            All Rights Reserved by YourName &copy; {currentYear}
          </Col>
        </Container>
      </Navbar>
    );
  }
}

export default Footer;
