import React, { useEffect, useState } from "react";
import "./Proyectos.css";

import css from "../gallery/skill-icons--css.svg";
import javascript from "../gallery/skill-icons--javascript.svg";
import react from "../gallery/skill-icons--react-light.svg";
import redux from "../gallery/skill-icons--redux.svg";
import firebase from "../gallery/devicon--firebase.svg";
import node from "../gallery/skill-icons--nodejs-dark.svg";
import express from "../gallery/skill-icons--expressjs-light.svg";
import mongodb from "../gallery/skill-icons--mongodb.svg";
import seccionTalleres from "../gallery/seccionTalleres.png";

const imagenesDiseñosDinamicos = [
  "https://res.cloudinary.com/dlvfscbsr/image/upload/f_auto,q_auto/v1795037985/image_15_gt6osa.png",
  "https://res.cloudinary.com/dlvfscbsr/image/upload/f_auto,q_auto/v1795040462/image_18_stpjka.png",
  "https://res.cloudinary.com/dlvfscbsr/image/upload/f_auto,q_auto/v1795040467/image_20_pbrj8o.png",
];

const imagenesSliderDinamico = [
  ...imagenesDiseñosDinamicos,
  imagenesDiseñosDinamicos[0],
];

const imagenesMitiko = [
  "https://res.cloudinary.com/dlvfscbsr/image/upload/f_auto,q_auto/v1795038478/image_17_afhuqf.png",
  "https://res.cloudinary.com/dlvfscbsr/image/upload/f_auto,q_auto/v1795041473/image_21_tgqv4e.png",
  "https://res.cloudinary.com/dlvfscbsr/image/upload/f_auto,q_auto/v1795041599/image_23_hhpcuy.png",
];

const imagenesSliderMitiko = [...imagenesMitiko, imagenesMitiko[0]];

const imagenesTalleres = [
  seccionTalleres,
  "https://res.cloudinary.com/dlvfscbsr/image/upload/f_auto,q_auto/v1795042453/image_25_forufb.png",
  "https://res.cloudinary.com/dlvfscbsr/image/upload/f_auto,q_auto/v1795042459/image_24_faw0qa.png",
];

const imagenesSliderTalleres = [...imagenesTalleres, imagenesTalleres[0]];

const imagenesOpticaVertical = [
  "https://res.cloudinary.com/dlvfscbsr/image/upload/f_auto,q_auto/v1797377455/optica-gafas_dnfvrh.png",
  "https://res.cloudinary.com/dlvfscbsr/image/upload/f_auto,q_auto/v1797377896/lentes-gafas-sol_v7sajs.png",
  "https://res.cloudinary.com/dlvfscbsr/image/upload/f_auto,q_auto/v1797377461/optica-preguntas_tbpimc.png",
];

const imagenesSliderOptica = [
  ...imagenesOpticaVertical,
  imagenesOpticaVertical[0],
];

/* Espacios de galería extra */
const espaciosExtra = [
  {
    id: "slot-1",
    etiqueta: "Espacio 01 · Vertical (móvil)",
    detalle: "Slider Óptica",
    clase: "slot-vertical",
    slider: true,
    imagen: "",
  },
  {
    id: "slot-2",
    etiqueta: "Espacio 02 · Horizontal",
    detalle: "Captura desktop",
    clase: "slot-horizontal",
    enlace: "https://opticaheroica.com/",
    textoEnlace: "Visitar web",
    tituloEnlace: "Visitar Óptica Heroica",
    imagen:
      "https://res.cloudinary.com/dlvfscbsr/image/upload/f_auto,q_auto/v1797377164/Captura_de_pantalla_2026-12-15_172525_nw78uu.png",
  },
  {
    id: "slot-3",
    etiqueta: "Espacio 03 · Horizontal",
    detalle: "Captura desktop",
    clase: "slot-horizontal",
    imagen:
      "https://res.cloudinary.com/dlvfscbsr/image/upload/f_auto,q_auto/v1797377168/Captura_de_pantalla_2026-12-15_151212_xpiu3t.png",
  },
  {
    id: "slot-4",
    etiqueta: "Espacio 04 · Panorámico",
    detalle: "Banner destacado",
    clase: "slot-panoramico",
    imagen:
      "https://res.cloudinary.com/dlvfscbsr/image/upload/f_auto,q_auto/v1797379094/banner-5_lpodaa.jpg",
  },
];

const iconosTecnologias = [
  { src: css, nombre: "CSS3" },
  { src: javascript, nombre: "JavaScript" },
  { src: react, nombre: "React" },
  { tipo: "nextjs", nombre: "Next.js" },
  { src: redux, nombre: "Redux" },
  { src: node, nombre: "Node.js" },
  { src: express, nombre: "Express" },
  { src: mongodb, nombre: "MongoDB" },
  { src: firebase, nombre: "Firebase" },
  { tipo: "supabase", nombre: "Supabase" },
];

function Proyectos(props) {
  const [imagenActiva, setImagenActiva] = useState(0);
  const [transicionActiva, setTransicionActiva] = useState(true);
  const [imagenMitikoActiva, setImagenMitikoActiva] = useState(0);
  const [transicionMitikoActiva, setTransicionMitikoActiva] = useState(true);
  const [imagenTalleresActiva, setImagenTalleresActiva] = useState(0);
  const [transicionTalleresActiva, setTransicionTalleresActiva] =
    useState(true);
  const [imagenOpticaActiva, setImagenOpticaActiva] = useState(0);
  const [transicionOpticaActiva, setTransicionOpticaActiva] = useState(true);

  useEffect(() => {
    const intervalo = window.setInterval(() => {
      setImagenActiva((imagenAnterior) => imagenAnterior + 1);
      setImagenMitikoActiva((imagenAnterior) => imagenAnterior + 1);
      setImagenTalleresActiva((imagenAnterior) => imagenAnterior + 1);
      setImagenOpticaActiva((imagenAnterior) => imagenAnterior + 1);
    }, 4500);

    return () => window.clearInterval(intervalo);
  }, []);

  const reiniciarSlider = () => {
    if (imagenActiva !== imagenesDiseñosDinamicos.length) return;

    setTransicionActiva(false);
    setImagenActiva(0);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => setTransicionActiva(true));
    });
  };

  const reiniciarSliderMitiko = () => {
    if (imagenMitikoActiva !== imagenesMitiko.length) return;

    setTransicionMitikoActiva(false);
    setImagenMitikoActiva(0);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => setTransicionMitikoActiva(true));
    });
  };

  const reiniciarSliderTalleres = () => {
    if (imagenTalleresActiva !== imagenesTalleres.length) return;

    setTransicionTalleresActiva(false);
    setImagenTalleresActiva(0);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => setTransicionTalleresActiva(true));
    });
  };

  const reiniciarSliderOptica = () => {
    if (imagenOpticaActiva !== imagenesOpticaVertical.length) return;

    setTransicionOpticaActiva(false);
    setImagenOpticaActiva(0);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => setTransicionOpticaActiva(true));
    });
  };

  return (
    <section className="seccion-diseño" ref={props.enlace}>
      <div className="diseño-wrapper">
        <div className="diseño-encabezado">
          <span className="diseño-kicker">Portafolio destacado</span>
          <h2 className="diseño-titulo-principal">
            Proyectos y experiencias web reales
          </h2>
          <div className="diseño-linea"></div>
        </div>

        <div className="contenido">
          {/* COLUMNA IZQUIERDA: TARJETAS COMPACTAS DE PROYECTOS */}
          <div className="contenedor-izquierdo-img">
            {/* Proyecto 1: Espacio para Emprender (Responsive compacto) */}
            <article className="proyecto-card">
              <div className="proyecto-card-header">
                <div className="proyecto-dots" aria-hidden="true">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <p className="proyecto-nombre">Diseño responsive</p>
                <span className="proyecto-tag">Mobile + Desktop</span>
              </div>

              <div className="proyecto-responsive-grid">
                <div
                  className="img-1"
                  aria-label="Vista móvil de Espacio para Emprender"
                ></div>

                <div className="conte-imgs">
                  <div className="img2-con-etiquetas">
                    <a
                      className="proyecto-link-bloque"
                      href="https://www.espacioparaempreder.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Visitar Espacio para Emprender"
                    >
                      <div className="img-2">
                        <span className="overlay-visitar">
                          Visitar web{" "}
                          <i className="fas fa-external-link-alt"></i>
                        </span>
                      </div>
                    </a>

                    <div
                      className="img2-referencias"
                      aria-label="Secciones incluidas"
                    >
                      <div className="img2-ref-item">
                        <svg
                          className="img2-flecha"
                          viewBox="0 0 42 14"
                          fill="none"
                          aria-hidden="true"
                        >
                          <line
                            x1="0"
                            y1="7"
                            x2="36"
                            y2="7"
                            stroke="currentColor"
                            strokeWidth="1.4"
                          />
                          <polyline
                            points="31,2.5 37,7 31,11.5"
                            stroke="currentColor"
                            strokeWidth="1.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span className="img2-ref-pill">Talleres</span>
                      </div>

                      <div className="img2-ref-item">
                        <svg
                          className="img2-flecha"
                          viewBox="0 0 42 14"
                          fill="none"
                          aria-hidden="true"
                        >
                          <line
                            x1="0"
                            y1="7"
                            x2="36"
                            y2="7"
                            stroke="currentColor"
                            strokeWidth="1.4"
                          />
                          <polyline
                            points="31,2.5 37,7 31,11.5"
                            stroke="currentColor"
                            strokeWidth="1.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span className="img2-ref-pill">Eventos</span>
                      </div>
                    </div>
                  </div>

                  <div className="img-3">
                    <div
                      className="slider-talleres-track"
                      style={{
                        transform: `translateX(-${imagenTalleresActiva * 100}%)`,
                        transition: transicionTalleresActiva
                          ? undefined
                          : "none",
                      }}
                      onTransitionEnd={reiniciarSliderTalleres}
                    >
                      {imagenesSliderTalleres.map((imagen, indice) => (
                        <div
                          className="slide-talleres"
                          key={`${imagen}-${indice}`}
                          style={{ backgroundImage: `url("${imagen}")` }}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  </div>

                  <div className="img-4"></div>
                </div>
              </div>
            </article>

            {/* Fila compacta 2 columnas: Cubeshopsv + Proyecto Mitiko */}
            <div className="proyectos-fila-doble">
              {/* Proyecto 2: Cubeshopsv */}
              <article className="proyecto-card">
                <div className="proyecto-card-header">
                  <div className="proyecto-dots" aria-hidden="true">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                  <p className="proyecto-nombre">Cubeshopsv</p>
                  <span className="proyecto-tag">En desarrollo</span>
                </div>

                <a
                  className="proyecto-link-bloque"
                  href="https://next-cube-one.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Visitar Cubeshopsv"
                >
                  <div className="img-5">
                    <div
                      className="slider-dinamico-track"
                      style={{
                        transform: `translateX(-${imagenActiva * 100}%)`,
                        transition: transicionActiva ? undefined : "none",
                      }}
                      onTransitionEnd={reiniciarSlider}
                    >
                      {imagenesSliderDinamico.map((imagen, indice) => (
                        <div
                          className="slide-dinamico"
                          key={`${imagen}-${indice}`}
                          style={{ backgroundImage: `url("${imagen}")` }}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="overlay-visitar">
                      Visitar web en desarrollo
                    </span>
                  </div>
                </a>
              </article>

              {/* Proyecto 3: Mitiko */}
              <article className="proyecto-card">
                <div className="proyecto-card-header">
                  <div className="proyecto-dots" aria-hidden="true">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                  <p className="proyecto-nombre">Proyecto Mitiko</p>
                  <span className="proyecto-tag">Fidelización</span>
                </div>

                <div className="proyecto-mitiko-grid">
                  <a
                    className="proyecto-mitiko-link"
                    href="https://mitiko.app/negocios"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Visitar Mitiko"
                  >
                    <div className="img-6">
                      <span className="overlay-visitar">Visitar web</span>
                    </div>
                  </a>

                  <div className="img-7">
                    <div
                      className="slider-mitiko-track"
                      style={{
                        transform: `translateX(-${imagenMitikoActiva * 100}%)`,
                        transition: transicionMitikoActiva ? undefined : "none",
                      }}
                      onTransitionEnd={reiniciarSliderMitiko}
                    >
                      {imagenesSliderMitiko.map((imagen, indice) => (
                        <div
                          className="slide-mitiko"
                          key={`${imagen}-${indice}`}
                          style={{ backgroundImage: `url("${imagen}")` }}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </div>

            {/* Galería extra */}
            <article className="proyecto-card">
              <div className="proyecto-card-header">
                <div className="proyecto-dots" aria-hidden="true">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <p className="proyecto-nombre">Más vistas y proyectos</p>
                <span className="proyecto-tag">Óptica · Web</span>
              </div>

              <div className="galeria-extra-grid">
                {espaciosExtra.map((slot) => {
                  const contenidoSlot = (
                    <div
                      className={`galeria-slot ${slot.clase}${
                        slot.imagen || slot.slider ? " con-imagen" : ""
                      }`}
                      style={
                        slot.imagen
                          ? { backgroundImage: `url("${slot.imagen}")` }
                          : undefined
                      }
                    >
                      {slot.slider ? (
                        <div
                          className="slider-optica-track"
                          style={{
                            transform: `translateX(-${imagenOpticaActiva * 100}%)`,
                            transition: transicionOpticaActiva
                              ? undefined
                              : "none",
                          }}
                          onTransitionEnd={reiniciarSliderOptica}
                        >
                          {imagenesSliderOptica.map((imagen, indice) => (
                            <div
                              className="slide-optica"
                              key={`${imagen}-${indice}`}
                              style={{ backgroundImage: `url("${imagen}")` }}
                              aria-hidden="true"
                            />
                          ))}
                        </div>
                      ) : (
                        !slot.imagen && (
                          <div className="galeria-slot-placeholder">
                            <i className="far fa-image"></i>
                            <span className="galeria-slot-label">
                              {slot.etiqueta}
                            </span>
                            <span className="galeria-slot-sub">
                              {slot.detalle}
                            </span>
                          </div>
                        )
                      )}

                      {slot.textoEnlace && (
                        <span className="overlay-visitar">
                          {slot.textoEnlace}{" "}
                          <i className="fas fa-external-link-alt"></i>
                        </span>
                      )}
                    </div>
                  );

                  return slot.enlace ? (
                    <a
                      key={slot.id}
                      className={`galeria-slot-link ${slot.clase}`}
                      href={slot.enlace}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={slot.tituloEnlace}
                    >
                      {contenidoSlot}
                    </a>
                  ) : (
                    <React.Fragment key={slot.id}>{contenidoSlot}</React.Fragment>
                  );
                })}
              </div>
            </article>
          </div>

          {/* COLUMNA DERECHA STICKY: CARACTERÍSTICAS */}
          <aside className="ancho-contenido-derecho-texto">
            <div className="contenido-derecho-texto">
              <div className="conte-texto">
                <div className="conte-texto-head">
                  <i className="fas fa-mobile-alt"></i>
                  <p className="titulo-seccion-diseño">Diseño web responsive</p>
                </div>
                <p className="conte-texto-desc">
                  Tanto el diseño visual como las funciones estarán a la
                  perfección sin importar el tipo de dispositivo en el que la
                  página web sea visitada, adaptando sus dimensiones y
                  estructura automáticamente.
                </p>
              </div>

              <div className="conte-texto">
                <div className="conte-texto-head">
                  <i className="fas fa-sliders-h"></i>
                  <p className="titulo-seccion-diseño">Contenido administrable</p>
                </div>
                <p className="conte-texto-desc">
                  Si cuentas con un negocio de ventas tendrás constantemente
                  nuevos productos, ofertas e historias que compartir con tus
                  clientes, por lo que una web administrable facilita cada
                  actualización.
                </p>
              </div>

              <div className="conte-texto">
                <div className="conte-texto-head">
                  <i className="fas fa-user-check"></i>
                  <p className="titulo-seccion-diseño">Registro de usuarios</p>
                </div>
                <p className="conte-texto-desc">
                  Mantén a tus clientes registrados tanto para tus estadísticas
                  de ventas como para comunicarte por correo con descuentos,
                  nuevas colecciones o eventos de tu negocio.
                </p>
              </div>
            </div>
          </aside>
        </div>

        {/* ===== SECCIÓN SKILLS ===== */}
        <div className="skills" ref={props.enlaceskills}>
          <div className="conocimientos">
            <div className="conocimientos-header">
              <span className="diseño-kicker">Stack técnico</span>
              <h3>Skills & Tecnologías</h3>
            </div>

            <div className="skills-lista">
              <div className="skill-pill">
                <span className="skill-dot"></span>
                <p>HTML, CSS, JavaScript, ECMAScript 6+</p>
              </div>
              <div className="skill-pill">
                <span className="skill-dot"></span>
                <p>React · Next.js · Redux · Router · React Testing Library</p>
              </div>
              <div className="skill-pill">
                <span className="skill-dot"></span>
                <p>Styled Components · SASS · Supabase</p>
              </div>
              <div className="skill-pill resaltado">
                <span className="skill-dot"></span>
                <p>Control de versiones: Git · GitHub</p>
              </div>
            </div>

            <div className="logo-tecnologias">
              {iconosTecnologias.map((tec) => (
                <div className="icon-container" key={tec.nombre} title={tec.nombre}>
                  {tec.tipo === "nextjs" ? (
                    <svg
                      className="icon"
                      viewBox="0 0 128 128"
                      role="img"
                      aria-label="Next.js"
                    >
                      <circle
                        cx="64"
                        cy="64"
                        r="60"
                        fill="#000000"
                        stroke="rgba(255,255,255,0.22)"
                        strokeWidth="4"
                      />
                      <path
                        d="M95.5 101.2L49.2 41H41v46h7.2V51.4l41.5 53.7a60 60 0 0 0 5.8-3.9z"
                        fill="#ffffff"
                      />
                      <rect x="80" y="41" width="7.2" height="36" fill="#ffffff" />
                    </svg>
                  ) : tec.tipo === "supabase" ? (
                    <svg
                      className="icon"
                      viewBox="0 0 109 113"
                      fill="none"
                      role="img"
                      aria-label="Supabase"
                    >
                      <path
                        d="M63.708 110.284C60.848 113.885 55.051 111.912 54.981 107.314L53.974 40.063H99.194C107.385 40.063 111.952 49.523 106.859 55.937L63.708 110.284Z"
                        fill="#3ECF8E"
                      />
                      <path
                        d="M45.317 2.071C48.177 -1.53 53.974 0.443 54.043 5.041L54.485 72.292H9.831C1.64 72.292 -2.928 62.832 2.166 56.418L45.317 2.071Z"
                        fill="#3ECF8E"
                      />
                    </svg>
                  ) : (
                    <img src={tec.src} alt={tec.nombre} className="icon" />
                  )}
                  <span className="icon-label">{tec.nombre}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Proyectos;
