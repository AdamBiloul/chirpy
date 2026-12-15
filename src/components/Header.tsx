import "./Header.css";

interface HeaderProps {
  followingCount: number;
}

export function Header({ followingCount }: HeaderProps) {
  return (
    <header className="header">
      <h1 className="header__title">Chirpy</h1>

      <p className="header__tagline">
        Partagez vos idées, connectez vos passions.
      </p>

      <p className="header__tagline" aria-live="polite">
        Vous suivez {followingCount} compte{followingCount !== 1 ? "s" : ""}
      </p>
    </header>
  );
}
