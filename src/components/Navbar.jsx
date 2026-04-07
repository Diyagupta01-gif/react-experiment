import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: "10px", background: "#282c34" }}>
      <Link to="/" style={{ color: "white", marginRight: "10px" }}>
        Home
      </Link>

      <Link to="/about" style={{ color: "white" }}>
        About
      </Link>
    </nav>
  );
}