
import './index.css'

function App() {
  return (
    <div className="pagina">

      <header className="encabezado">
        <div className="logo">UPATecO</div>
        <span>Universidad Provincial de Salta</span>
      </header>

      <main className="contenido">

        <section className="presentacion">
          <p className="etiqueta">GRUPO 1</p>
          <h1>Universidad UPATecO</h1>
          <p>
            Universidad Provincial de Administración,
            Tecnología y Oficios.
          </p>
        </section>

        <section className="mapa-seccion">
          <h2>Encontranos aquí</h2>
          <p className="descripcion">
            Sede central - Ciudad Educativa,
            Barrio Pereyra Rozas, Salta.
          </p>

          <div className="mapa">
            <iframe
              title="Ubicación de UPATecO"
              src="https://www.google.com/maps?q=UPATecO+Ciudad+Educativa+Salta+Argentina&output=embed"
              width="100%"
              height="450"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          <a
            className="boton"
            href="https://www.google.com/maps/search/?api=1&query=UPATecO+Ciudad+Educativa+Salta"
            target="_blank"
            rel="noreferrer"
          >
            Cómo llegar
          </a>
        </section>

        <section className="informacion">
          <h2>Información institucional</h2>
          <p>
            UPATecO promueve la formación técnica y profesional,
            ofreciendo oportunidades educativas vinculadas
            con las necesidades de la provincia de Salta.
          </p>
          <p>
            <strong>Dirección:</strong> Av. Constitución Nacional
            s/n, Ciudad Educativa, Salta.
          </p>
        </section>

      </main>

      <footer>
        <p>Trabajo práctico - Grupo 1</p>
        <p>Desarrollado con React y Vite</p>
      </footer>

    </div>
  )
}

export default App
