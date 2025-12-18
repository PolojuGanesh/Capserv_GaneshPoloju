import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { getUsers } from "../../utils/storage";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    const users = getUsers();

    const user = users.find(
      (u) => u.email === email.trim() && u.password === password.trim()
    );

    if (!user) {
      toast.error("Invalid email or password");
      return;
    }

    // REQUIRED for OTP access
    localStorage.setItem("tempUser", JSON.stringify(user));
    toast.success("OTP sent successfully");
    navigate("/otp");
  };

  return (
    <div className="auth-box">
      <h2>Login</h2>
      <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleLogin}>Login</button>

      <p style={{ marginTop: "12px", textAlign: "center" }}>
        Don’t have an account? <Link to="/signup">Signup</Link>
      </p>
    </div>
  );
}
