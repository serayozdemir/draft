import React from 'react';
import { NavLink, Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <div className='navbar-container'>
        <nav className="navbar">
            <Link to="/" className="navbar-logo">
                <span className="logo-text">Candy.</span>
                <span className="logo-subtext">getacandy.com</span>
            </Link>

            {/* Orta Menü Linkleri */}
            <ul className="navbar-menu">
                <li>
                    <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>
                    Home
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/products" className={({ isActive }) => isActive ? "active" : ""}>
                    Products
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/about" className={({ isActive }) => isActive ? "active" : ""}>
                    About
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/contacts" className={({ isActive }) => isActive ? "active" : ""}>
                    Contacts
                    </NavLink>
                </li>
                
            </ul>
        </nav>
    </div>
  )
}
