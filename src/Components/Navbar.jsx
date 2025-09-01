import React from 'react'
import { Link } from 'react-router-dom'
import '../Css/Navbar.css'
const Navbar = () => {
  return (
    
        <nav className='navbar'>
            <div className='movieApp' >
                <Link to='/'> Movie App</Link>
            </div>
            <div className="navbarlinks">
                <Link to='/' className='navlink'> Home </Link>
                <Link to='/favourite' className='navlink'> Favourite </Link>
            </div>
        </nav> 
    
  )
}

export default Navbar