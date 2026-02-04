import React from 'react'
import './index.css'
import { Routes, Route } from 'react-router'

import LoginPage from './page/LoginPage.jsx'
import RegisterPage from './page/RegisterPage'
import HomePage from './page/HomePage'

function App() {
 

  return (
    
    <div className='relative h-full w-full' >
      
      <Routes>
        <Route path='/' element={<LoginPage />} />
        <Route path='register' element={<RegisterPage />} />
        <Route path='home' element={<HomePage />} />
      </Routes>
    </div>
  )
}

export default App
