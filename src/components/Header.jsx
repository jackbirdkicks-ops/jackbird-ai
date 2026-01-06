import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import LoginPopup from "./LoginPopup";
import SearchBar from "./SearchBar";

export default function Header() {
  const [showLogin, setShowLogin] = useState(false);
  const [user, setUser] = useState("");
  const [showHi, setShowHi] = useState(false);

  // ▶ Auto show popup on first load if not logged in
  useEffect(() => {
    if (!user) setShowLogin(true);
  }, []);

  // ▶ Show 👋 Hi for 30s after login
  useEffect(() => {
    if (user) {
      setShowHi(true);
      const t = setTimeout(() => setShowHi(false), 30000);
      return () => clearTimeout(t);
    }
  }, [user]);

  return (
    <>
      <div className="w-full bg-[#2874f0]">
        <div className="max-w-[1248px] mx-auto flex items-center gap-6 px-4 py-3">
          
          {/* LOGO */}
          <Link
            to="/"
            className="flex items-center gap-2 cursor-pointer min-w-[170px]"
          >
            <img
              src="/jackbird.png"
              alt="Jackbird Logo"
              className="h-[36px]"
            />
            <div className="flex flex-col leading-none">
              <span className="text-white text-[22px] font-bold">
                JACKBIRD
              </span>
              <div className="flex items-center gap-1 text-[11px] italic text-white">
                <span>Explore</span>
                <span className="text-yellow-300 font-semibold">
                  Plus
                </span>
                <span className="text-yellow-300">✦</span>
              </div>
            </div>
          </Link>

          {/* 🔍 SEARCH BAR */}
          <div className="flex-1">
            <SearchBar
              onResults={(results) => {
                // abhi sirf safe test
                console.log("Search results:", results);
              }}
            />
          </div>

          {/* RIGHT MENU */}
          <div className="flex items-center gap-8 text-white text-sm font-medium">
            
            {/* LOGIN / USER */}
            <div className="relative">
              <div
                onClick={() => !user && setShowLogin(true)}
                title={user || "Login to Jackbird"}
                className="flex items-center gap-2 bg-white text-[#2874f0] px-5 py-1.5 rounded cursor-pointer font-medium max-w-[220px] truncate"
              >
                {user ? (
                  <>
                    {showHi && (
                      <span className="whitespace-nowrap">
                        👋 Hi
                      </span>
                    )}
                    <span className="truncate">
                      {user.length > 15
                        ? user.slice(0, 15) + "..."
                        : user}
                    </span>
                  </>
                ) : (
                  "Login"
                )}
              </div>
            </div>

            {/* CART */}
            <Link
              to="/cart"
              className="flex items-center gap-1 cursor-pointer"
            >
              <span>🛒</span>
              <span>Cart</span>
            </Link>

            <span className="cursor-pointer">
              Become a Seller
            </span>
          </div>
        </div>
      </div>

      {/* 🔵 LOGIN POPUP */}
      {showLogin && (
        <LoginPopup
          onClose={() => setShowLogin(false)}
          onLoginSuccess={(val) => {
            setUser(val); // name / email / number
            setShowLogin(false);
          }}
        />
      )}
    </>
  );
}
