import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Login from './components/AuthPages/Login'
import { Outlet } from 'react-router-dom'

const App = () => {
  return (
    <>
      <Outlet />
    </>
  )
}

export default App