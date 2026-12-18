import React from "react";
import "./Inicio.css";

function Inicio() {
  return (
    <section className="seccion-inicio">
      <div className="crema"></div>
      <div className="anaranjado"></div>

      <div className="contenedor-izquierdo">
        <div className="img-perfil"></div>

        <div className="contenedor-giratorio">
          <div className="tecnologias1"></div>
          <div className="tecnologias2"></div>
          <div className="tecnologias3"></div>
          <div className="tecnologias4"></div>
          <div className="tecnologias5"></div>
          <div className="tecnologias6"></div>
          <div className="tecnologias7"></div>
          <div className="tecnologias8"></div>
        </div>

        <div className="nave-espacial"></div>

        <div className="contenedor-bienvenido">
          <p className="bienvenido">Bienvenido</p>
          <p className="bienvenido-texto">
            En <span>Espacio para Emprender</span> ayudamos a pequeños y
            medianos negocios a crecer de manera digital: desde páginas web y
            control de inventarios, hasta fidelización de clientes con tarjetas
            de lealtad digital. Comunícate con nosotros por WhatsApp, Instagram
            o Gmail.
          </p>
        </div>
      </div>

      <div className="Contenedor-de-contenido-derecho">
        <div className="contenido-derecho">
          <span className="hero-eyebrow">
            <i className="fas fa-rocket"></i> Desarrollo Web Moderno
          </span>
          <h1 className="titulo">Tu negocio necesita estar en internet</h1>

          <div className="razones-lista">
            <p className="razones">
              <i className="fas fa-hand-holding-heart"></i>
              <span>Haz que tu marca sea confiable</span>
            </p>
            <p className="razones">
              <i className="fas fa-user-clock"></i>
              <span>Estás para tus clientes 24/7</span>
            </p>
            <p className="razones">
              <i className="fas fa-comments-dollar"></i>
              <span>Consultas y solicitudes en línea</span>
            </p>
            <p className="razones">
              <i className="fas fa-users"></i>
              <span>Mantén a tus clientes registrados</span>
            </p>
          </div>
        </div>

        <div className="categorias-seccion-inicio">
          <div className="categoria-mini">
            <i className="fas fa-address-book"></i>
            <p><span>Blog</span></p>
          </div>
          <div className="categoria-mini">
            <i className="fas fa-folder-open"></i>
            <p><span>Portafolio</span></p>
          </div>
          <div className="categoria-mini">
            <i className="fas fa-award"></i>
            <p><span>Formación</span></p>
          </div>
          <div className="categoria-mini">
            <i className="fas fa-store"></i>
            <p><span>Tienda online</span></p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Inicio;
