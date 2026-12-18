import "./App.css";
import { useEffect, useRef, useState } from "react";

import Inicio from "./components/Inicio";
import Soluciones from "./components/Soluciones";
import Herramientas from "./components/Herramientas";
import Proyectos from "./components/Proyectos";
import Planes from "./components/Planes";
import Contactar from "./components/Contactar";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";

function App() {
  const enlacesoluciones = useRef(null);
  const enlaceherramientas = useRef(null);
  const enlacediseños = useRef(null);
  const enlacecontactar = useRef(null);
  const enlaceplanes = useRef(null);
  const [navmovil, setNavmovil] = useState(false);
  const [seccionActiva, setSeccionActiva] = useState("inicio");

  useEffect(() => {
    const secciones = [
      { nombre: "soluciones", ref: enlacesoluciones },
      { nombre: "herramientas", ref: enlaceherramientas },
      { nombre: "diseños", ref: enlacediseños },
      { nombre: "planes", ref: enlaceplanes },
      { nombre: "contactar", ref: enlacecontactar },
    ];

    const actualizarSeccionActiva = () => {
      const lineaDeActivacion = window.innerHeight * 0.45;
      let seccionActual = "inicio";

      secciones.forEach(({ nombre, ref }) => {
        if (ref.current?.getBoundingClientRect().top <= lineaDeActivacion) {
          seccionActual = nombre;
        }
      });

      setSeccionActiva(seccionActual);
    };

    actualizarSeccionActiva();
    window.addEventListener("scroll", actualizarSeccionActiva, { passive: true });
    window.addEventListener("resize", actualizarSeccionActiva);

    return () => {
      window.removeEventListener("scroll", actualizarSeccionActiva);
      window.removeEventListener("resize", actualizarSeccionActiva);
    };
  }, []);

  const onScroll = (ref) => () => {
    if (!ref) {
      window.scroll({
        top: 0,
        behavior: "smooth",
      });
    } else {
      ref.current?.scrollIntoView({ behavior: "smooth" });
    }
    setNavmovil(false);
  };

  const toggleNavMovil = () => {
    setNavmovil((prev) => !prev);
  };

  return (
    <div className="App">
      {/* ===== FONDO ESPACIAL ===== */}
      <div className="stars-layer-1"></div>
      <div className="stars-layer-2"></div>
      <div className="stars-layer-3"></div>
      <div className="nebula-glow"></div>
      <div className="planet-saturn">
        <div className="saturn-ring"></div>
      </div>
      <div className="distant-planet"></div>

      <div className="Contenedor-navegacion">
        <nav>
          <p
            className={`tab1${seccionActiva === "inicio" ? " active" : ""}`}
            onClick={onScroll()}
          >
            Inicio
          </p>
          <p
            className={`tab2${seccionActiva === "soluciones" ? " active" : ""}`}
            onClick={onScroll(enlacesoluciones)}
          >
            Soluciones
          </p>
          <p
            className={`tab3${seccionActiva === "herramientas" ? " active" : ""}`}
            onClick={onScroll(enlaceherramientas)}
          >
            Herramientas
          </p>
          <p
            className={`tab4${seccionActiva === "diseños" ? " active" : ""}`}
            onClick={onScroll(enlacediseños)}
          >
            Diseños
          </p>
          <p
            className={`tab5${seccionActiva === "planes" ? " active" : ""}`}
            onClick={onScroll(enlaceplanes)}
          >
            Planes
          </p>
          <p
            className={`tab6${seccionActiva === "contactar" ? " active" : ""}`}
            onClick={onScroll(enlacecontactar)}
          >
            Contacto
          </p>
        </nav>
      </div>

      <div className="Contenedor-navegacion-movil">
        <div
          className={`nav-movil-backdrop${navmovil ? " open" : ""}`}
          onClick={() => setNavmovil(false)}
          aria-hidden="true"
        />

        <button
          type="button"
          className={`nav-movil-fab${navmovil ? " open" : ""}`}
          onClick={toggleNavMovil}
          aria-label={navmovil ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={navmovil}
        >
          <i className={navmovil ? "fas fa-times" : "fas fa-compass"}></i>
        </button>

        <nav className={`nav-movil-lista${navmovil ? " open" : ""}`}>
          <button
            type="button"
            className={`nav-movil-item${seccionActiva === "inicio" ? " active" : ""}`}
            onClick={onScroll()}
          >
            <span>Inicio</span>
            <i className="fas fa-user"></i>
          </button>
          <button
            type="button"
            className={`nav-movil-item${seccionActiva === "soluciones" ? " active" : ""}`}
            onClick={onScroll(enlacesoluciones)}
          >
            <span>Soluciones</span>
            <i className="fas fa-th-large"></i>
          </button>
          <button
            type="button"
            className={`nav-movil-item${seccionActiva === "herramientas" ? " active" : ""}`}
            onClick={onScroll(enlaceherramientas)}
          >
            <span>Herramientas</span>
            <i className="fas fa-tools"></i>
          </button>
          <button
            type="button"
            className={`nav-movil-item${seccionActiva === "diseños" ? " active" : ""}`}
            onClick={onScroll(enlacediseños)}
          >
            <span>Diseños</span>
            <i className="fas fa-object-group"></i>
          </button>
          <button
            type="button"
            className={`nav-movil-item${seccionActiva === "planes" ? " active" : ""}`}
            onClick={onScroll(enlaceplanes)}
          >
            <span>Planes</span>
            <i className="fas fa-layer-group"></i>
          </button>
          <button
            type="button"
            className={`nav-movil-item${seccionActiva === "contactar" ? " active" : ""}`}
            onClick={onScroll(enlacecontactar)}
          >
            <span>Contacto</span>
            <i className="fas fa-satellite"></i>
          </button>
        </nav>
      </div>

      <div className="contenedor-redes">
        <div className="nombre">Espacio para Emprender</div>
        <div className="redes">
          <button
            type="button"
            className="descargar-cv"
            onClick={onScroll(enlaceplanes)}
          >
            Planes
          </button>
          <a
            href="mailto:edgarulloa487@gmail.com"
            className="btn-gmail-top"
            aria-label="Enviar correo a Espacio para Emprender"
          >
            <svg
              className="gmail-svg-icon"
              viewBox="0 0 48 48"
              aria-hidden="true"
            >
              <path fill="#4caf50" d="M45,16.2l-5,2.75l-5,4.75L35,40h7c1.657,0,3-1.343,3-3V16.2z" />
              <path fill="#1e88e5" d="M3,16.2l3.614,1.71L13,23.7V40H6c-1.657,0-3-1.343-3-3V16.2z" />
              <polygon fill="#e53935" points="35,11.2 24,19.45 13,11.2 12,17 13,23.7 24,31.95 35,23.7 36,17" />
              <path fill="#c62828" d="M3,12.298V16.2l10,7.5V11.2L9.876,8.859C9.132,8.301,8.228,8,7.298,8h0C4.924,8,3,9.924,3,12.298z" />
              <path fill="#fbc02d" d="M45,12.298V16.2l-10,7.5V11.2l3.124-2.341C38.868,8.301,39.772,8,40.702,8h0 C43.076,8,45,9.924,45,12.298z" />
            </svg>
            <span>Gmail</span>
          </a>
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram de Espacio para Emprender"
          >
            <i className="fab fa-instagram"></i>
          </a>
        </div>
      </div>

      <div className="fondo-circular"></div>

      <Inicio />
      <Soluciones enlace={enlacesoluciones} />
      <Herramientas enlace={enlaceherramientas} />
      <Proyectos enlace={enlacediseños} />
      <Planes enlace={enlaceplanes} />
      <Contactar enlace={enlacecontactar} />
      <Footer />

      {/* ===== WHATSAPP FLOTANTE ===== */}
      <WhatsAppFloat />
    </div>
  );
}

export default App;
