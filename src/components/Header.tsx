import { NavLink } from "react-router";
import { useAuth } from "../context/AuthContext";
import "./Header.css";

export function Header() {
  const { user, logout } = useAuth();
  return (
    <header className="header">
      <NavLink to="/feed" className="header__logo" aria-label="Chirpy, accueil">C</NavLink>
      <h1 className="header__title">Chirpy</h1>
      <p className="header__tagline">Partagez vos idées, connectez vos passions.</p>
      <nav className="header__nav">
        {user ? (
          <>
            <NavLink to={`/profile/${user.username}`}>@{user.username}</NavLink>
            <button type="button" className="btn btn--outline btn--sm" onClick={logout}>
              Déconnexion
            </button>
          </>
        ) : (
          <NavLink to="/login">Connexion</NavLink>
        )}
      </nav>
    </header>
  );
}
