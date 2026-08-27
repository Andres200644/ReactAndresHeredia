import { Link } from "react-router-dom";
import ItemListContainer from "../components/ItemListContainer";

function Home() {
  return (
    <main>

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">

          <span className="hero-tag">
            GAMETECHSTORE
          </span>

          <h1>
            Tecnología para
            <span> verdaderos gamers</span>
          </h1>

          <p>
            Encuentra componentes para PC, consolas,
            videojuegos y accesorios para llevar
            tu experiencia gaming al siguiente nivel.
          </p>

          <div className="hero-buttons">

            <Link
              to="/catalogo"
              className="btn-primary"
            >
              Ver catálogo
            </Link>

            <Link
              to="/categoria/componentes"
              className="btn-secondary"
            >
              Componentes PC
            </Link>

          </div>

        </div>
      </section>

      {/* CATEGORÍAS */}
      <section className="categories-section">

        <div className="section-header">
          <span className="section-tag">
            EXPLORA
          </span>

          <h2>
            Encuentra lo que necesitas
          </h2>

          <p>
            Tenemos todo para construir tu setup ideal.
          </p>
        </div>

        <div className="categories-grid">

          <Link
            to="/categoria/componentes"
            className="category-card"
          >
            <div className="category-icon">
              🖥️
            </div>

            <h3>
              Componentes PC
            </h3>

            <p>
              Procesadores, tarjetas gráficas,
              RAM, almacenamiento y más.
            </p>

            <span>
              Ver productos →
            </span>
          </Link>

          <Link
            to="/categoria/consolas"
            className="category-card"
          >
            <div className="category-icon">
              🎮
            </div>

            <h3>
              Consolas
            </h3>

            <p>
              PlayStation, Xbox, Nintendo
              y accesorios.
            </p>

            <span>
              Ver productos →
            </span>
          </Link>

          <Link
            to="/categoria/videojuegos"
            className="category-card"
          >
            <div className="category-icon">
              🕹️
            </div>

            <h3>
              Videojuegos
            </h3>

            <p>
              Los mejores juegos para
              tus plataformas favoritas.
            </p>

            <span>
              Ver productos →
            </span>
          </Link>

        </div>

      </section>

      {/* PRODUCTOS */}
      <section className="home-products">

        <div className="section-header">

          <span className="section-tag">
            DESTACADOS
          </span>

          <h2>
            Productos destacados
          </h2>

          <p>
            Descubre algunos de nuestros productos.
          </p>

        </div>

        <ItemListContainer />

      </section>

    </main>
  );
}

export default Home;