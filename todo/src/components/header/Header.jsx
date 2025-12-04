import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Header.css";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="nav">
        <div className="nav__logo">
          <NavLink to="/">
            <div className="logo"></div>
          </NavLink>
          <div className="brand">My ToDo</div>
        </div>

        <button className="nav__toggle" onClick={() => setIsOpen(!isOpen)}>
          ☰
        </button>

        <div className={`nav__menu menu ${isOpen ? "menu--open" : ""}`}>
          <ul className="menu__links">
            <li className="menu__link">
              <NavLink to="/" onClick={() => setIsOpen(false)}>
                Home
              </NavLink>
            </li>
            <li className="menu__link">
              <NavLink to="/registration" onClick={() => setIsOpen(false)}>
                Registration
              </NavLink>
            </li>
            <li className="menu__link">
              <NavLink to="/todo" onClick={() => setIsOpen(false)}>
                Todo
              </NavLink>
            </li>
            <li className="menu__link">
              <NavLink to="/tasks" onClick={() => setIsOpen(false)}>
                Tasks
              </NavLink>
            </li>
          </ul>
        </div>
      </nav>
      {isOpen && (
        <div className="overlay" onClick={() => setIsOpen(false)}></div>
      )}
    </>
  );
}
