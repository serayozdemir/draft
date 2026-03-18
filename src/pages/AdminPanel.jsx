import React, { useState } from 'react';
import SideBar from '../components/SideBar'
import AdminHeader from '../components/AdminHeader'


export default function AdminPanel() {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <div className='adminPage'>
      <AdminHeader/>
      
      <div className='mainContent'>
       <SideBar isOpen={isOpen} setIsOpen={setIsOpen} />
        <main className='pageBody'>
          <h2>Hoş Geldin </h2>
        </main>
      </div>
      
        
    </div>
  )
}
