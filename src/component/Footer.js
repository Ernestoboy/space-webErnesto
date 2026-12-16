import React, { useState } from "react";
import "./Footer.css";
import { CopyToClipboard } from "react-copy-to-clipboard";

function Footer(props) {
  const [copiado, setCopiado] = useState(false);

  const manejarCopiado = () => {
    setCopiado(true);
    window.setTimeout(() => setCopiado(false), 3000);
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
            <p className="gmail-correo">edgarulloa487@gmail.com</p>
            <CopyToClipboard
              text="edgarulloa487@gmail.com"
              onCopy={manejarCopiado}
            >
              {copiado ? (
                <button type="button" className="copiado">
                  <i className="fas fa-check"></i> Copiado en el portapapeles
                </button>
              ) : (
                <button type="button" className="copiar">
                  <i className="far fa-copy"></i> Copiar correo
                </button>
              )}
            </CopyToClipboard>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>Ernesto Ulloa · Desarrollo Web Moderno</p>
      </div>
    </footer>
  );
}

export default Footer;
