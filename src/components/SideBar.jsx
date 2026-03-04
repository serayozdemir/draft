import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const location = useLocation();

  const menuItems = [
    { title: 'Dashboard', path: '/', icon: '📊' },
    { title: 'Products', path: '/products', icon: '📦' },
    { title: 'About Us', path: '/about', icon: 'ℹ️' },
  ];

  return (
    <aside className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
      <div className="sidebar-header">
        <h2 className="sidebar-logo">{isOpen ? 'Candy' : ' C '}</h2>
        <button className="sidebar-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? ' ❮ ' : ' ❯ '}
        </button>
      </div>

        <nav className="sidebar-nav">
            {menuItems.map((item, index) => (
            <Link 
                to={item.path} 
                key={index} 
                className={`sidebar-link ${location.pathname === item.path ? 'active' : ''}`}
                data-tooltip={item.title} // Tooltip metni burada
            >
                <span className="sidebar-icon">{item.icon}</span>
                <span className="sidebar-text">{item.title}</span>
            </Link>
            ))}
        </nav>
    </aside>
  );
}