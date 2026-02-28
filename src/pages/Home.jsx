import React from 'react'
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import aluminyum from "../images/aluminyum.png";

export default function Home() {
  return (
    <div className="home-page">
      <Navbar/>

      {/* Ana Metin Bloğu */}
      <div className="content-box">
        <h4 className="subtitle">WELCOME TO THE SITE!</h4>
        <h1 className="title">Get Some  <br /> Aluminyum</h1>
        <p className="description">
          Well-priced and easy to work with - check out <br />
          our selection of pipes, bongs and bubblers.
        </p>
        <Link to="/products">
          <button className="products-btn">SHOP PRODUCTS &rarr;</button>
        </Link>
      </div>

      {/* Sağdaki Görsel Alanı */}
      <div className="image-container">
        <div className="circle"></div>
        {/* Resim dosyanı images klasörüne eklemeyi unutma */}
        <img src={aluminyum} alt="product" className="main-image" />
      </div>

      {/* Footer */}
      <div className="footer-info">
        <span>© 2019 Medicinalcrutch</span>
        <span>Follow Us</span>
      </div>
    </div>
  )
}