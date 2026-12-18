import React, { useEffect, useRef, useState } from "react";
import "./Contactar.css";
import Swal from "sweetalert2";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";

const Contactar = (props) => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [guardadoReciente, setGuardadoReciente] = useState(false);
  const bannerTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (bannerTimerRef.current) {
        clearTimeout(bannerTimerRef.current);
      }
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (enviando) return;

    setEnviando(true);
    try {
      if (!db) {
        throw new Error("Faltan variables de entorno de Firebase");
      }
      await addDoc(collection(db, "contacts"), {
        email: email.trim(),
        message: message.trim(),
        createdAt: serverTimestamp(),
      });

      setEmail("");
      setMessage("");
      setGuardadoReciente(true);

      if (bannerTimerRef.current) {
        clearTimeout(bannerTimerRef.current);
      }
      bannerTimerRef.current = setTimeout(() => {
        setGuardadoReciente(false);
      }, 6500);

      Swal.fire({
        title: "¡Mensaje guardado con éxito!",
        html: `
          <div class="swal-contacto-body">
            <span class="swal-contacto-pill">
              <i class="fas fa-check-circle"></i> Solicitud registrada
            </span>
            <p class="swal-contacto-texto">
              Recibimos tu mensaje correctamente. Muy pronto nos pondremos en contacto contigo.
            </p>
          </div>
        `,
        icon: "success",
        iconColor: "#34d399",
        confirmButtonText: "Entendido",
        showConfirmButton: true,
        showCloseButton: true,
        timer: 5000,
        timerProgressBar: true,
        backdrop: "rgba(15, 23, 42, 0.58)",
        customClass: {
          container: "swal-contacto-container",
          popup: "swal-contacto-popup swal-contacto-success",
          title: "swal-contacto-title",
          htmlContainer: "swal-contacto-html",
          confirmButton: "swal-contacto-btn swal-contacto-btn-success",
          closeButton: "swal-contacto-close",
          timerProgressBar: "swal-contacto-progress",
        },
        buttonsStyling: false,
      });
    } catch (error) {
      const safeErrorMsg = String(
        error?.message || "Inténtalo de nuevo en unos momentos."
      ).replace(/[&<>"']/g, (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[char]));

      Swal.fire({
        title: "No se pudo guardar tu mensaje",
        html: `
          <div class="swal-contacto-body">
            <span class="swal-contacto-pill swal-contacto-pill-error">
              <i class="fas fa-exclamation-circle"></i> Error al enviar
            </span>
            <p class="swal-contacto-texto">
              ${safeErrorMsg}
            </p>
          </div>
        `,
        icon: "error",
        iconColor: "#fb7185",
        confirmButtonText: "Reintentar",
        showConfirmButton: true,
        showCloseButton: true,
        backdrop: "rgba(15, 23, 42, 0.58)",
        customClass: {
          container: "swal-contacto-container",
          popup: "swal-contacto-popup swal-contacto-error",
          title: "swal-contacto-title",
          htmlContainer: "swal-contacto-html",
          confirmButton: "swal-contacto-btn swal-contacto-btn-error",
          closeButton: "swal-contacto-close",
        },
        buttonsStyling: false,
      });
    } finally {
      setEnviando(false);
    }
  };

  return (
    <section className="seccion-contactar" ref={props.enlace}>
      <div className="contenedor-contactar">
        {/* Columna 1: Método de trabajo */}
        <div className="contenedor-1">
          <div className="contenido-1-izquierdo">
            <span className="contactar-kicker">
              <i className="fas fa-route"></i> Paso a paso
            </span>
            <h2 className="titulo-metodous">Método de trabajo</h2>
            <p className="comentario">
              Definimos parámetros claros desde el inicio para que tanto la
              entrega como tu inversión sean confiables y efectivas. Para
              comenzar:
            </p>

            <div className="metodo-pasos">
              <div className="ListaMetodoDeTrabajo">
                <span className="paso-num">01</span>
                <div className="paso-contenido">
                  <h4>Estructura y contenido</h4>
                  <p>
                    Definimos juntos la estructura, secciones y contenido clave
                    de tu página web según los objetivos de tu negocio.
                  </p>
                </div>
              </div>
              <div className="ListaMetodoDeTrabajo">
                <span className="paso-num">02</span>
                <div className="paso-contenido">
                  <h4>Propuesta y ajustes</h4>
                  <p>
                    Te compartimos la propuesta con los tiempos y tareas del
                    proyecto, y nos reunimos para aclarar cualquier cambio.
                  </p>
                </div>
              </div>
              <div className="ListaMetodoDeTrabajo">
                <span className="paso-num">03</span>
                <div className="paso-contenido">
                  <h4>Inversión y entrega</h4>
                  <p>
                    Definimos el monto de tu inversión y la fecha exacta de
                    entrega.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Columna 2: Formulario */}
        <div className="contenedor-2">
          <div className="contenedor-form">
            <form onSubmit={handleSubmit}>
              <div className="form-header">
                <span className="form-badge">
                  <i className="fas fa-bolt"></i> Respuesta rápida
                </span>
                <h3 className="titulo-contactarme">Contáctanos</h3>
                <p className="form-subtitulo">
                  Cuéntanos tu idea y empecemos a darle forma.
                </p>
              </div>

              <div className="form-campo">
                <label className="correo" htmlFor="contacto-email">
                  Correo electrónico
                </label>
                <div className="input-wrapper">
                  <i className="fas fa-envelope input-icon" aria-hidden="true"></i>
                  <input
                    id="contacto-email"
                    type="email"
                    placeholder="tucorreo@ejemplo.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-campo">
                <label className="correo" htmlFor="contacto-mensaje">
                  Mensaje
                </label>
                <div className="input-wrapper input-wrapper-textarea">
                  <i
                    className="fas fa-comment-dots input-icon"
                    aria-hidden="true"
                  ></i>
                  <textarea
                    id="contacto-mensaje"
                    placeholder="Cuéntanos un poco de tu negocio o proyecto..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  ></textarea>
                </div>
              </div>

              {guardadoReciente && (
                <div className="form-estado-guardado" role="status" aria-live="polite">
                  <i className="fas fa-check-circle"></i>
                  <span>
                    <strong>¡Mensaje guardado!</strong> Recibimos tu solicitud correctamente.
                  </span>
                </div>
              )}

              <button
                type="submit"
                className={`btn-enviar-contacto${guardadoReciente ? " enviado" : ""}`}
                disabled={enviando}
              >
                {enviando ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i>
                    <span>Guardando mensaje...</span>
                  </>
                ) : (
                  <>
                    <span>Enviar mensaje</span>
                    <i className="fas fa-paper-plane"></i>
                  </>
                )}
              </button>

              <p className="form-nota-privacidad">
                <i className="fas fa-shield-alt"></i> Tu información es confidencial y solo se usa para responderte.
              </p>
            </form>
          </div>
        </div>

        {/* Columna 3: Nave espacial */}
        <div className="contenedor-espacial">
          <div className="espacial-header">
            <span className="espacial-tag">Impulsa tu marca</span>
          </div>
          <div className="espacial">
            <p>
              <i>1</i>
              <span>Diversifica tu estrategia de marketing.</span>
            </p>
            <p>
              <i>2</i>
              <span>Apuesta por la retención del cliente.</span>
            </p>
            <p>
              <i>3</i>
              <span>Mantente actualizado.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contactar;
