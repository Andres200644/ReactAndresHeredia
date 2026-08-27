function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-brand">
          <h2>
            <span>Game</span>TechStore
          </h2>

          <p>
            Tu tienda especializada en tecnología,
            componentes y videojuegos.
          </p>
        </div>

        <div className="footer-links">
          <h3>Enlaces</h3>

          <a href="/">Inicio</a>
          <a href="/catalogo">Catálogo</a>
          <a href="/categoria/componentes">
            Componentes
          </a>
          <a href="/categoria/consolas">
            Consolas
          </a>
        </div>

        <div className="footer-contact">
          <h3>GameTechStore</h3>
          <p>© 2026 GameTechStore</p>
          <p>Todos los derechos reservados.</p>
        </div>

      </div>

    </footer>
  );
}

export default Footer;