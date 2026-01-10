import { Container, Accordion } from 'react-bootstrap';

const Faq = () => {
  const faqs = [
    {
      pregunta: "🛵 ¿A qué comunas realizan despachos?",
      respuesta: "Realizamos despachos a todo el Gran Santiago. El costo varía según la comuna y se calcula automáticamente al finalizar tu compra."
    },
    {
      pregunta: "🕒 ¿Con cuánta anticipación debo pedir?",
      respuesta: "Para asegurar la frescura, recomendamos pedir con al menos 24 horas de anticipación. Sin embargo, tenemos un stock diario limitado para entrega inmediata (Express)."
    },
    {
      pregunta: "🍩 ¿Cómo conservo mis donas?",
      respuesta: "Nuestras donas son artesanales y sin conservantes. Recomendamos consumirlas el mismo día. Si sobran, guárdalas en un lugar fresco y seco (no en el refrigerador, ya que endurece la masa)."
    },
    {
      pregunta: "🎁 ¿Hacen pedidos para eventos o empresas?",
      respuesta: "¡Sí! Tenemos precios especiales por volumen y podemos personalizar los colores del glaseado para que coincidan con tu marca o temática."
    }
  ];

  return (
    <Container className="my-5 py-5" id="faq">
      <div className="text-center mb-5">
        <h2 style={{ color: '#6F4E37', fontFamily: "'Fredoka One', cursive", fontSize: '2.5rem' }}>
          Dudas Dulces 🤔
        </h2>
        <p className="text-muted">Todo lo que necesitas saber sobre tus donas favoritas</p>
      </div>

      <Accordion className="custom-faq-accordion mx-auto" style={{ maxWidth: '800px' }}>
        {faqs.map((faq, idx) => (
          <Accordion.Item eventKey={idx.toString()} key={idx} className="mb-3 border-0 shadow-sm">
            <Accordion.Header className=" overflow-hidden">
              <span className="fw-bold" style={{ color: '#6F4E37' }}>{faq.pregunta}</span>
            </Accordion.Header>
            <Accordion.Body style={{ backgroundColor: '#fff', borderRadius: '0 0 20px 20px', color: '#555' }}>
              {faq.respuesta}
            </Accordion.Body>
          </Accordion.Item>
        ))}
      </Accordion>
    </Container>
  );
};

export default Faq;