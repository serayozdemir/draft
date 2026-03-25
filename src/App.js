import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import Contacts from './pages/Contacts';
import AdminPanel from './pages/AdminPanel';

import "./sass/index.scss";
import Navbar from './components/Navbar';
import Footer from './components/Footer';


export default function App() {
  return (
    <div className='main-container'>
      <Navbar/>

      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/products' element={<Products/>}/>
        <Route path='/contacts' element={<Contacts/>}/>
        <Route path='/adminPanel' element={<AdminPanel/>}/>

      </Routes>

    </div>
  )
}
