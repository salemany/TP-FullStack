import React from 'react'
import { Link } from 'react-router'
import './Navbar.css'

export default function Navbar() {
  return (
    <header>
        <h2>Brand name</h2>
        <nav className='navegador'>
            <Link to={'/'}>Home</Link>
            <Link to={'/login'}>Login</Link>
            <Link to={'/register'}>Register</Link>
        </nav>
    </header>
  )
}
