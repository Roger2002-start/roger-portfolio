
import React, { useState } from "react";

function Navbar() {
  const [showLogin, setShowLogin] = useState(false);
  const [formType, setFormType] = useState("");
  const [isLight, setIsLight] = useState(false);

  const toggleTheme = () => {
    const newTheme = !isLight;
    setIsLight(newTheme);
    document.body.classList.toggle("light-mode", newTheme);
  };

  const openForm = (type) => {
    setShowLogin(false);
    setFormType(type);
  };

  const closeForm = () => {
    setFormType("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formType === "login") {
      sessionStorage.setItem("rogerLoggedIn", "true");
      window.location.href = "/dashboard";
    } else {
      alert("Signup received! Backend connection is required.");
      closeForm();
    }
  };

  return (
    <>
      <nav className="navbar">
        <h2 className="logo">N.R<span>.</span></h2>

        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>

          <li>
            <button
              className="nav-button blogger-btn"
              onClick={() => {
                window.location.href = "/blogger";
              }}
            >
              Blogger
            </button>
          </li>

          <li className="login-container">
            <button
              className="nav-button"
              onClick={() => setShowLogin(!showLogin)}
            >
              Login ▼
            </button>

            {showLogin && (
              <div className="login-dropdown">
                <button onClick={() => openForm("login")}>
                  Login
                </button>

                <button onClick={() => openForm("signup")}>
                  Signup
                </button>
              </div>
            )}
          </li>

          <li>
            <button
              className="theme-toggle"
              onClick={toggleTheme}
            >
              {isLight ? "🌙 Dark" : "☀️ Light"}
            </button>
          </li>
        </ul>
      </nav>

      {formType && (
        <div className="auth-overlay" onClick={closeForm}>
          <div
            className="auth-box"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="close-auth" onClick={closeForm}>
              ×
            </button>

            <h2>
              {formType === "login"
                ? "Welcome Back!"
                : "Create Account"}
            </h2>

            <p>
              {formType === "login"
                ? "Login to your account"
                : "Signup for a new account"}
            </p>

            <form onSubmit={handleSubmit}>
              {formType === "signup" && (
                <input
                  type="text"
                  placeholder="Full Name"
                  required
                />
              )}

              <input
                type="email"
                placeholder="Email Address"
                required
              />

              <input
                type="password"
                placeholder="Password"
                required
              />

              {formType === "signup" && (
                <input
                  type="password"
                  placeholder="Confirm Password"
                  required
                />
              )}

              <button type="submit" className="auth-submit">
                {formType === "login"
                  ? "Login"
                  : "Create Account"}
              </button>
            </form>

            <p className="switch-auth">
              {formType === "login"
                ? "Don't have an account?"
                : "Already have an account?"}

              <button
                onClick={() =>
                  setFormType(
                    formType === "login" ? "signup" : "login"
                  )
                }
              >
                {formType === "login" ? "Signup" : "Login"}
              </button>
            </p>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
