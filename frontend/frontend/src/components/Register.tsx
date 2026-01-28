import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../Api/axios";


const Register = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const [error, setError] = useState("");

  const handleRegister = async () => {
    try {
      await api.post("/principal/register", { email, password, role });
      setError("");
      navigate("/"); // go to login after register
    } catch (err) {
      setError("Registration failed");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Register</h2>

        {error && <div className="login-error">{error}</div>}

        <input
          className="login-input"
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="login-input"
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <div style={{ marginBottom: "15px" }} className="role-group">
          <label>
            <input
              type="radio"
              value="principal"
              checked={role === "principal"}
              onChange={(e) => setRole(e.target.value)}
            />
            Principal
          </label>

          <label style={{ marginLeft: "10px" }}>
            <input
              type="radio"
              value="teacher"
              checked={role === "teacher"}
              onChange={(e) => setRole(e.target.value)}
            />
            Teacher
          </label>

          <label style={{ marginLeft: "10px" }}>
            <input
              type="radio"
              value="student"
              checked={role === "student"}
              onChange={(e) => setRole(e.target.value)}
            />
            Student
          </label>
        </div>

        <button className="login-button" onClick={handleRegister}>
          Register
        </button>

        <div style={{ marginTop: "10px", textAlign: "center" }}>
          <Link to="/">Already have an account? Login</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
