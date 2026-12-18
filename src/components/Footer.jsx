import React, { useState } from "react";
import "./Footer.css";

const CORREO = "edgarulloa487@gmail.com";

function Footer(props) {
  const [copiado, setCopiado] = useState(false);

  const copiarCorreo = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(CORREO);
      } else {
        const temporal = document.createElement("textarea");
        temporal.value = CORREO;
        temporal.style.position = "fixed";
        temporal.style.opacity = "0";
        document.body.appendChild(temporal);
        temporal.select();
        document.execCommand("copy");
        document.body.removeChild(temporal);
      }

      setCopiado(true);
      window.setTimeout(() => setCopiado(false), 3000);
    } catch {
      setCopiado(false);
    }
  };

  return (
    <footer className="contenedor-footer" ref={props.enlace}>
      <div className="footer-grid">
        <div className="footer-col conteIzquierdo">
          <p className="TituloFooter">Categorías</p>
          <p className="footer-item">
            <i className="fas fa-user"></i>
            <span>Blog</span>
          </p>
          <p className="footer-item">
            <i className="fas fa-address-card"></i>
            <span>Portafolio</span>
          </p>
          <p className="footer-item">
            <i className="fas fa-graduation-cap"></i>
            <span>Formación</span>
          </p>
          <p className="footer-item">
            <i className="fas fa-store"></i>
            <span>Tienda en línea</span>
          </p>
        </div>

        <div className="footer-col conteDerecho">
          <p className="TituloFooter">Frameworks</p>
          <p className="footer-item">
            <i className="fab fa-react"></i>
            <span>React (JSX)</span>
          </p>
          <p className="footer-item">
            <i className="fas fa-bolt"></i>
            <span>Next.js</span>
          </p>
          <p className="footer-item">
            <i className="fas fa-database"></i>
            <span>Supabase</span>
          </p>
          <p className="footer-item">
            <i className="fab fa-node-js"></i>
            <span>Express (Node.js)</span>
          </p>
        </div>

        <div className="footer-col contenedor-caracteristicas">
          <p className="TituloFooter">Características</p>
          <div className="care">
            <p className="footer-item">
              <i className="fas fa-laptop-code"></i>
              <span>Diseño web responsive</span>
            </p>
            <p className="footer-item">
              <i className="fas fa-sliders-h"></i>
              <span>Contenido administrable</span>
            </p>
            <p className="footer-item">
              <i className="fas fa-user-check"></i>
              <span>Registro de usuarios</span>
            </p>
          </div>
        </div>

        <div className="footer-col contenedor-gmail">
          <p className="TituloFooter">Contacto directo</p>
          <div className="gmail-card">
            <div className="gmail-head">
              <i className="fa fa-envelope"></i>
              <span>Gmail</span>
            </div>
            <p className="gmail-correo">{CORREO}</p>
            {copiado ? (
              <button type="button" className="copiado" onClick={copiarCorreo}>
                <i className="fas fa-check"></i> Copiado en el portapapeles
              </button>
            ) : (
              <button type="button" className="copiar" onClick={copiarCorreo}>
                <i className="far fa-copy"></i> Copiar correo
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>Espacio para Emprender · Soluciones Digitales para Negocios</p>
      </div>
    </footer>
  );
}

export default Footer;
