import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signUp } from "../api/authApi";

function SignUpPage() {
  const navigate = useNavigate();

  const [userId, setUserId] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignUp = async () => {
    try {
      const result = await signUp({
        user_id: userId,
        email,
        password,
      });

      alert(result.message);

      if (result.statusCode === 201) {
        navigate("/signin");
      }
    } catch (error) {
      console.error(error);
      alert(
        error.response?.data?.message ||
          "회원가입 중 오류가 발생했습니다."
      );
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1>Sign Up</h1>

        <input
          type="text"
          placeholder="User ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          style={styles.input}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />

        <button onClick={handleSignUp} style={styles.button}>
          Sign Up
        </button>

        <p>
          Already have an account?{" "}
          <Link to="/signin">Sign In</Link>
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