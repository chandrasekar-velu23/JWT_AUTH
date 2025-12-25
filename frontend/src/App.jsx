import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Signup } from './page/Singup'
import Login from './page/Login'
import Home from './page/Home'

function App() {

  return (
   <div className='bg-[#EBF2FF] min-h-screen'>
      <Routes >
        <Route path='/' element={<Signup/>}/>
        <Route path='/login' element={<Login />} />
        <Route path='/home' element={<Home />} />
      </Routes>
   </div>
  )
}

export default App
