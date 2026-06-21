import {Link} from "react-router-dom";

import "../styles/NotFound.css";

function NotFound() {
  return (
    <div className="notfound-container">

      <div className="notfound-card">

        <h1 className="error-code">
          404
        </h1>

        <h2 className="error-title">
          Page not found
        </h2>

        <p className="error-text">
          The page you're looking for doesn't exist.
        </p>

        <Link
          className="back-home-btn"
          to="/"
        >
          Back to dashboard
        </Link>

      </div>

    </div>
  );
}

export default NotFound;