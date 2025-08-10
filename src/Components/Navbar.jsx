import React, { Component } from 'react'
import { Link } from 'react-router-dom'

export class Navbar extends Component {
  render() {
    return (
      <div>
        <nav>
            <Link to="/">Home</Link> 
            <Link to="/about">About</Link> 
            <Link to="/contact">Contact us</Link> 
        </nav>
      </div>
    )
  }
}

export default Navbar
