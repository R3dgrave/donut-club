import { Container, Button } from "react-bootstrap";
import heroImg from "/img/hero.webp";

const HeroBanner = () => {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  return (
    <div
      id="home"
      className="hero-container"
    >
      <img
        src={heroImg}
        fetchpriority="high"
        alt=""
        style={{ display: "none" }}
      />

      <Container className="text-center" style={{ zIndex: 2 }}>
        <h1
          style={{
            fontFamily: "'Fredoka One', cursive",
            fontSize: isMobile ? "3rem" : "4rem",
            textShadow: "2px 2px 4px rgba(0,0,0,0.5)",
          }}
        >
          ¡Amor a primera mordida! 🍩
        </h1>
        <p className="lead fw-bold">
          Pide antes de las 12:00 y recibe hoy mismo.
        </p>
        <Button
          size="lg"
          style={{
            backgroundColor: "#6F4E37",
            border: "none",
            fontWeight: "bold",
          }}
          href="#menu"
        >
          Ver Menú Dulce
        </Button>
      </Container>
    </div>
  );
};

export default HeroBanner;