import React, { useEffect, useRef, useState } from "react";
import "./Soluciones.css";

const categoriasIzquierda = [
  {
    icono: "fas fa-address-book",
    etiqueta: "01",
    titulo: "Blog",
    descripcion:
      "Ten tu portal web y publica artículos expresando tus ideas y conocimientos sobre los temas que deseas compartir.",
  },
  {
    icono: "fas fa-store",
    etiqueta: "03",
    titulo: "Tienda en línea",
    descripcion:
      "Historia, catálogo, ofertas y secciones estratégicas pensadas para guiar a tus clientes hasta la compra.",
  },
];

const categoriasDerecha = [
  {
    icono: "fas fa-folder-open",
    etiqueta: "02",
    titulo: "Portafolio",
    descripcion:
      "Diseñador gráfico, fotógrafo o creador de contenido: muestra tus trabajos y habilidades con una presentación memorable.",
  },
  {
    icono: "fas fa-award",
    etiqueta: "04",
    titulo: "Formación",
    descripcion:
      "Si eres experto en tu área e implementas una ruta de aprendizaje clara, esta plataforma está diseñada para tus alumnos.",
  },
];

function Soluciones(props) {
  const seccionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  const asignarRef = (nodo) => {
    seccionRef.current = nodo;
    if (props.enlace) {
      props.enlace.current = nodo;
    }
  };

  useEffect(() => {
    const nodo = seccionRef.current;
    if (!nodo) return undefined;

    const observador = new IntersectionObserver(
      ([entrada]) => {
        setVisible(entrada.isIntersecting);
      },
      { threshold: 0.2 }
    );

    observador.observe(nodo);
    return () => observador.disconnect();
  }, []);

  return (
    <section
      className={`seccion-categorias${visible ? " en-vista" : ""}`}
      ref={asignarRef}
    >
      <div className="categorias-wrapper">
        <div className="categorias-encabezado">
          <span className="categorias-kicker">Soluciones digitales</span>
          <h2 className="categorias-titulo-seccion">
            Tipos de sitios que podemos construir para ti
          </h2>
          <div className="categorias-linea"></div>
        </div>

        <div className="categorias-escena">
          {/* Columna izquierda: inclinadas hacia la derecha, emergen desde el centro */}
          <div className="categorias-columna columna-izquierda">
            {categoriasIzquierda.map((item, idx) => (
              <article
                className={`categoria categoria-izq orden-${idx}`}
                key={item.titulo}
              >
                <div className="categoria-top">
                  <div className="categoria-icono-wrap">
                    <i className={item.icono}></i>
                  </div>
                  <span className="categoria-numero">{item.etiqueta}</span>
                </div>
                <h3 className="categoria-titulo">{item.titulo}</h3>
                <p className="categoria-descripcion">{item.descripcion}</p>
              </article>
            ))}
          </div>

          {/* Ilustración central al frente */}
          <div className="categorias-centro" aria-hidden="true">
            <div className="categorias-centro-halo"></div>
            <div className="categorias-centro-anillo"></div>
            <div className="categorias-centro-arte"></div>
          </div>

          {/* Columna derecha: inclinadas hacia la izquierda, emergen desde el centro */}
          <div className="categorias-columna columna-derecha">
            {categoriasDerecha.map((item, idx) => (
              <article
                className={`categoria categoria-der orden-${idx}`}
                key={item.titulo}
              >
                <div className="categoria-top">
                  <div className="categoria-icono-wrap">
                    <i className={item.icono}></i>
                  </div>
                  <span className="categoria-numero">{item.etiqueta}</span>
                </div>
                <h3 className="categoria-titulo">{item.titulo}</h3>
                <p className="categoria-descripcion">{item.descripcion}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Soluciones;
