import React, { useState } from "react";
import "./Contactar.css";
import Swal from "sweetalert2";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";

const Contactar = (props) => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [enviando, setEnviando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (enviando) return;

    setEnviando(true);
    try {
      await addDoc(collection(db, "contacts"), {
        email: email.trim(),
        message: message.trim(),
        createdAt: serverTimestamp(),
      });

      Swal.fire({
        title: "Formulario enviado",
        text: "Pronto me pondré en contacto contigo",
        icon: "success",
        showConfirmButton: false,
        timer: 4000,
      });

      setEmail("");
      setMessage("");
    } catch (error) {
      Swal.fire({
        title: "No se pudo enviar",
        text: error?.message || "Inténtalo de nuevo en unos momentos.",
        icon: "error",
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
            <span className="contactar-kicker">Paso a paso</span>
            <h2 className="titulo-metodous">Método de trabajo</h2>
            <p className="comentario">
              Para la realización de tu página web definimos parámetros claros
              desde el inicio para que tanto la entrega como tu inversión sean
              confiables y efectivas. Para comenzar:
            </p>

            <div className="metodo-pasos">
              <div className="ListaMetodoDeTrabajo">
                <span className="paso-num">01</span>
                <p>
                  El nombre de las secciones que quieres que contenga tu web
                  (Inicio, productos, eventos, etc.).
                </p>
              </div>
              <div className="ListaMetodoDeTrabajo">
                <span className="paso-num">02</span>
                <p>
                  Te entrego un informe en PDF con las características y
                  funciones tanto de tu sitio web como de su panel
                  administrador.
                </p>
              </div>
              <div className="ListaMetodoDeTrabajo">
                <span className="paso-num">03</span>
                <p>Definimos el monto de tu inversión y la fecha de entrega.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Columna 2: Formulario */}
        <div className="contenedor-2">
          <div className="contenedor-form">
            <form onSubmit={handleSubmit}>
              <h3 className="titulo-contactarme">Contactarme</h3>
              <p className="form-subtitulo">
                Cuéntame tu idea y empecemos a darle forma.
              </p>

              <div className="form-campo">
                <label className="correo" htmlFor="contacto-email">
                  Correo electrónico
                </label>
                <input
                  id="contacto-email"
                  type="email"
                  placeholder="tucorreo@ejemplo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-campo">
                <label className="correo" htmlFor="contacto-mensaje">
                  Mensaje
                </label>
                <textarea
                  id="contacto-mensaje"
                  placeholder="Cuéntame un poco de tu negocio o proyecto..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn-enviar-contacto"
                disabled={enviando}
              >
                {enviando ? "Enviando..." : "Enviar mensaje"}{" "}
                <i className="fas fa-paper-plane"></i>
              </button>
            </form>
          </div>
        </div>

        {/* Columna 3: Nave espacial (diseño original) */}
        <div className="contenedor-espacial">
          <div className="espacial">
            <p>
              <i>1</i>Diversifica tu estrategia de marketing.
            </p>
            <p>
              <i>2</i>Apuesta por la retención del cliente.
            </p>
            <p>
              <i>3</i>Manténte actualizado.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contactar;
