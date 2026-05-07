import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>

      <Link to="/">Todos</Link>
      <Link to="/marvel">Marvel</Link>
      <Link to="/dc">DC</Link>

    </nav>
  );
}

export default Navbar;