import React, { useEffect, useState } from "react";
import "./Herramientas.css";

const slidesContenedor1 = [
  {
    etiqueta: "Diagrama entidad-relación",
    imagen:
      "https://res.cloudinary.com/dlvfscbsr/image/upload/f_auto,q_auto/v1797371600/Captura_de_pantalla_2026-12-15_154900_hnobv3.png",
    descripcion:
      "Herramienta Diagrama entidad-relación para definir el modelo de datos.",
    alt: "Herramienta Diagrama entidad-relación para definir el modelo de datos",
  },
  {
    etiqueta: "Platform OpenAI",
    imagen:
      "https://res.cloudinary.com/dlvfscbsr/image/upload/f_auto,q_auto/v1797372672/Captura_de_pantalla_2026-12-15_161032_copopk.png",
    descripcion:
      "Generador de imágenes de OpenAI Platform: permite crear y editar imágenes con IA, ajustando parámetros como calidad y tamaño.",
    alt: "Generador de imágenes de OpenAI Platform",
  },
];

const descripcionContenedor2 =
  "Herramienta visual de memoria que representa las diferentes etapas de un proyecto: funcionalidades, integraciones, preguntas y riesgos.";

const slidesContenedor2 = [
  {
    imagen:
      "https://res.cloudinary.com/dlvfscbsr/image/upload/f_auto,q_auto/v1797371593/Captura_de_pantalla_2026-12-15_154949_zu2ljf.png",
    alt: "Herramienta visual de memoria de proyecto - vista 1",
  },
  {
    imagen:
      "https://res.cloudinary.com/dlvfscbsr/image/upload/f_auto,q_auto/v1797371594/Captura_de_pantalla_2026-12-15_155010_tff48l.png",
    alt: "Herramienta visual de memoria de proyecto - vista 2",
  },
];

function Herramientas(props) {
  const [indice1, setIndice1] = useState(0);
  const [indice2, setIndice2] = useState(0);
  const [pausado1, setPausado1] = useState(false);
  const [pausado2, setPausado2] = useState(false);
  const [tarjetaActivaAuto, setTarjetaActivaAuto] = useState(0);
  const [imagenAmpliada, setImagenAmpliada] = useState(null);

  const mouseEncima = pausado1 || pausado2;

  useEffect(() => {
    if (mouseEncima || imagenAmpliada) return undefined;

    const intervalo = window.setInterval(() => {
      setTarjetaActivaAuto((prev) => (prev === 0 ? 1 : 0));
    }, 8000);

    return () => window.clearInterval(intervalo);
  }, [mouseEncima, imagenAmpliada]);

  useEffect(() => {
    if (pausado1 || imagenAmpliada) return undefined;

    const intervalo = window.setInterval(() => {
      setIndice1((prev) => (prev + 1) % slidesContenedor1.length);
    }, 5500);

    return () => window.clearInterval(intervalo);
  }, [pausado1, imagenAmpliada]);

  useEffect(() => {
    if (pausado2 || imagenAmpliada) return undefined;

    const intervalo = window.setInterval(() => {
      setIndice2((prev) => (prev + 1) % slidesContenedor2.length);
    }, 5500);

    return () => window.clearInterval(intervalo);
  }, [pausado2, imagenAmpliada]);

  useEffect(() => {
    if (!imagenAmpliada) return undefined;

    const manejarTecla = (evento) => {
      if (evento.key === "Escape") {
        setImagenAmpliada(null);
      }
    };

    window.addEventListener("keydown", manejarTecla);
    return () => window.removeEventListener("keydown", manejarTecla);
  }, [imagenAmpliada]);

  const cambiarSlide1 = (paso) => {
    setIndice1(
      (prev) =>
        (prev + paso + slidesContenedor1.length) % slidesContenedor1.length
    );
  };

  const cambiarSlide2 = (paso) => {
    setIndice2(
      (prev) =>
        (prev + paso + slidesContenedor2.length) % slidesContenedor2.length
    );
  };

  const slideActual1 = slidesContenedor1[indice1];

  return (
    <section className="seccion-herramientas" ref={props.enlace}>
      <div className="contenedor-herramientas">
        <div className="herramientas-encabezado">
          <h2 className="herramientas-titulo">
            Herramientas que utilizamos en los proyectos
          </h2>
          <div className="herramientas-linea"></div>
        </div>

        <div className="herramientas-flex">
          {/* Contenedor 1: 2 herramientas distintas (cambia imagen y descripción) */}
          <article
            className={`herramienta-card${
              !mouseEncima && tarjetaActivaAuto === 0 ? " activa-auto" : ""
            }`}
            onMouseEnter={() => setPausado1(true)}
            onMouseLeave={() => setPausado1(false)}
          >
            <div className="herramienta-info">
              <div className="herramienta-meta">
                <span key={indice1} className="herramienta-badge animar-texto">
                  {slideActual1.etiqueta}
                </span>
              </div>
              <p key={indice1} className="herramienta-descripcion animar-texto">
                {slideActual1.descripcion}
              </p>
            </div>

            <div className="herramienta-slider-viewport">
              <div
                className="herramienta-slider-track"
                style={{ transform: `translateX(-${indice1 * 100}%)` }}
              >
                {slidesContenedor1.map((slide, idx) => (
                  <div
                    className="herramienta-slide"
                    key={slide.imagen}
                    onClick={() =>
                      setImagenAmpliada({
                        src: slide.imagen,
                        alt: slide.alt,
                        descripcion: slide.descripcion,
                      })
                    }
                    title="Haz clic para ampliar"
                  >
                    <img
                      src={slide.imagen}
                      alt={slide.alt}
                      className="herramienta-slide-img"
                      loading={idx === 0 ? "eager" : "lazy"}
                    />
                  </div>
                ))}
              </div>

              <button
                type="button"
                className="herramienta-nav-btn prev"
                onClick={() => cambiarSlide1(-1)}
                aria-label="Herramienta anterior"
              >
                <i className="fas fa-chevron-left"></i>
              </button>
              <button
                type="button"
                className="herramienta-nav-btn next"
                onClick={() => cambiarSlide1(1)}
                aria-label="Siguiente herramienta"
              >
                <i className="fas fa-chevron-right"></i>
              </button>
            </div>

            <div className="herramienta-dots" aria-label="Indicadores slider 1">
              {slidesContenedor1.map((slide, idx) => (
                <button
                  type="button"
                  key={slide.imagen}
                  className={`herramienta-dot${indice1 === idx ? " active" : ""}`}
                  onClick={() => setIndice1(idx)}
                  aria-label={`Ver herramienta ${idx + 1}`}
                />
              ))}
            </div>
          </article>

          {/* Contenedor 2: 2 imágenes de la misma herramienta (texto fijo) */}
          <article
            className={`herramienta-card${
              !mouseEncima && tarjetaActivaAuto === 1 ? " activa-auto" : ""
            }`}
            onMouseEnter={() => setPausado2(true)}
            onMouseLeave={() => setPausado2(false)}
          >
            <div className="herramienta-info">
              <div className="herramienta-meta">
                <span className="herramienta-badge">
                  Visor de memoria y decisiones
                </span>
              </div>
              <p className="herramienta-descripcion">{descripcionContenedor2}</p>
            </div>

            <div className="herramienta-slider-viewport">
              <div
                className="herramienta-slider-track"
                style={{ transform: `translateX(-${indice2 * 100}%)` }}
              >
                {slidesContenedor2.map((slide, idx) => (
                  <div
                    className="herramienta-slide"
                    key={slide.imagen}
                    onClick={() =>
                      setImagenAmpliada({
                        src: slide.imagen,
                        alt: slide.alt,
                        descripcion: descripcionContenedor2,
                      })
                    }
                    title="Haz clic para ampliar"
                  >
                    <img
                      src={slide.imagen}
                      alt={slide.alt}
                      className="herramienta-slide-img"
                      loading={idx === 0 ? "eager" : "lazy"}
                    />
                  </div>
                ))}
              </div>

              <button
                type="button"
                className="herramienta-nav-btn prev"
                onClick={() => cambiarSlide2(-1)}
                aria-label="Imagen anterior"
              >
                <i className="fas fa-chevron-left"></i>
              </button>
              <button
                type="button"
                className="herramienta-nav-btn next"
                onClick={() => cambiarSlide2(1)}
                aria-label="Siguiente imagen"
              >
                <i className="fas fa-chevron-right"></i>
              </button>
            </div>

            <div className="herramienta-dots" aria-label="Indicadores slider 2">
              {slidesContenedor2.map((slide, idx) => (
                <button
                  type="button"
                  key={slide.imagen}
                  className={`herramienta-dot${indice2 === idx ? " active" : ""}`}
                  onClick={() => setIndice2(idx)}
                  aria-label={`Ver vista ${idx + 1}`}
                />
              ))}
            </div>
          </article>
        </div>
      </div>

      {imagenAmpliada && (
        <div
          className="herramienta-lightbox"
          onClick={() => setImagenAmpliada(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="herramienta-lightbox-contenido"
            onClick={(evento) => evento.stopPropagation()}
          >
            <button
              type="button"
              className="herramienta-lightbox-cerrar"
              onClick={() => setImagenAmpliada(null)}
              aria-label="Cerrar vista ampliada"
            >
              <i className="fas fa-times"></i>
            </button>
            <img
              src={imagenAmpliada.src}
              alt={imagenAmpliada.alt}
              className="herramienta-lightbox-img"
            />
            <p className="herramienta-lightbox-texto">
              {imagenAmpliada.descripcion}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

export default Herramientas;
