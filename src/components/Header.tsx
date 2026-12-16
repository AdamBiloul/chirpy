import "./Header.css";

interface HeaderProps {
  followingCount: number;
  username: string;
  onLogout: () => void;
}

export function Header({ followingCount, username, onLogout }: HeaderProps) {
  return (
    <header className="header">
      <h1 className="header__title">Chirpy</h1>

      <p className="header__tagline">
        Partagez vos idées, connectez vos passions.
      </p>

      <p className="header__tagline" aria-live="polite">
        Vous suivez {followingCount} compte{followingCount !== 1 ? "s" : ""}
      </p>
      <span className="header__account">@{username}</span>
      <button type="button" className="btn btn--outline btn--sm" onClick={onLogout}>
        Déconnexion
      </button>
    </header>
  );
}
