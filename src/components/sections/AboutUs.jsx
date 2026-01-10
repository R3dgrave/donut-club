import { Container, Row, Col, Image } from 'react-bootstrap';
import about from '/img/about.webp';

const AboutUs = () => {
  const accessiblePink = '#BC2F56';

  return (
    <Container as="section" className="my-5 py-5" id="nosotros" aria-labelledby="about-title">
      <Row className="align-items-center">
        <Col lg={6} className="mb-4 mb-lg-0">
          <div className="position-relative">
            <Image
              loading="lazy"
              src={about}
              width={600}
              height={450}
              alt="Nuestro equipo preparando donas artesanales con glaseado"
              fluid
              className="shadow-lg"
              style={{ borderRadius: '50px 5px 50px 5px', border: '8px solid white' }}
            />
            <div className="position-absolute d-none d-md-block"
              style={{ bottom: '-20px', right: '-20px', backgroundColor: accessiblePink, color: 'white', padding: '20px', borderRadius: '20px', boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }}>
              <p className="mb-0 fw-bold h5">Desde 2020</p>
              <small>Endulzando tus días</small>
            </div>
          </div>
        </Col>

        <Col lg={6} className="ps-lg-5">
          <h2 id="about-title" className="h6 text-uppercase fw-bold" style={{ color: accessiblePink, letterSpacing: '2px' }}>
            Nuestra Historia
          </h2>

          <h3 className="display-5 mb-4" style={{ color: '#6F4E37', fontFamily: "'Fredoka One', cursive" }}>
            Pasión por la masa, amor por el glaseado
          </h3>

          <p className="lead text-muted">
            En <strong>Donut Shop</strong>, no solo hacemos donas; creamos momentos de felicidad. Cada una de nuestras piezas es moldeada a mano y frita a la perfección diariamente.
          </p>

          <p className="text-muted">
            Usamos ingredientes de origen local y chocolates importados para asegurar que cada mordisco sea una experiencia única. Lo que comenzó en una pequeña cocina en Providencia, hoy es el secreto mejor guardado de los amantes del dulce.
          </p>

          <Row className="mt-4" role="list">
            <Col xs={6} role="listitem">
              <h4 className="h2 mb-0" style={{ color: '#6F4E37', fontWeight: 'bold' }}>100%</h4>
              <p className="small text-muted text-uppercase fw-bold">Artesanal</p>
            </Col>
            <Col xs={6} role="listitem">
              <h4 className="h2 mb-0" style={{ color: '#6F4E37', fontWeight: 'bold' }}>24h</h4>
              <p className="small text-muted text-uppercase fw-bold">Frescura Garantizada</p>
            </Col>
          </Row>
        </Col>
      </Row>
    </Container>
  );
};

export default AboutUs;