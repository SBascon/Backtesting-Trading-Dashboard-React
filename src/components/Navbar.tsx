import React from 'react'
import { Link } from 'react-router-dom'

const Navbar: React.FC = () => {
  return (
    <nav style={{ padding: '10px 20px', backgroundColor: '#333', color: 'white' }}>
      <Link to="/" style={{ marginRight: 20, color: 'white', textDecoration: 'none' }}>Home</Link>
      <Link to="/live" style={{ color: 'white', textDecoration: 'none' }}>Live Data</Link>
    </nav>
  )
}

export default Navbar
