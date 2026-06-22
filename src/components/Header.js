import { Link } from "react-router-dom";

const headerStyle = {
  backgroundColor: "#282c34",
  padding: "15px 30px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  color: "white"
};

const navStyle = {
  display: "flex",
  gap: "20px"
};

const linkStyle = {
  color: "#61dafb",
  textDecoration: "none",
  fontSize: "1.1rem",
  fontWeight: "500"
};

const logoStyle = {
  fontSize: "1.5rem",
  fontWeight: "bold",
  color: "#61dafb"
};

function Header() {
  return (
    <header style={headerStyle}>
      <div style={logoStyle}>React App</div>
      <nav style={navStyle}>
        <Link to="/" style={linkStyle}>Home</Link>
        <Link to="/about" style={linkStyle}>About</Link>
      </nav>
    </header>
  );
}

export default Header;
