import { Link } from "react-router-dom";

function SignUpPage() {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1>Sign Up</h1>

        <input
          type="text"
          placeholder="User ID"
          style={styles.input}
        />

        <input
          type="email"
          placeholder="Email"
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Password"
          style={styles.input}
        />

        <button style={styles.button}>
          Sign Up
        </button>

        <p>
          Already have an account?{" "}
          <Link to="/signin">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f5f6f8",
  },

  card: {
    width: "350px",
    padding: "30px",
    background: "white",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },

  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "12px",
  },

  button: {
    width: "100%",
    padding: "12px",
    background: "#16a34a",
    color: "white",
    border: "none",
    borderRadius: "6px",
  },
};

export default SignUpPage;