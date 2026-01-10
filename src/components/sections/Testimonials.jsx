import { Container, Row, Col } from 'react-bootstrap';

const Testimonials = () => (
  <Container className="my-5 text-center">
    <h2 className="mb-5" style={{ color: '#6F4E37', fontFamily: "'Fredoka One', cursive", fontSize: '2.5rem' }}>
      Lo que dicen nuestros Donut-Lovers 💖
    </h2>
    <Row className="justify-content-center">
      {[
        { nombre: 'Carla R.', texto: 'Las mejores donas de Providencia. ¡La de Nutella es de otro planeta!' },
        { nombre: 'Juan P.', texto: 'Llegaron súper rápido y calientitas. ¡Repetiré seguro! El servicio es impecable.' },
        { nombre: 'Marta S.', texto: 'El pack de 12 salvó mi cumpleaños. ¡A todos les encantó! No quedó ni una sola.' }
      ].map((t, idx) => (
        <Col md={4} key={idx} className="mb-4 d-flex align-items-stretch">
          <div
            className="p-4 bg-white shadow-sm w-100 d-flex flex-column justify-content-center position-relative overflow-hidden"
            style={{
              borderRadius: '25px',
              borderBottom: '6px solid #FF85A2',
              minHeight: '200px'
            }}
          >
            <div className="flex-grow-1 d-flex align-items-center justify-content-center">
              <p className="fst-italic mb-3" style={{ fontSize: '1.1rem', color: '#555' }}>
                "{t.texto}"
              </p>
            </div>
            <div>
              <h3 className="fw-bold mb-1" style={{ color: '#6F4E37' }}>- {t.nombre}</h3>
              <div style={{ color: '#FFD700', fontSize: '1.2rem' }}>★★★★★</div>
            </div>
          </div>
        </Col>
      ))}
    </Row>
  </Container>
);

export default Testimonials;