import { useState } from "react";
import api from "../Api/axios";
import '../css/LoginCss.css'
import { Link } from "react-router-dom";


const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleLogin = async () => {
        try {
            const res = await api.post("/auth/login", { email, password });
            console.log(res.data);
            setError("");
        } catch (err) {
            setError("Invalid credentials");
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <h2 className="login-title">Login</h2>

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

                <button className="login-button" onClick={handleLogin}>
                    Login
                </button>
                <div style={{ marginTop: "10px", textAlign: "center" }}>
                    <Link to="/register">Don't have an account? Register</Link>
                </div>
            </div>
        </div>
    );
};

export default Login;
