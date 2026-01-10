import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, InputGroup } from 'react-bootstrap';
import donut from '/img/donut-6.webp';

const NewsletterPopup = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      const hasSubscribed = localStorage.getItem('donut_subscribed');
      if (!hasSubscribed) {
        setShow(true);
      }
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => setShow(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem('donut_subscribed', 'true');
    alert("¡Cupón enviado! Revisa tu correo 🍩✨");
    handleClose();
  };

  return (
    <Modal show={show} onHide={handleClose} centered size="lg" className="newsletter-modal">
      <Modal.Body className="p-0 overflow-hidden" style={{ borderRadius: '30px' }}>
        <div className="d-md-flex">
          {/* Imagen Lateral */}
          <div className="d-none d-md-block w-50" style={{
            backgroundImage: 'url(' + donut + ')',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            minHeight: '400px'
          }} />

          <div className="w-100 w-md-50 p-5 text-center d-flex flex-column justify-content-center bg-white">
            <div className="mb-3 fs-1">🎁</div>
            <h2 style={{ fontFamily: "'Fredoka One', cursive", color: '#6F4E37' }}>
              ¡Regalo Dulce!
            </h2>
            <p className="text-muted">
              Suscríbete y recibe un <span className="fw-bold text-danger">10% OFF</span> en tu primera compra artesanal.
            </p>

            <Form onSubmit={handleSubmit} className="mt-4">
              <Form.Group className="mb-3">
                <Form.Control
                  type="email"
                  placeholder="tu@correo.com"
                  required
                  className="rounded-pill border-2 p-3 text-center"
                />
              </Form.Group>
              <Button
                type="submit"
                className="w-100 py-3 border-0 fw-bold hover-grow-btn shadow"
                style={{ backgroundColor: '#FF85A2', borderRadius: '15px' }}
              >
                ¡QUIERO MI DESCUENTO!
              </Button>
              <button
                type="button"
                onClick={handleClose}
                className="btn btn-link mt-3 text-muted text-decoration-none small"
              >
                No gracias, prefiero pagar el precio completo
              </button>
            </Form>
          </div>
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default NewsletterPopup;