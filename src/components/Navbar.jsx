import React from "react";
function Navbar({ dark, setDark }) {
  return (
    <header>
      <h1>📚 O'quvchilar Ma'lumotlari</h1>
      <div className="theme-switch" onClick={() => setDark(!dark)}>
        <span className="icon sun">☀️</span>
        <span className="icon moon">🌙</span>
        <div
          className="switch-ball"
          style={{ left: dark ? "46px" : "3px" }}
        ></div>
      </div>
    </header>
  );
}
export default Navbar;