import 'bootstrap/dist/css/bootstrap.min.css';
import React, { useState, lazy, Suspense } from 'react';
import { Container, Row, Col, Toast, ToastContainer } from 'react-bootstrap';
import { DONUTS } from './data/data';
import './App.css';

import NavbarDonut from './components/Navbar';
import CartOffcanvas from './components/CartOffcanvas';
import HeroBanner from './components/sections/HeroBanner';
import DonutCard from './components/DonutCard';

const AboutUs = lazy(() => import('./components/sections/AboutUs'));
const PromoPacks = lazy(() => import('./components/sections/PromoPacks'));
const Testimonials = lazy(() => import('./components/sections/Testimonials'));
const Faq = lazy(() => import('./components/sections/Faq'));
const Contact = lazy(() => import('./components/sections/Contact'));
const Footer = lazy(() => import('./components/Footer'));
const NewsletterPopup = lazy(() => import('./components/sections/NewsletterPopup'));

function App() {
  const [showCart, setShowCart] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [lastAdded, setLastAdded] = useState("");

  const notifyAdd = (donutName) => {
    setLastAdded(donutName);
    setShowToast(true);
  };

  return (
    <div style={{ backgroundColor: '#FFF5E1', minHeight: '100vh' }}>
      <NavbarDonut onShowCart={() => setShowCart(true)} />

      <main>
        <HeroBanner />

        <section id="menu" aria-labelledby="menu-title">
          <Container className="py-5">
            <header className="text-center mb-5">
              <h2 id="menu-title" style={{
                color: '#6F4E37',
                fontWeight: 'bold',
                fontSize: '2.5rem',
                fontFamily: "'Fredoka One', cursive"
              }}>
                🍩 Nuestra Vitrina
              </h2>
              <p className="lead text-muted">Hechas a mano con ingredientes premium cada mañana</p>
            </header>

            <Row>
              {DONUTS.map(donut => (
                <Col md={6} lg={4} key={donut.id} className="mb-4">
                  <DonutCard
                    donut={donut}
                    onAddSuccess={() => notifyAdd(donut.nombre)}
                  />
                </Col>
              ))}
            </Row>
          </Container>
        </section>

        <Suspense fallback={
          <div className="donut-loader">
            <span className="donut-spinning" role="img" aria-label="dona cargando">🍩</span>
            <p className="loading-text">HORNEANDO DULZURA...</p>
          </div>
        }>
          <AboutUs />
          <PromoPacks onAddSuccess={() => notifyAdd("Pack Promocional")} />
        </Suspense>

        <Suspense fallback={null}>
          <Testimonials />
          <Faq />
          <Contact />
          <Footer />
          <NewsletterPopup />
        </Suspense>
      </main>

      <ToastNotification
        show={showToast}
        name={lastAdded}
        onClose={() => setShowToast(false)}
      />

      <CartOffcanvas
        show={showCart}
        handleClose={() => setShowCart(false)}
      />
    </div>
  );
}

const ToastNotification = ({ show, name, onClose }) => (
  <ToastContainer
    position="bottom-end"
    className="p-3"
    style={{ position: 'fixed', zIndex: 2000 }}
  >
    <Toast
      onClose={onClose}
      show={show}
      delay={3000}
      autohide
      style={{
        borderLeft: '5px solid #FF85A2',
        borderRadius: '15px',
        backgroundColor: 'white'
      }}
    >
      <Toast.Header closeButton={true} className="border-0">
        <strong className="me-auto" style={{ color: '#FF85A2' }}>¡Añadido con éxito! 💖</strong>
      </Toast.Header>
      <Toast.Body className="pb-3">
        Hemos puesto tu <strong>{name}</strong> en el carrito.
      </Toast.Body>
    </Toast>
  </ToastContainer>
);

export default App;