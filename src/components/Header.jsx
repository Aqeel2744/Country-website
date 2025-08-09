import React from 'react'
import { NavLink } from 'react-router-dom'

const Header = () => {
  return (
    <header>
      <div className='grid nevbar' >

        <div className="logodiv">
          <h1 className="logoname">WorldAtlas</h1>
        </div>

        <div className="info">

          <ul>
           <li><NavLink to="/">Home</NavLink></li>
           <li><NavLink to="/about">About</NavLink></li>
           <li><NavLink to="/country">Country</NavLink></li>
           <li><NavLink to="/contact">Contact</NavLink></li>
          </ul>
          
        </div>

      </div>
    </header>

  )
}

export default Header