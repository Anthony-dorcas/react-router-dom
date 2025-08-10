import React, { Component } from 'react'

export class Footer extends Component {
  render() {
    return (
      <div>
        <footer className="footer">
      <p>&copy; {new Date().getFullYear()} My Simple Website. All Rights Reserved.</p>
      <p>Follow us on:
        <a href="https://facebook.com" target="_blank" rel="noreferrer"> Facebook</a> |
        <a href="https://twitter.com" target="_blank" rel="noreferrer"> Twitter</a> |
        <a href="https://instagram.com" target="_blank" rel="noreferrer"> Instagram</a>
      </p>
    </footer>
      </div>
    )
  }
}

export default Footer
