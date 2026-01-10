import React from 'react';
import { Container, Row, Col, Stack } from 'react-bootstrap';
import logo from '/img/logo-50x50.png';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const footerPink = "#FFC2D1";

  const iconStyle = {
    fontSize: '1.8rem',
    cursor: 'pointer',
    color: '#FFF5E1',
    transition: 'transform 0.3s ease, color 0.3s ease',
  };

  const linkStyle = {
    textDecoration: 'none',
    color: '#FFF5E1',
    opacity: 0.75,
    transition: 'all 0.3s ease',
    fontSize: '0.95rem'
  };

  return (
    <footer style={{ backgroundColor: '#6F4E37', color: '#FFF5E1', marginTop: '80px' }}>
      <Container className="py-5">
        <Row className="gy-4">
          <Col md={4} className="text-center text-md-start d-flex align-items-center flex-column">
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
            <p className="mt-3" style={{ opacity: 0.8, fontSize: '0.95rem' }}>
              Llevando la dulzura directamente a tu puerta en todo Santiago.
              Donas artesanales hechas con amor cada mañana.
            </p>
          </Col>

          <Col md={4} className="text-center">
            <h3 className="fw-bold mb-4" style={{ color: footerPink, textTransform: 'uppercase', fontSize: '1rem', letterSpacing: '1px' }}>
              Explora
            </h3>
            <Stack gap={2} className="align-items-center">
              {[
                { name: 'Inicio', href: '#home' },
                { name: 'Vitrina', href: '#menu' },
                { name: 'Nosotros', href: '#nosotros' },
                { name: 'Dudas', href: '#faq' },
                { name: 'Contacto', href: '#contacto' }
              ].map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  style={linkStyle}
                  onMouseOver={(e) => { e.target.style.opacity = '1'; e.target.style.color = '#FF85A2'; e.target.style.paddingLeft = '10px'; }}
                  onMouseOut={(e) => { e.target.style.opacity = '0.75'; e.target.style.color = '#FFF5E1'; e.target.style.paddingLeft = '0'; }}
                >
                  {link.name}
                </a>
              ))}
            </Stack>
          </Col>

          <Col md={4} className="text-center text-md-end">
            <h3 className="fw-bold mb-4" style={{ color: footerPink, textTransform: 'uppercase', fontSize: '1rem', letterSpacing: '1px' }}>
              Síguenos
            </h3>
            <div className="d-flex justify-content-center justify-content-md-end gap-4 mb-4">
              <span
                style={iconStyle}
              >
                <i className="bi bi-instagram"></i>
              </span>
              <span
                style={iconStyle}
              >
                <i className="bi bi-facebook"></i>
              </span>
              <span
                style={iconStyle}
              >
                <i className="bi bi-whatsapp"></i>
              </span>
            </div>
            <p className="small mb-1">📍 Región Metropolitana, Chile</p>
            <p className="small">📞 +56 9 1234 5678</p>
          </Col>
        </Row>

        <hr style={{ borderColor: '#FF85A2', opacity: 0.3, margin: '40px 0' }} />

        <div className="text-center small opacity-75">
          © {currentYear} DonutShop - Creado con ❤️ para amantes del dulce.
        </div>
      </Container>
    </footer>
  );
};

export default Footer;