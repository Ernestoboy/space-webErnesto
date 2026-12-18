import React, { useState } from "react";
import "./Planes.css";

const PHONE = "50360880222";

const modulosBaseIncluidos = [
  {
    key: "diseno-ssl",
    icono: "fas fa-globe",
    titulo: "Diseño personalizado + Responsive + SSL",
  },
  {
    key: "contacto-maps",
    icono: "fab fa-whatsapp",
    titulo: "WhatsApp, formulario y Google Maps",
  },
];

const modulosBuilder = [
  {
    key: "catalogo",
    icono: "fas fa-store",
    titulo: "Catálogo & Inventario",
    detalle: "Productos con fotos, precios y botón de consulta.",
    nombreWa: "Catálogo de productos + Panel completo",
  },
  {
    key: "ventas",
    icono: "fas fa-credit-card",
    titulo: "Ventas en línea (Wompi / Nequi)",
    detalle: "Carrito, cobro con tarjeta/Bitcoin/Nequi y alertas.",
    nombreWa: "Pack Ventas en línea (Wompi / Nequi)",
  },
  {
    key: "chatbot",
    icono: "fas fa-robot",
    titulo: "Chatbot con IA (límite mensual)",
    detalle: "Responde preguntas 24/7 con info de tu negocio.",
    nombreWa: "Chatbot con IA 24/7 (límite mensual)",
  },
  {
    key: "fotos",
    icono: "fas fa-wand-magic-sparkles",
    titulo: "Imágenes de producto con IA",
    detalle: "Fotos con modelos y ambientes realistas.",
    nombreWa: "Pack Imágenes con IA",
  },
  {
    key: "reservas",
    icono: "fas fa-calendar-check",
    titulo: "Reservas y Citas",
    detalle: "Agenda en línea y recordatorios automáticos.",
    nombreWa: "Sistema de Reservas / Citas",
  },
  {
    key: "lealtad",
    icono: "fas fa-award",
    titulo: "Lealtad Digital",
    detalle: "Tarjetas de puntos/sellos para fidelizar clientes.",
    nombreWa: "Tarjetas de Lealtad Digital",
  },
  {
    key: "seo",
    icono: "fas fa-map-marker-alt",
    titulo: "SEO Local & Google Business",
    detalle: "Optimización local y seguimiento mensual.",
    nombreWa: "SEO Local + Google Business",
  },
];

const crearEnlaceWa = (mensaje) =>
  `https://wa.me/${PHONE}?text=${encodeURIComponent(mensaje)}`;

function Planes(props) {
  const [pestana, setPestana] = useState("planes");
  const [seleccionados, setSeleccionados] = useState([]);

  const toggleModulo = (key) => {
    setSeleccionados((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  };

  const modulosActivos = modulosBuilder.filter((m) =>
    seleccionados.includes(m.key)
  );

  const baseTextoWa = modulosBaseIncluidos.map((m) => m.titulo).join(", ");
  const mensajePersonalizado = modulosActivos.length
    ? `¡Hola! Quiero cotizar mi propio plan en Espacio para Emprender (Base incluida: ${baseTextoWa}) + módulos: ${modulosActivos
        .map((m) => m.nombreWa)
        .join(", ")}.`
    : `¡Hola! Quiero cotizar mi propio plan en Espacio para Emprender con la base incluida (${baseTextoWa}).`;

  return (
    <section className="seccion-planes" ref={props.enlace}>
      <div className="planes-wrapper">
        <div className="planes-encabezado">
          <span className="planes-kicker">Planes flexibles</span>
          <h2 className="planes-titulo">Nuestros Planes</h2>
          <div className="planes-linea"></div>
        </div>

        <div className="planes-tabs" role="tablist">
          <button
            type="button"
            className={`planes-tab${pestana === "planes" ? " active" : ""}`}
            onClick={() => setPestana("planes")}
          >
            Planes
          </button>
          <button
            type="button"
            className={`planes-tab${pestana === "crear" ? " active" : ""}`}
            onClick={() => setPestana("crear")}
          >
            <i className="fas fa-sliders-h"></i> Crea tu plan
          </button>
          <button
            type="button"
            className={`planes-tab${pestana === "comparativa" ? " active" : ""}`}
            onClick={() => setPestana("comparativa")}
          >
            Comparativa Rápida
          </button>
        </div>

        {/* ===== PESTAÑA 1: 3 TARJETAS DEL MISMO ANCHO ===== */}
        {pestana === "planes" && (
          <div className="planes-cards-3">
            {/* Tarjeta 1: Presencia Web */}
            <article className="plan-card">
              <span className="plan-badge">Básico</span>
              <h3 className="plan-name">Presencia Web</h3>
              <p className="plan-ideal">
                Hasta 4 secciones a la medida para mostrar tu negocio de forma
                profesional.
              </p>
              <ul className="plan-features">
                <li>
                  <i className="fas fa-check"></i>
                  <span>Diseño personalizado, responsive y SSL</span>
                </li>
                <li>
                  <i className="fas fa-check"></i>
                  <span>Panel simple para textos, fotos y precios</span>
                </li>
                <li>
                  <i className="fas fa-check"></i>
                  <span>WhatsApp, formulario y Google Maps</span>
                </li>
                <li>
                  <i className="fas fa-check"></i>
                  <span>SEO inicial listo para Google</span>
                </li>
              </ul>
              <a
                className="plan-cta"
                href={crearEnlaceWa(
                  "¡Hola! Me interesa cotizar el plan Presencia Web para mi negocio."
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                Solicitar Presencia Web
              </a>
            </article>

            {/* Tarjeta 2: Ecosistema Completo (Pro con Wompi y Nequi) */}
            <article className="plan-card">
              <span className="plan-badge">Pro · Todo incluido</span>
              <h3 className="plan-name">Ecosistema Completo</h3>
              <p className="plan-ideal">
                Secciones ilimitadas, ventas en línea, reservas, IA y
                acompañamiento mensual.
              </p>
              <div className="pay-badges">
                <span className="pay-badge wompi">
                  <i className="fas fa-shield-alt"></i> Wompi
                </span>
                <span className="pay-badge nequi">
                  <i className="fas fa-wallet"></i> Nequi
                </span>
              </div>
              <ul className="plan-features">
                <li>
                  <i className="fas fa-check"></i>
                  <span>Pagos en línea con Wompi y Nequi</span>
                </li>
                <li>
                  <i className="fas fa-check"></i>
                  <span>Chatbot IA avanzado + Reservas</span>
                </li>
                <li>
                  <i className="fas fa-check"></i>
                  <span>Fotos con IA + multi-idioma</span>
                </li>
                <li>
                  <i className="fas fa-check"></i>
                  <span>SEO local mensual + reportes</span>
                </li>
              </ul>
              <a
                className="plan-cta"
                href={crearEnlaceWa(
                  "¡Hola! Me interesa cotizar el plan Ecosistema Completo (con Wompi y Nequi) para mi negocio."
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                Solicitar Ecosistema
              </a>
            </article>

            {/* Tarjeta 3: Crea tu propio plan (Boceto 1 — Núcleo + Cables) */}
            <article className="plan-card custom-featured">
              <span className="plan-badge">
                <i className="fas fa-puzzle-piece"></i> A tu medida
              </span>
              <h3 className="plan-name">Crea tu propio plan</h3>
              <p className="plan-ideal">
                Conecta solo los módulos que tu negocio necesita hoy y agrega
                más cuando crezcas.
              </p>

              <div
                className="hub-stage"
                aria-label="Diagrama de módulos conectados a tu web"
              >
                <svg
                  className="hub-wires"
                  viewBox="0 0 320 210"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient
                      id="planesWireGrad"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="#06b6d4" />
                      <stop offset="50%" stopColor="#d81b60" />
                      <stop offset="100%" stopColor="#ff9f2e" />
                    </linearGradient>
                  </defs>
                  {/* 3 cables izquierdos */}
                  <path
                    className="hub-wire-path"
                    d="M 92 44 C 118 44, 120 88, 134 92"
                  />
                  <path
                    className="hub-wire-path"
                    d="M 92 105 C 114 105, 120 105, 132 105"
                  />
                  <path
                    className="hub-wire-path"
                    d="M 92 166 C 118 166, 120 122, 134 118"
                  />
                  {/* 3 cables derechos */}
                  <path
                    className="hub-wire-path"
                    d="M 186 92 C 202 88, 204 44, 228 44"
                  />
                  <path
                    className="hub-wire-path"
                    d="M 188 105 C 206 105, 210 105, 228 105"
                  />
                  <path
                    className="hub-wire-path"
                    d="M 186 118 C 202 122, 204 166, 228 166"
                  />
                </svg>

                <div className="hub-col left">
                  <div className="hub-node warm">
                    <i className="fas fa-robot"></i> Chatbot IA
                  </div>
                  <div className="hub-node">
                    <i className="fas fa-credit-card"></i> Wompi/Nequi
                  </div>
                  <div className="hub-node warm">
                    <i className="fas fa-wand-magic-sparkles"></i> Fotos IA
                  </div>
                </div>

                <div className="hub-core">
                  <i className="fas fa-cubes"></i>
                  <span>Tu Web</span>
                </div>

                <div className="hub-col right">
                  <div className="hub-node">
                    <i className="fas fa-store"></i> Catálogo
                  </div>
                  <div className="hub-node warm">
                    <i className="fas fa-calendar-check"></i> Reservas
                  </div>
                  <div className="hub-node">
                    <i className="fas fa-award"></i> Lealtad
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="plan-cta"
                onClick={() => setPestana("crear")}
              >
                Armar mi plan <i className="fas fa-arrow-right"></i>
              </button>
            </article>
          </div>
        )}

        {/* ===== PESTAÑA 2: CREA TU PLAN (CONSTRUCTOR MODULAR) ===== */}
        {pestana === "crear" && (
          <div className="planes-builder-grid">
            <div className="planes-builder-left">
              <div className="planes-base-incluida">
                <span className="planes-base-label">
                  <i className="fas fa-check-circle"></i> Incluido por defecto en
                  tu plan
                </span>
                <div className="planes-base-items">
                  {modulosBaseIncluidos.map((item) => (
                    <div className="planes-base-chip" key={item.key}>
                      <i className={item.icono}></i>
                      <span>{item.titulo}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="planes-modules-grid">
                {modulosBuilder.map((mod) => {
                  const activo = seleccionados.includes(mod.key);
                  return (
                    <button
                      type="button"
                      key={mod.key}
                      className={`planes-mod-card${activo ? " selected" : ""}`}
                      onClick={() => toggleModulo(mod.key)}
                    >
                      <div className="planes-mod-left">
                        <i className={mod.icono}></i>
                        <div>
                          <strong>{mod.titulo}</strong>
                          <small>{mod.detalle}</small>
                        </div>
                      </div>
                      <span className="planes-mod-check">
                        <i className="fas fa-check"></i>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <aside className="planes-builder-box">
              <span className="plan-badge">Tu plan personalizado</span>
              <h4>
                {modulosActivos.length === 1
                  ? "1 módulo extra seleccionado"
                  : `${modulosActivos.length} módulos extra seleccionados`}
              </h4>

              <ul className="planes-summary-list">
                {modulosBaseIncluidos.map((item) => (
                  <li key={item.key} className="summary-base-item">
                    <i className="fas fa-check-circle"></i>
                    <span>
                      {item.titulo}{" "}
                      <em className="summary-base-tag">Incluido</em>
                    </span>
                  </li>
                ))}
                {modulosActivos.map((m) => (
                  <li key={m.key}>
                    <i className="fas fa-check"></i>
                    <span>{m.nombreWa}</span>
                  </li>
                ))}
              </ul>

              <a
                href={crearEnlaceWa(mensajePersonalizado)}
                target="_blank"
                rel="noopener noreferrer"
                className="planes-wa-cta"
              >
                <i className="fab fa-whatsapp"></i> Cotizar mi plan por WhatsApp
              </a>
            </aside>
          </div>
        )}

        {/* ===== PESTAÑA 3: COMPARATIVA RÁPIDA ===== */}
        {pestana === "comparativa" && (
          <div className="planes-compare-wrap">
            <table className="planes-compare-table">
              <thead>
                <tr>
                  <th>Módulo / Beneficio</th>
                  <th>Presencia Web</th>
                  <th>Ecosistema Completo</th>
                  <th>Crea tu propio plan</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Diseño personalizado + Responsive + SSL</td>
                  <td className="c-yes">
                    <i className="fas fa-check"></i>
                  </td>
                  <td className="c-yes">
                    <i className="fas fa-check"></i>
                  </td>
                  <td className="c-yes">
                    <i className="fas fa-check"></i>
                  </td>
                </tr>
                <tr>
                  <td>WhatsApp, formulario y Google Maps</td>
                  <td className="c-yes">
                    <i className="fas fa-check"></i>
                  </td>
                  <td className="c-yes">
                    <i className="fas fa-check"></i>
                  </td>
                  <td className="c-yes">
                    <i className="fas fa-check"></i>
                  </td>
                </tr>
                <tr>
                  <td>Catálogo / Inventario administrable</td>
                  <td className="c-no">—</td>
                  <td className="c-yes">
                    <i className="fas fa-check"></i>
                  </td>
                  <td>
                    <span className="c-opt">Elegible</span>
                  </td>
                </tr>
                <tr>
                  <td>Chatbot con IA (límite mensual)</td>
                  <td className="c-no">—</td>
                  <td className="c-yes">Avanzado</td>
                  <td>
                    <span className="c-opt">Elegible</span>
                  </td>
                </tr>
                <tr>
                  <td>Pagos en línea (Wompi y Nequi)</td>
                  <td className="c-no">—</td>
                  <td className="c-yes">
                    <i className="fas fa-check"></i>
                  </td>
                  <td>
                    <span className="c-opt">Elegible</span>
                  </td>
                </tr>
                <tr>
                  <td>Reservas / Citas y Lealtad Digital</td>
                  <td className="c-no">—</td>
                  <td className="c-yes">
                    <i className="fas fa-check"></i>
                  </td>
                  <td>
                    <span className="c-opt">Elegible</span>
                  </td>
                </tr>
                <tr>
                  <td>Pack Imágenes con IA</td>
                  <td className="c-no">—</td>
                  <td className="c-yes">
                    <i className="fas fa-check"></i>
                  </td>
                  <td>
                    <span className="c-opt">Elegible</span>
                  </td>
                </tr>
                <tr>
                  <td>Posicionamiento en Google (SEO)</td>
                  <td>SEO inicial</td>
                  <td className="c-yes">Local mensual + reportes</td>
                  <td>
                    <span className="c-opt">A elegir</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

export default Planes;
