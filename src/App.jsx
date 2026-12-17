import "./App.css";
import { useEffect, useRef, useState } from "react";

import Inicio from "./components/Inicio";
import Soluciones from "./components/Soluciones";
import Herramientas from "./components/Herramientas";
import Proyectos from "./components/Proyectos";
import Contactar from "./components/Contactar";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";

function App() {
  const enlacesoluciones = useRef(null);
  const enlaceherramientas = useRef(null);
  const enlacediseños = useRef(null);
  const enlacecontactar = useRef(null);
  const enlaceskills = useRef(null);
  const [navmovil, setNavmovil] = useState(false);
  const [seccionActiva, setSeccionActiva] = useState("inicio");

  useEffect(() => {
    const secciones = [
      { nombre: "soluciones", ref: enlacesoluciones },
      { nombre: "herramientas", ref: enlaceherramientas },
      { nombre: "diseños", ref: enlacediseños },
      { nombre: "skills", ref: enlaceskills },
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
            className={`tab5${seccionActiva === "skills" ? " active" : ""}`}
            onClick={onScroll(enlaceskills)}
          >
            Skills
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
            className={`nav-movil-item${seccionActiva === "skills" ? " active" : ""}`}
            onClick={onScroll(enlaceskills)}
          >
            <span>Skills</span>
            <i className="fas fa-brain"></i>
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
        <div className="nombre">Ernesto Ulloa</div>
        <div className="redes">
          <a
            className="descargar-cv"
            href="./Web_Developer_EdgarGutierrez.pdf"
            download
          >
            Descargar CV
          </a>
          <a
            href="https://github.com/Ernestoboy"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fab fa-github">
              <p>github</p>
            </i>
          </a>
          <a
            href="https://www.linkedin.com/in/ernesto-ulloa-0b61631ba/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fab fa-linkedin"></i>
          </a>
        </div>
      </div>

      <div className="fondo-circular"></div>

      <Inicio />
      <Soluciones enlace={enlacesoluciones} />
      <Herramientas enlace={enlaceherramientas} />
      <Proyectos enlace={enlacediseños} enlaceskills={enlaceskills} />
      <Contactar enlace={enlacecontactar} />
      <Footer />

      {/* ===== WHATSAPP FLOTANTE ===== */}
      <WhatsAppFloat />
    </div>
  );
}

export default App;
