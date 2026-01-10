import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';
import contactImg from '/img/contact.webp';

const Contact = () => {
  const accessiblePink = '#BC2F56'; 

  return (
    <Container as="section" className="my-5 py-5" id="contacto" aria-labelledby="contact-title">
      <Card className="border-0 shadow-lg overflow-hidden" style={{ borderRadius: '40px' }}>
        <Row className="g-0">
          <Col lg={5} className="bg-dark d-none d-lg-flex align-items-center justify-content-center p-5 text-white text-center"
            style={{
              backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(${contactImg})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}>
            <div>
              {/* Usamos h2 para la columna informativa */}
              <h2 className="display-6 fw-bold mb-4" style={{ fontFamily: "'Fredoka One', cursive" }}>
                ¿Tienes un evento especial?
              </h2>
              <p className="lead">Hacemos pedidos personalizados para empresas, bodas y fiestas.</p>
              <address className="mt-4" style={{ fontStyle: 'normal' }}>
                <p className="mb-1">📍 Av. Providencia 1234, Chile</p>
                <p className="mb-1">📞 <a href="tel:+56912345678" className="text-white text-decoration-none">+56 9 1234 5678</a></p>
                <p>✉️ <a href="mailto:hola@donutshop.cl" className="text-white text-decoration-none">hola@donutshop.cl</a></p>
              </address>
            </div>
          </Col>

          <Col lg={7} className="p-4 p-md-5 bg-white">
            <h2 id="contact-title" className="mb-4" style={{ color: '#6F4E37', fontFamily: "'Fredoka One', cursive" }}>
              Contáctanos
            </h2>
            <Form>
              <Row>
                <Col md={6} className="mb-3">
                  <Form.Group controlId="contact-name">
                    <Form.Label className="fw-bold">Nombre</Form.Label>
                    <Form.Control type="text" placeholder="Tu nombre" className="rounded-pill border-2 p-3" required />
                  </Form.Group>
                </Col>
                <Col md={6} className="mb-3">
                  <Form.Group controlId="contact-email">
                    <Form.Label className="fw-bold">Correo</Form.Label>
                    <Form.Control type="email" placeholder="email@ejemplo.com" className="rounded-pill border-2 p-3" required />
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-3" controlId="contact-subject">
                <Form.Label className="fw-bold">Asunto</Form.Label>
                <Form.Select className="rounded-pill border-2 p-3">
                  <option>Consulta General</option>
                  <option>Pedido para Evento</option>
                  <option>Alianzas Corporativas</option>
                  <option>Problema con mi pedido</option>
                </Form.Select>
              </Form.Group>

              <Form.Group className="mb-4" controlId="contact-message">
                <Form.Label className="fw-bold">Mensaje</Form.Label>
                <Form.Control as="textarea" rows={4} placeholder="¿En qué podemos ayudarte?" style={{ borderRadius: '20px', border: '2px solid #dee2e6' }} required />
              </Form.Group>

              <Button
                type="submit"
                className="w-100 py-3 fw-bold hover-grow-btn border-0 shadow"
                style={{ backgroundColor: accessiblePink, color: 'white', borderRadius: '15px' }}
              >
                ENVIAR MENSAJE ✨
              </Button>
            </Form>
          </Col>
        </Row>
      </Card>
    </Container>
  );
};

export default Contact;