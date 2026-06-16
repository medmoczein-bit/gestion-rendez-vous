import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">Gestion des Rendez-vous</Link>
        <ul className="navbar-menu">
          <li><Link to="/">Liste des rendez-vous</Link></li>
          <li><Link to="/add">Nouveau rendez-vous</Link></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
