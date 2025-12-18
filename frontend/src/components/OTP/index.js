import { useState, useContext, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { AuthContext } from "../../context/AuthContext";

export default function OTP() {
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  // Read ONCE, never changes
  const tempUserRef = useRef(JSON.parse(localStorage.getItem("tempUser")));

  // Guard OTP page (runs ONLY once)
  useEffect(() => {
    if (!tempUserRef.current) {
      navigate("/");
    }
  }, [navigate]);

  const verifyOTP = () => {
    if (otp !== tempUserRef.current.otp) {
      toast.error("Invalid OTP");
      return;
    }

    // Login first
    login(tempUserRef.current);
    toast.success("Login successful");

    // Navigate FIRST
    navigate("/dashboard");

    // Cleanup AFTER navigation
    setTimeout(() => {
      localStorage.removeItem("tempUser");
    }, 0);
  };

  return (
    <div className="auth-box">
      <h2>Enter OTP</h2>
      <input
        placeholder="OTP"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
      />
      <button onClick={verifyOTP}>Verify</button>
    </div>
  );
}
