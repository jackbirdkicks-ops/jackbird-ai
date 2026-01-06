import { useEffect, useRef, useState } from "react";

export default function LoginPopup({ onClose, onLoginSuccess }) {
  const [mode, setMode] = useState("login"); // login | signup | otpLogin | otpSignup
  const [value, setValue] = useState("user@example.com");
  const [otp, setOtp] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const timerRef = useRef(null);
  const otpTimerRef = useRef(null);

  const [resendTimer, setResendTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);

  // ▶ Auto close only when idle
  const startAutoClose = () => {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(onClose, 10000);
  };

  const stopAutoClose = () => {
    clearTimeout(timerRef.current);
  };

  useEffect(() => {
    startAutoClose();
    return () => clearTimeout(timerRef.current);
  }, []);

  // ▶ OTP resend timer
  useEffect(() => {
    if (mode === "otpLogin" || mode === "otpSignup") {
      setCanResend(false);
      setResendTimer(30);
      clearInterval(otpTimerRef.current);

      otpTimerRef.current = setInterval(() => {
        setResendTimer((p) => {
          if (p <= 1) {
            clearInterval(otpTimerRef.current);
            setCanResend(true);
            return 0;
          }
          return p - 1;
        });
      }, 1000);
    }
    return () => clearInterval(otpTimerRef.current);
  }, [mode]);

  const isValidEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  const isValidMobile = (v) => /^[0-9]{10}$/.test(v);

  const handleLoginOtp = () => {
    if (!(isValidEmail(value) || isValidMobile(value))) {
      setError("Enter valid email or 10 digit mobile number");
      return;
    }
    setError("");
    setMode("otpLogin");
  };

  const handleSignupContinue = () => {
    if (!isValidMobile(value)) {
      setError("Enter valid 10 digit mobile number");
      return;
    }
    setError("");
    setMode("otpSignup");
  };

  // ▶ Final verify (send name for signup, id for login)
  const handleVerify = () => {
    if (otp.length !== 6) {
      setError("Enter valid 6 digit OTP");
      return;
    }
    if (mode === "otpSignup" && !name.trim()) {
      setError("Please enter your name");
      return;
    }
    setError("");

    const displayValue = mode === "otpSignup" ? name : value;
    onLoginSuccess && onLoginSuccess(displayValue);
    onClose();
  };

  const handleResend = () => {
    if (!canResend) return;
    setCanResend(false);
    setResendTimer(30);
    setError("OTP resent successfully");
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div
        className="bg-white w-[720px] h-[420px] flex rounded shadow-lg relative overflow-hidden"
        onMouseEnter={stopAutoClose}
        onMouseLeave={startAutoClose}
        onClick={stopAutoClose}
      >
        <button
          onClick={onClose}
          className="absolute top-2 right-3 text-xl text-gray-600"
        >
          ✕
        </button>

        {/* LEFT PANEL */}
        <div className="w-[40%] bg-[#2874f0] text-white p-6 flex flex-col justify-between">
          <div>
            {mode === "signup" || mode === "otpSignup" ? (
              <>
                <h2 className="text-2xl font-semibold mb-3">
                  Looks like you're new here!
                </h2>
                <p className="text-sm">
                  Sign up with your mobile number to get started
                </p>
              </>
            ) : (
              <>
                <h2 className="text-2xl font-semibold mb-3">Login</h2>
                <p className="text-sm">
                  Get access to your Orders, Wishlist and Recommendations
                </p>
              </>
            )}
          </div>
          <div className="flex justify-center">
            <img src="/jackbird.png" alt="Jackbird" className="h-28" />
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="w-[60%] p-8 flex flex-col justify-center">
          {/* LOGIN */}
          {mode === "login" && (
            <>
              <input
                type="text"
                placeholder="Enter Email / Mobile number"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onFocus={stopAutoClose}
                className="border-b outline-none py-2 mb-2"
              />

              {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

              <p className="text-xs text-gray-500 mt-2">
                By continuing, you agree to Jackbird's{" "}
                <a href="/terms" className="text-blue-600 hover:underline">
                  Terms of Use
                </a>{" "}
                and{" "}
                <a href="/privacy" className="text-blue-600 hover:underline">
                  Privacy Policy
                </a>.
              </p>

              <button
                onClick={handleLoginOtp}
                className="bg-[#fb641b] text-white py-3 rounded font-semibold mt-4"
              >
                Request OTP
              </button>

              <p
                onClick={() => {
                  setMode("signup");
                  setValue("");
                  setError("");
                }}
                className="text-sm text-blue-600 mt-6 cursor-pointer"
              >
                New to Jackbird? Create an account
              </p>
            </>
          )}

          {/* SIGNUP */}
          {mode === "signup" && (
            <>
              <input
                type="text"
                placeholder="Enter Mobile number"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onFocus={stopAutoClose}
                className="border-b outline-none py-2 mb-2"
              />

              {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

              <p className="text-xs text-gray-500 mt-2">
                By continuing, you agree to Jackbird's{" "}
                <a href="/terms" className="text-blue-600 hover:underline">
                  Terms of Use
                </a>{" "}
                and{" "}
                <a href="/privacy" className="text-blue-600 hover:underline">
                  Privacy Policy
                </a>.
              </p>

              <button
                onClick={handleSignupContinue}
                className="bg-[#fb641b] text-white py-3 rounded font-semibold mt-4"
              >
                CONTINUE
              </button>

              <p
                onClick={() => {
                  setMode("login");
                  setValue("user@example.com");
                  setError("");
                }}
                className="text-sm text-blue-600 mt-6 cursor-pointer"
              >
                Existing User? Log in
              </p>
            </>
          )}

          {/* OTP LOGIN */}
          {mode === "otpLogin" && (
            <>
              <p className="text-sm mb-2">
                Enter OTP sent to <b>{value}</b>
              </p>

              <input
                type="text"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                onFocus={stopAutoClose}
                className="border-b outline-none py-2 mb-2"
              />

              {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

              <button
                onClick={handleVerify}
                className="bg-[#2874f0] text-white py-3 rounded font-semibold mt-4"
              >
                Verify
              </button>

              <button
                onClick={handleResend}
                disabled={!canResend}
                className={`mt-4 text-sm ${
                  canResend ? "text-blue-600" : "text-gray-400"
                }`}
              >
                {canResend ? "Resend OTP" : `Resend in ${resendTimer}s`}
              </button>
            </>
          )}

          {/* OTP SIGNUP */}
          {mode === "otpSignup" && (
            <>
              <div className="flex justify-between text-sm mb-2">
                <span>
                  Mobile Number <b>+91 {value}</b>
                </span>
                <span
                  onClick={() => {
                    setMode("signup");
                    setOtp("");
                  }}
                  className="text-blue-600 cursor-pointer"
                >
                  Change?
                </span>
              </div>

              <div className="flex justify-between text-sm mb-2">
                <span>OTP sent to Mobile</span>
                <span
                  onClick={handleResend}
                  className={`cursor-pointer ${
                    canResend ? "text-blue-600" : "text-gray-400"
                  }`}
                >
                  {canResend ? "Resend?" : `Resend in ${resendTimer}s`}
                </span>
              </div>

              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onFocus={stopAutoClose}
                className="border-b outline-none py-2 mb-4"
              />

              <input
                type="text"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                onFocus={stopAutoClose}
                className="border-b outline-none py-2 mb-4"
              />

              {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

              <button
                onClick={handleVerify}
                className="bg-[#fb641b] text-white py-3 rounded font-semibold mt-2"
              >
                Signup
              </button>

              <p
                onClick={() => {
                  setMode("login");
                  setValue("user@example.com");
                  setOtp("");
                  setName("");
                  setError("");
                }}
                className="text-sm text-blue-600 mt-6 cursor-pointer"
              >
                Existing User? Log in
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
