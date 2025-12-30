import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { useState } from "react";
import loginImage from "../assets/school boy.jpg";

export default function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login, loginWithGoogle } = useAuth();

  const handleLogin = (role: "USER" | "ADMIN") => {
    if (!username || !password) {
      setError("Username and Password are required");
      return;
    }

    setError("");
    setLoading(true);

    setTimeout(() => {
      login(username, role);

      if (role === "ADMIN") {
        navigate("/admin");
      } else {
        navigate("/user");
      }
    }, 1000);
  };

  return (
    <div className="login-page">
      <div className="login-card">
        {/* ------------------------------Left side form------------------------- */}
        <div
          className="login-image"
          style={{ backgroundImage: `url(${loginImage})` }}
        >
          <div className="login-image-content">
            <h2>Welcome to Hexad Library</h2>
            <p>Manage books, borrowing, and inventory easily</p>
          </div>
        </div>
        {/* ------------------------------Right side form------------------------- */}
        <div className="login-form">
          <h1>Login</h1>
          <p>Please enter your credentials</p>

          {error && <div className="error">{error}</div>}

          <label>Username</label>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter username"
          />

          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
          />

          <div className="login-actions">
            <label>
              <input type="checkbox" /> Remember me
            </label>
            <span>Forgot Password?</span>
          </div>

          <button
            className="login-btn login-user"
            disabled={loading}
            onClick={() => handleLogin("USER")}
          >
            {loading ? "Logging in..." : "Login as User"}
          </button>

          <button
            className="login-btn login-admin"
            disabled={loading}
            onClick={() => handleLogin("ADMIN")}
          >
            {loading ? "Logging in..." : "Login as Admin"}
          </button>
          <button
            className="login-btn login-google"
            onClick={async () => {
              try {
                await loginWithGoogle();
                navigate("/user");
              } catch {
                alert("Google login failed");
              }
            }}
          >
            Login with Google
          </button>
        </div>
      </div>
    </div>
  );
}
