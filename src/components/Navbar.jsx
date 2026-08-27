import { Link, NavLink } from "react-router-dom";
import CartWidget from "./CartWidget";

function NavBar() {
  return (
    <header className="navbar">
      <div className="navbar-container">

        <Link to="/" className="logo">
          <span>Game</span>TechStore
        </Link>

        <nav className="nav-links">
          <NavLink to="/">Inicio</NavLink>
          <NavLink to="/catalogo">Catálogo</NavLink>
          <NavLink to="/categoria/componentes">Componentes PC</NavLink>
          <NavLink to="/categoria/consolas">Consolas</NavLink>
          <NavLink to="/categoria/videojuegos">Videojuegos</NavLink>
        </nav>

        <div className="navbar-actions">
          <CartWidget />
        </div>

      </div>
    </header>
  );
}

export default NavBar;