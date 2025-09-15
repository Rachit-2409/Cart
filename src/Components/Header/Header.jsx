import React from 'react'
import './Header.css'
import { NavLink } from 'react-router-dom'
const Header = () => {
    return (
        <header>
            <div className='container header'>
 <h2>Cart</h2>
            <nav>
                <ul>
                    <NavLink to='/'><li>Cart</li></NavLink>
                    <NavLink to='/Dashboard'> <li>Dashboard</li></NavLink>
                </ul>
            </nav>
            </div>
           
        </header>
    )
}

export default Header