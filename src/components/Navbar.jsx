import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import skaLogo from "../assets/skaLogo.png";
import geoFlag from "../assets/geoFlag.png";
import gbFlag from "../assets/gbFlag.png";
import defaultAvatar from "../assets/defaultAvatar.png";

const Navbar = ({ user, setUser }) => {
  const navigate = useNavigate();
  const [lang, setLang] = useState("ge");
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("userInfo");
    setUser(null);
    navigate("/");
  };

  const toggleLang = () => setLang((prev) => (prev === "ge" ? "en" : "ge"));

  const getUserImage = () => {
    if (!user?.imageUrl) return defaultAvatar;
    if (user.imageUrl.startsWith("http")) return user.imageUrl;
    return `https://ska-backend.vercel.app/${user.imageUrl.replace(/^\/+/, "")}`;
  };

  return (
    <>
      {/* NAVBAR */}
      <nav className="border-gray-200 dark:bg-gray-900 relative">
        <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-1 lg:p-4">
          {/* LOGO */}
          <Link to="/" className="flex items-center space-x-3">
            <img src={skaLogo} className="h-20" alt="SKa Logo" />
            {/* <span className="self-center text-2xl font-semibold dark:text-white">
              SKa
            </span> */}
          </Link>

          {/* RIGHT SIDE */}
          <div className="flex items-center md:order-2 space-x-3">
            {/* 🌐 Language */}
            <button
              onClick={toggleLang}
              className="focus:outline-none focus:ring-2 focus:ring-gray-300 rounded-full"
            >
              <img
                src={lang === "ge" ? geoFlag : gbFlag}
                alt="Language Flag"
                className="w-8 h-8 rounded-full border"
              />
            </button>

            {/* 👤 User menu */}
            {user ? (
              <>
                <button
                  type="button"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex text-sm bg-gray-800 rounded-full focus:ring-4 focus:ring-gray-300 dark:focus:ring-gray-600"
                >
                  <img
                    className="w-8 h-8 rounded-full object-cover"
                    src={getUserImage()}
                    alt={`${user.firstName || "User"} avatar`}
                  />
                </button>

                {dropdownOpen && (
                  <div className="absolute top-14 right-6 z-50 text-base list-none bg-white divide-y divide-gray-100 rounded-lg shadow dark:bg-gray-700 dark:divide-gray-600">
                    <div className="px-4 py-3">
                      <span className="block text-sm text-gray-900 dark:text-white">
                        {user.firstName} {user.lastName}
                      </span>
                      <span className="block text-sm text-gray-500 truncate dark:text-gray-400">
                        {user.email}
                      </span>
                    </div>
                    <ul className="py-2">
                      <li>
                        <Link
                          to="/profile"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200"
                          onClick={() => setDropdownOpen(false)}
                        >
                          Profile
                        </Link>
                      </li>
                      <li>
                        <button
                          onClick={handleLogout}
                          className="w-full text-left block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200"
                        >
                          Sign out
                        </button>
                      </li>
                    </ul>
                  </div>
                )}
              </>
            ) : (
              <div className="flex gap-3">
                <Link to="/login" className="hover:text-amber-200">
                  Login
                </Link>
                <Link to="/register" className="hover:text-amber-200">
                  Register
                </Link>
              </div>
            )}

            {/* 📱 Mobile toggle */}
            <button
              onClick={() => setMenuOpen(true)}
              type="button"
              className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100"
            >
              <svg
                className="w-5 h-5"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 17 14"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M1 1h15M1 7h15M1 13h15"
                />
              </svg>
            </button>
          </div>

          {/* DESKTOP NAV */}
          <div className="hidden md:flex space-x-8">
            <Link to="/" className="hover:text-amber-200 text-white">
              {lang === "ge" ? "მთავარი" : "Home"}
            </Link>
            {/* <Link to="/about" className="hover:text-amber-200 text-white">
              {lang === "ge" ? "ჩვენ შესახებ" : "About"}
            </Link> */}
            <Link to="/events" className="hover:text-amber-200 text-white">
              {lang === "ge" ? "ღონისძიებები" : "Events"}
            </Link>
            <Link to="/contact" className="hover:text-amber-200 text-white">
              {lang === "ge" ? "კონტაქტი" : "Contact"}
            </Link>
          </div>
        </div>
      </nav>

      {/* 🟦 OFFCANVAS MOBILE MENU */}
      <div
        className={`fixed inset-0 z-40 transition-opacity duration-300 ${
          menuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        {/* BACKDROP */}
        <div
          onClick={() => setMenuOpen(false)}
          className={`absolute inset-0 bg-black bg-opacity-50 transition-opacity duration-300 ${
            menuOpen ? "opacity-25" : "opacity-0"
          }`}
        ></div>

        {/* SLIDE PANEL */}
        <div
          className={`absolute top-0 right-0 w-3/4 max-w-xs h-full bg-white dark:bg-gray-900 shadow-lg transform transition-transform duration-500 ease-in-out ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex justify-between items-center p-4 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold dark:text-white">Menu</h2>
            <button
              onClick={() => setMenuOpen(false)}
              className="text-gray-500 hover:text-gray-800 dark:hover:text-white"
            >
              ✕
            </button>
          </div>

          <ul className="flex flex-col p-4 space-y-4">
            <li>
              <Link
                to="/"
                onClick={() => setMenuOpen(false)}
                className="block py-2 text-gray-800 dark:text-gray-100 hover:text-amber-200"
              >
                {lang === "ge" ? "მთავარი" : "Home"}
              </Link>
            </li>
            {/* <li>
              <Link
                to="/about"
                onClick={() => setMenuOpen(false)}
                className="block py-2 text-gray-800 dark:text-gray-100 hover:text-amber-200"
              >
                {lang === "ge" ? "ჩვენ შესახებ" : "About"}
              </Link>
            </li> */}
            <li>
              <Link
                to="/events"
                onClick={() => setMenuOpen(false)}
                className="block py-2 text-gray-800 dark:text-gray-100 hover:text-amber-200"
              >
                {lang === "ge" ? "ღონისძიებები" : "Events"}
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="block py-2 text-gray-800 dark:text-gray-100 hover:text-amber-200"
              >
                {lang === "ge" ? "კონტაქტი" : "Contact"}
              </Link>
            </li>
            {user ? (
              <>
                <li>
                  <Link
                    to="/profile"
                    onClick={() => setMenuOpen(false)}
                    className="block py-2 text-gray-800 dark:text-gray-100 hover:text-amber-200"
                  >
                    Profile
                  </Link>
                </li>
                <li>
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      handleLogout();
                    }}
                    className="w-full text-left py-2 text-fuchsia-400"
                  >
                    Sign out
                  </button>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link
                    to="/login"
                    onClick={() => setMenuOpen(false)}
                    className="block py-2 text-gray-800 dark:text-gray-100 hover:text-amber-200"
                  >
                    Login
                  </Link>
                </li>
                <li>
                  <Link
                    to="/register"
                    onClick={() => setMenuOpen(false)}
                    className="block py-2 text-gray-800 dark:text-gray-100 hover:text-amber-200"
                  >
                    Register
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </>
  );
};

export default Navbar;
