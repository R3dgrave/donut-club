import React, { useState } from 'react';
import { Offcanvas, Button, ListGroup, Image, Form, Spinner, Alert, Stack, InputGroup } from 'react-bootstrap';
import { useCart } from '../context/CartContext';

const CartOffcanvas = ({ show, handleClose }) => {
  const { cart, updateQuantity, removeFromCart, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [finished, setFinished] = useState(false);

  const comunas = ["Santiago Centro", "Las Condes", "Providencia", "Ñuñoa", "Vitacura", "La Florida", "Maipú", "Pudahuel"];
  const total = cart.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);

  const handleOrder = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setFinished(true);
      clearCart();
    }, 2000);
  };

  const closeAndReset = () => {
    handleClose();
    setTimeout(() => {
      setStep(1);
      setFinished(false);
    }, 300);
  };

  return (
    <Offcanvas show={show} onHide={closeAndReset} placement="end" style={{ backgroundColor: '#FFF5E1' }}>
      <Offcanvas.Header closeButton>
        <div className="d-flex justify-content-between align-items-center w-100 me-2">
          <Offcanvas.Title className="fw-bold" style={{ color: '#6F4E37' }}>
            {finished ? "¡Listo!" : step === 1 ? "Tu Pedido 🛒" : "Datos de Envío 🚚"}
          </Offcanvas.Title>

          {step === 1 && cart.length > 0 && !finished && (
            <Button
              variant="link"
              className="text-muted text-decoration-none small p-0"
              onClick={() => {
                if (window.confirm("¿Seguro que quieres vaciar todo el carrito?")) {
                  clearCart();
                }
              }}
            >
              Vaciar carrito
            </Button>
          )}
        </div>
      </Offcanvas.Header>

      <Offcanvas.Body className="d-flex flex-column">
        {finished ? (
          <div className="text-center mt-5">
            <span style={{ fontSize: '5rem' }}>🍩</span>
            <h4 className="fw-bold mt-3">¡Pedido en horno!</h4>
            <p className="text-muted">Tu carrito se ha vaciado y estamos procesando tu entrega en Santiago.</p>
            <Button className="mt-3 border-0" style={{ backgroundColor: '#FF85A2' }} onClick={closeAndReset}>
              Volver a la tienda
            </Button>
          </div>
        ) : step === 1 ? (
          <>
            <ListGroup variant="flush" className="flex-grow-1 overflow-auto">
              {cart.length === 0 ? (
                <div className="text-center mt-5">
                  <p className="text-muted">No tienes donas seleccionadas.</p>
                </div>
              ) : (
                cart.map((item) => (
                  <ListGroup.Item key={item.id} className="bg-transparent border-bottom px-0 py-3">
                    <div className="d-flex align-items-center">
                      <Image src={item.imagen} width={50} height={50} rounded className="me-3" />
                      <div className="flex-grow-1">
                        <h6 className="mb-0 fw-bold">{item.nombre}</h6>
                        <small className="text-muted">${(item.precio * item.cantidad).toLocaleString("es-CL")}</small>
                        <Stack direction="horizontal" gap={2} className="mt-1">
                          <Button variant="outline-secondary" size="sm" className="py-0 px-2" onClick={() => updateQuantity(item.id, -1)}>-</Button>
                          <span className="fw-bold">{item.cantidad}</span>
                          <Button variant="outline-secondary" size="sm" className="py-0 px-2" onClick={() => updateQuantity(item.id, 1)}>+</Button>
                        </Stack>
                      </div>
                      <Button variant="link" className="text-danger p-0 ms-2" onClick={() => removeFromCart(item.id)}>🗑️</Button>
                    </div>
                  </ListGroup.Item>
                ))
              )}
            </ListGroup>

            {cart.length > 0 && (
              <div className="mt-auto pt-3 border-top">
                <div className="d-flex justify-content-between mb-3 fw-bold fs-5">
                  <span>Total:</span>
                  <span style={{ color: '#FF85A2' }}>${total.toLocaleString("es-CL")}</span>
                </div>
                <Button
                  className="w-100 py-3 border-0 shadow-sm"
                  style={{ backgroundColor: '#FF85A2', fontWeight: 'bold' }}
                  onClick={() => setStep(2)}
                >
                  Continuar al Envío
                </Button>
              </div>
            )}
          </>
        ) : (
          /* FORMULARIO DE ENVÍO */
          <Form onSubmit={handleOrder}>
            <Form.Group className="mb-3">
              <Form.Label className="small fw-bold">Nombre Completo</Form.Label>
              <Form.Control type="text" placeholder="Ej: Juan Pérez" required />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="small fw-bold">Teléfono de Contacto</Form.Label>
              <InputGroup>
                <InputGroup.Text>+56</InputGroup.Text>
                <Form.Control type="tel" placeholder="9 1234 5678" pattern="[0-9]{9}" required />
              </InputGroup>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="small fw-bold">Comuna (Santiago)</Form.Label>
              <Form.Select required>
                <option value="">Selecciona...</option>
                {comunas.map((c, i) => <option key={i} value={c}>{c}</option>)}
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="small fw-bold">Dirección Exacta</Form.Label>
              <Form.Control type="text" placeholder="Calle, número, depto" required />
            </Form.Group>

            <Alert variant="info" className="small border-0 shadow-sm">
              🏁 <strong>Pago Contra Entrega:</strong> Pagas al recibir.
            </Alert>

            <div className="mt-4">
              <Button type="submit" className="w-100 py-3 border-0 shadow-sm mb-2" style={{ backgroundColor: '#FF85A2', fontWeight: 'bold' }} disabled={loading}>
                {loading ? <Spinner animation="border" size="sm" /> : "Finalizar Pedido"}
              </Button>
              <Button variant="link" onClick={() => setStep(1)} className="w-100 text-muted text-decoration-none small">
                ← Volver al carrito
              </Button>
            </div>
          </Form>
        )}
      </Offcanvas.Body>
    </Offcanvas>
  );
};

export default CartOffcanvas;