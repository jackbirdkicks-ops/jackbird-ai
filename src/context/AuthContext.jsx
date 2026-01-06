import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("jackbird_login") === "true"
  );
  const [otpSent, setOtpSent] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [timer, setTimer] = useState(0);

  const isValidInput = (val) => {
    const isMobile = /^\d{10}$/.test(val);
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
    return isMobile || isEmail;
  };

  const sendOtp = (value) => {
    if (!isValidInput(value)) {
      return {
        ok: false,
        message: "Enter valid email or 10 digit mobile number",
      };
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    console.log("OTP (demo):", otp);

    setGeneratedOtp(otp);
    setOtpSent(true);
    setTimer(30);

    const interval = setInterval(() => {
      setTimer((t) => {
        if (t <= 1) {
          clearInterval(interval);
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return { ok: true };
  };

  const verifyOtp = (otp) => {
    if (otp === generatedOtp) {
      setIsLoggedIn(true);
      localStorage.setItem("jackbird_login", "true");
      setOtpSent(false);
      setGeneratedOtp("");
      setTimer(0);
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem("jackbird_login");
  };

  return (
    <AuthContext.Provider
      value={{ isLoggedIn, otpSent, timer, sendOtp, verifyOtp, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
