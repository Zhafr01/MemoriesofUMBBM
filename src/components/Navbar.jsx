import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <NavLink to="/" className="nav-brand">Tlogosari '26</NavLink>
      <div className="nav-links">
        <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          Home
        </NavLink>
        <NavLink to="/kelompok-1" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          Kelompok 1
        </NavLink>
        <NavLink to="/kelompok-2" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          Kelompok 2
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
