import React, { useState } from 'react';
import { TiDeleteOutline } from "react-icons/ti";
import { FaMagnifyingGlass } from "react-icons/fa6";

export default function AdminHeader() {
  const [searchTerm, setSearchTerm] =useState("");

  const handleSearch = (e) => {
      e.preventDefault();
      console.log("Aranan kelime:", searchTerm);
      // Burada arama sonuçları sayfasına yönlendirme yapabilirsin
  };


  return (
    <div className='headerContainer'>
        <header className="main-header">
            <div className="header-logo">Candy</div>

            <form className="search-form" onSubmit={handleSearch}>
                <div className="search-input-container">
                
                <span className="search-icon-inside">
                    <FaMagnifyingGlass />
                </span>

                <input 
                    type="text" 
                    placeholder="Ürün ara..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />

                
                {searchTerm && (
                    <span className="clear-icon" onClick={() => setSearchTerm("")}>
                    <TiDeleteOutline />
                    </span>
                )}
                </div>
                
                <button type="submit" className="search-button">
                Ara
                </button>
            </form>

            <div className="header-right">
                
                <span>Profil*</span>
            </div>
        </header>
    </div>
  )
}
