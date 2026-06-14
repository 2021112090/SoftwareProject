import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signIn } from "../api/authApi";

function SignInPage() {
  const navigate = useNavigate();

  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");

  const handleSignIn = async () => {
    try {
      const result = await signIn({
        user_id: userId,
        password,
      });

      alert(result.message);

      if (result.statusCode === 200) {
        localStorage.setItem("userId", userId);
        navigate("/home");
      }
    } catch (error) {
      console.error(error);
      alert(
        error.response?.data?.message ||
          "로그인 중 오류가 발생했습니다."
      );
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1>Photo Gallery</h1>

        <input
          type="text"
          placeholder="User ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />

        <button onClick={handleSignIn} style={styles.button}>
          Sign In
        </button>

        <p>
          Don't have an account?{" "}
          <Link to="/signup">
            Sign Up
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
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "6px",
  },
};

export default SignInPage;