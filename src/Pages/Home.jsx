import React, { Component } from 'react'

export class Home extends Component {
  render() {
    return (
      <div>
        <h1>Welcome to My Website</h1>
      <p>
        We are glad you are here! This website is a simple example of how React 
        Router DOM works. The navigation links above will let you move between 
        pages without reloading the whole site.  
      </p>
      <p>
        On this site, you can:
      </p>
      <ul>
        <li>Learn more about us on the <strong>About</strong> page</li>
        <li>Get in touch using the <strong>Contact Us</strong> page</li>
        <li>Experience smooth navigation powered by React Router DOM</li>
      </ul>
      <p>
        Whether you are a beginner or already comfortable with React, this 
        project can be a useful starting point to understand how routing works 
        in modern single-page applications.
      </p>
      </div>
    )
  }
}

export default Home
