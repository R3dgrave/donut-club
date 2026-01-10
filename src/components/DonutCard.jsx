import { Button, Card, Badge } from 'react-bootstrap';
import { useCart } from '../context/CartContext';

const DonutCard = ({ donut, onAddSuccess }) => {
  const { addToCart } = useCart();

  return (
    <Card
      className="h-100 border-0 shadow-sm promo-card position-relative d-flex flex-column"
      style={{
        borderRadius: '30px',
        overflow: 'hidden',
        transition: 'all 0.3s ease'
      }}
    >
      {donut.etiqueta && (
        <Badge
          pill
          className="position-absolute"
          style={{
            top: '15px',
            left: '15px',
            zIndex: 10,
            backgroundColor: '#FF85A2',
            padding: '8px 15px',
            boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
            fontFamily: "'Fredoka One', cursive"
          }}
        >
          {donut.etiqueta}
        </Badge>
      )}

      <div
        className="img-container"
        style={{
          width: '100%',
          aspectRatio: '1 / 1',
          overflow: 'hidden',
          backgroundColor: '#f8f9fa'
        }}
      >
        <Card.Img
          loading="lazy"
          variant="top"
          src={donut.imagen}
          width="380"
          height="380"
          style={{
            height: '100%',
            width: '100%',
            objectFit: 'cover',
            contentVisibility: 'auto'
          }}
          className="card-img-custom"
          alt={`Dona artesanal sabor ${donut.nombre}`}
        />
      </div>

      <Card.Body className="text-center d-flex flex-column p-4 bg-white">
        <Card.Title style={{ color: '#6F4E37', fontWeight: '700', fontSize: '1.2rem', fontFamily: "'Fredoka One', cursive" }}>
          {donut.nombre}
        </Card.Title>

        <Card.Text className="text-muted flex-grow-1" style={{ fontSize: '0.85rem', lineHeight: '1.4' }}>
          {donut.desc}
        </Card.Text>

        <div className="mt-auto pt-2">
          <p className="fw-bold fs-4 mb-3" style={{ color: '#A3294A' }}>
            ${donut.precio.toLocaleString('es-CL')}
          </p>
          <Button
            onClick={() => { addToCart(donut); onAddSuccess(); }}
            className="w-100 py-2 fw-bold hover-grow border-0 shadow-sm"
            style={{
              backgroundColor: "#6F4E37",
              color: 'white',
              borderRadius: '15px'
            }}
          >
            Añadir 🍩
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default DonutCard;