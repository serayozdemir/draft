import React from 'react'

export default function Navbar() {
  return (
    <div className='navbar-container'>
        <nav className="navbar">
            <div className="navbar-logo">
                <span className="logo-text">aluminyum.</span>
                <span className="logo-subtext">getaluminyum.com</span>
            </div>

            {/* Orta Menü Linkleri */}
            <ul className="navbar-menu">
                <li><a href="/" className="active">Shop</a></li>
                <li><a href="/about">About</a></li>
                <li><a href="/contact">Contact</a></li>
            </ul>
        </nav>
    </div>
  )
}
