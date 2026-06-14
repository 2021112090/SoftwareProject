import { Link, useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();
  const currentUserId = localStorage.getItem("userId") || "user123";

  const handleSignOut = () => {
    localStorage.removeItem("userId");
    navigate("/signin");
  };

  return (
    <header style={styles.header}>
      <Link to="/home" style={styles.logo}>Photo Gallery</Link>

      <nav style={styles.nav}>
        <Link to="/home">Home</Link>
        <Link to="/upload">Upload</Link>
        <Link to="/inbox">Inbox</Link>
        <span style={styles.user}>{currentUserId}</span>
        <button onClick={handleSignOut} style={styles.button}>Sign Out</button>
      </nav>
    </header>
  );
}

const styles = {
  header: {
    height: "64px",
    padding: "0 40px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    background: "white",
    borderBottom: "1px solid #ddd",
  },
  logo: {
    fontSize: "24px",
    fontWeight: "bold",
  },
  nav: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
  },
  user: {
    color: "#666",
  },
  button: {
    padding: "8px 12px",
    border: "none",
    borderRadius: "6px",
    background: "#ef4444",
    color: "white",
  },
};

export default Header;