import { useState } from "react";
import { toast } from "react-toastify";
import { getUsers } from "../../utils/storage";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const [form, setForm] = useState({});
  const navigate = useNavigate();

  const handleSignup = () => {
    const { name, email, password, phone, city } = form;

    if (!name || !email || !password || !phone || !city) {
      toast.error("All fields required");
      return;
    }

    const users = getUsers();
    if (users.find((u) => u.email === email)) {
      toast.error("Email already exists");
      return;
    }

    users.push({
      id: Date.now(),
      ...form,
      otp: "111222",
    });

    localStorage.setItem("users", JSON.stringify(users));
    toast.success("Signup successful");
    navigate("/");
  };

  return (
    <div className="auth-box">
      <h2>Signup</h2>
      {["name", "email", "password", "phone", "city"].map((f) => (
        <input
          key={f}
          placeholder={f}
          onChange={(e) => setForm({ ...form, [f]: e.target.value })}
        />
      ))}
      <button onClick={handleSignup}>Signup</button>

      <p style={{ marginTop: "12px", textAlign: "center" }}>
        Already have an account? <Link to="/">Login</Link>
      </p>
    </div>
  );
}
