import { Link, useLocation } from "react-router-dom";
import logo from "../../images/logo.png";

function Header({ email, loggedIn, onSignOut }) {
  const { pathname } = useLocation();

  // Para visitantes: en /signin se ofrece registrarse, en /signup iniciar sesión.
  const authLink =
    pathname === "/signin"
      ? { to: "/signup", text: "Regístrate" }
      : { to: "/signin", text: "Iniciar sesión" };

  return (
    <header className="header">
      <img src={logo} alt="Logo Around The U.S." className="header__logo" />
      {loggedIn ? (
        <div className="header__session">
          <p className="header__email">{email}</p>
          <button
            type="button"
            className="header__signout"
            onClick={onSignOut}
          >
            Cerrar sesión
          </button>
        </div>
      ) : (
        <Link to={authLink.to} className="header__link">
          {authLink.text}
        </Link>
      )}
    </header>
  );
}

export default Header;
