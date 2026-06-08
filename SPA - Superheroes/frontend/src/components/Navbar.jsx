import React from "react";

import { Link } from "react-router-dom";

function Navbar() {

  return (
    <nav>

      <Link to="/">
        Todos
      </Link>

      <Link to="/marvel">

        <img
          src="/marvel.png"
          alt="Marvel"
          className="marvel-logo"
        />

      </Link>

      <Link to="/dc">

        <img
          src="/dc.png"
          alt="DC"
          className="dc-logo"
        />

      </Link>

    </nav>
  );
}

export default Navbar;