import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { RiHome2Line } from "react-icons/ri";
import { BsArrowBarUp, BsArrowBarDown } from "react-icons/bs";
import { CiShop } from "react-icons/ci";
import { PiUserListLight } from "react-icons/pi";



export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const location = useLocation();
  const [isProductsOpen, setIsProductsOpen] = useState(false);

  return (
    <aside className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
      <div className="sidebar-header">
        <h2 className="sidebar-logo">{isOpen ? 'Candy' : ' C '}</h2>
        <button className="sidebar-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <IoIosArrowBack /> : <IoIosArrowForward />}
        </button>
      </div>

      <nav className="sidebar-nav">
        
        <Link to="/" className={`sidebar-link ${location.pathname === '/' ? 'active' : ''}`}>
          <RiHome2Line />
          <span className="sidebar-text">Dashboard</span>
        </Link>

        
        <div className={`dropdown-container ${isProductsOpen ? 'expanded' : ''}`}>
          <div 
            className="sidebar-link dropdown-trigger" 
            // Tıklandığında: Eğer sidebar kapalıysa önce onu aç, sonra dropdown'u aç
            onClick={() => {
              if (!isOpen) setIsOpen(true); 
              setIsProductsOpen(!isProductsOpen);
            }}
          >
            <div className="link-content">
              <CiShop />
              {/* Sadece Sidebar tamamen açıkken metni göster */}
              {isOpen && <span className="sidebar-text">Products</span>}
            </div>

            {/* KRİTİK NOKTA: Sadece Sidebar AÇIKSA ok işaretini göster */}
            {isOpen && (
              <span className="arrow">
                {isProductsOpen ? <BsArrowBarUp /> : <BsArrowBarDown />}
              </span>
            )}
          </div>

          {/* Alt menü: Hem Sidebar açık olmalı hem de dropdown tıklanmış olmalı */}
          {isOpen && isProductsOpen && (
            <div className="sidebar-submenu">
              <Link to="/products" className="submenu-link">List Products</Link>
              <Link to="/add-product" className="submenu-link">Add Product</Link>
            </div>
          )}
        </div>

        
        <Link to="/about" className={`sidebar-link ${location.pathname === '/about' ? 'active' : ''}`}>
          <PiUserListLight />
          <span className="sidebar-text">About Us</span>
        </Link>
      </nav>
    </aside>
  );
}