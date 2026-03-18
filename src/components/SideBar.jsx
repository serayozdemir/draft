import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const location = useLocation();
  const [isProductsOpen, setIsProductsOpen] = useState(false);

  return (
<aside className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
      <div className="sidebar-header">
        <h2 className="sidebar-logo">{isOpen ? 'Candy' : ' C '}</h2>
        <button className="sidebar-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? ' ❮ ' : ' ❯ '}
        </button>
      </div>

      <nav className="sidebar-nav">
        
        <Link to="/" className={`sidebar-link ${location.pathname === '/' ? 'active' : ''}`}>
          <span className="sidebar-icon"></span>
          <span className="sidebar-text">Dashboard</span>
        </Link>

        
        <div className={`dropdown-container ${isProductsOpen ? 'expanded' : ''}`}>
          <div 
            className="sidebar-link dropdown-trigger" 
            onClick={() => setIsProductsOpen(!isProductsOpen)} // Tıklanınca aç/kapat
          >
            <div className="link-content">
              <span className="sidebar-icon"></span>
              <span className="sidebar-text">Products</span>
            </div>
            {/* Ok işareti: Açıkken aşağı, kapalıyken yana baksın diye CSS ile döndürebilirsin */}
            <span className="arrow">{isProductsOpen ? '' : ''}</span>
          </div>

          
          {isProductsOpen && isOpen && (
            <div className="sidebar-submenu">
              <Link to="/products" className="submenu-link">List Products</Link>
              <br/>
              <Link to="/add-product" className="submenu-link">Add Product</Link>
            </div>
          )}
        </div>

        
        <Link to="/about" className={`sidebar-link ${location.pathname === '/about' ? 'active' : ''}`}>
          <span className="sidebar-icon"></span>
          <span className="sidebar-text">About Us</span>
        </Link>
      </nav>
    </aside>
  );
}