import Cookies from "js-cookie";
import {Link, useNavigate} from "react-router-dom";

import "../styles/Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const onLogout = () => {
    Cookies.remove("jwt_token");

    navigate("/login");
  };

  return (
    <nav className="navbar">

      <Link
        className="navbar-logo"
        to="/"
        aria-label="Go to dashboard home"
      >
        Go Business
      </Link>

      <div className="navbar-links">

        <Link
          className="navbar-home"
          to="/"
          aria-label="Primary"
        >
          Home
        </Link>

        <button
          className="logout-btn"
          onClick={onLogout}
        >
          Log out
        </button>

      </div>

    </nav>
  );
}

export default Navbar;