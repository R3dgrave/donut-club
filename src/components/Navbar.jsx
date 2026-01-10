import React from 'react';
import { Navbar, Container, Nav, Button, Badge } from 'react-bootstrap';
import { useCart } from '../context/CartContext';
import logo from '/img/logo-50x50.png';

const NavbarDonut = ({ onShowCart }) => {
  const { cart } = useCart();
  const cartCount = cart.reduce((total, item) => total + item.cantidad, 0);

  return (
    <Navbar
      variant="dark"
      expand="lg"
      sticky="top"
      className="py-2"
      style={{
        backgroundColor: '#6F4E37',
        color: '#FFF5E1',
        backdropFilter: 'blur(10px)',
      }}
    >
      <Container>
        <Navbar.Brand href="#home" className="navbar-brand d-flex align-items-center">
          <img
            src={logo}
            width="50"
            height="50"
            alt="Donut Shop Logo"
            className="d-inline-block align-top me-2"
            style={{ objectFit: 'contain' }}
          />
          <span style={{
            fontFamily: "'Fredoka One', cursive",
            color: '#FFF5E1',
            fontSize: '1.6rem'
          }}>
            DonutShop
          </span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" className="border-0 shadow-none" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="mx-auto text-center">
            <Nav.Link href="#home" className="fw-bold px-3 text-uppercase small">Inicio</Nav.Link>
            <Nav.Link href="#menu" className="fw-bold px-3 text-uppercase small">Vitrina</Nav.Link>
            <Nav.Link href="#nosotros" className="fw-bold px-3 text-uppercase small">Nosotros</Nav.Link>
            <Nav.Link href="#faq" className="fw-bold px-3 text-uppercase small">Dudas</Nav.Link>
            <Nav.Link href="#contacto" className="fw-bold px-3 text-uppercase small">Contacto</Nav.Link>
          </Nav>

          <div className="d-flex align-items-center justify-content-center gap-2 mt-3 mt-lg-0">
            <Button
              variant="light"
              onClick={onShowCart}
              className="position-relative p-0 d-flex align-items-center justify-content-center btn-add-cart"
              aria-label="Abrir carrito de compras"
              style={{
                backgroundColor: '#6F4E37',
                color: 'white',
                width: '55px',
                height: '45px',
                border: 'none',
              }}
            >
              <span style={{ fontSize: '1.3rem' }}>🛒</span>
              {cartCount > 0 && (
                <Badge
                  pill
                  className="position-absolute top-0 start-100 translate-middle shadow-sm"
                  style={{ backgroundColor: '#FF85A2', color: 'white', padding: '0.5em 0.7em' }}
                >
                  {cartCount}
                </Badge>
              )}
            </Button>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavbarDonut;