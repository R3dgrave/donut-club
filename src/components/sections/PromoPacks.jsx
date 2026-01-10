import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Badge, Button, Carousel } from 'react-bootstrap';
import { useCart } from '../../context/CartContext';
import { PROMO_PACKS } from '../../data/data';

const PromoPacks = ({ onAddSuccess }) => {
  const { addToCart } = useCart();
  const [timeLeft, setTimeLeft] = useState({ minutos: 45, segundos: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.segundos > 0) return { ...prev, segundos: prev.segundos - 1 };
        if (prev.minutos > 0) return { ...prev, minutos: prev.minutos - 1, segundos: 59 };
        return { minutos: 0, segundos: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <Container className="my-5 px-0">
      <Carousel
        fade
        indicators={true}
        interval={5000}
        className="shadow-lg"
        style={{ borderRadius: '40px', overflow: 'hidden' }}
      >
        {PROMO_PACKS.map((pack) => (
          <Carousel.Item key={pack.id}>
            <div
              className="position-relative overflow-hidden promo-banner-container"
              style={{
                background: `linear-gradient(90deg, rgba(111,78,55,0.95) 0%, rgba(111,78,55,0.6) 50%, rgba(0,0,0,0) 100%), url(${pack.imagen})`,
                loading: "lazy",
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                minHeight: '500px',
                display: 'flex',
                alignItems: 'center'
              }}
            >
              <div className="p-4 p-md-5 w-100">
                <Row>
                  <Col lg={7} xl={6}>
                    <Badge pill bg="danger" className="mb-3 px-3 py-2 fs-6 pulse-animation">
                      🔥 {pack.badge || 'OFERTA ESPECIAL'}
                    </Badge>

                    <h2 style={{
                      fontFamily: "'Fredoka One', cursive",
                      fontSize: '3.5rem',
                      color: 'white',
                      textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
                    }}>
                      {pack.nombre}
                    </h2>

                    <p className="fs-5 mt-3 text-white opacity-90">
                      {pack.desc}. ¡Aprovecha este precio especial antes que se agote!
                    </p>

                    <div className="d-flex flex-wrap align-items-center gap-3 my-4">
                      <div className="price-tag px-4 py-2 rounded-pill shadow-lg" style={{ backgroundColor: '#2d2d2d', color: 'white' }}>
                        <span className="text-decoration-line-through small d-block" style={{ fontSize: '0.8rem' }}>
                          Antes ${(pack.precio * 1.3).toLocaleString('es-CL')}
                        </span>
                        <span className="fs-2 fw-bold" style={{ color: 'white' }}>
                          ${pack.precio.toLocaleString('es-CL')}
                        </span>
                      </div>

                      <div className="text-center bg-dark bg-opacity-75 p-2 rounded-4 px-3 border border-secondary text-white">
                        <small className="d-block text-uppercase opacity-75" style={{ fontSize: '0.6rem' }}>Termina en</small>
                        <span className="fw-bold font-monospace fs-4">
                          {String(timeLeft.minutos).padStart(2, '0')}:{String(timeLeft.segundos).padStart(2, '0')}
                        </span>
                      </div>
                    </div>

                    <Button
                      onClick={() => { addToCart(pack); onAddSuccess(); }}
                      className="btn-lg px-5 py-3 border-0 fw-bold shadow-lg hover-grow-btn w-100 w-sm-auto"
                      style={{ backgroundColor: 'deepPink', color: '#fff', borderRadius: 'none' }}
                    >
                      AÑADIR PACK AL CARRITO 🛒
                    </Button>
                  </Col>
                </Row>
              </div>

            </div>
          </Carousel.Item>
        ))}
      </Carousel>
    </Container>
  );
};

export default PromoPacks;