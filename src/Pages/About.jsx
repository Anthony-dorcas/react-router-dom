import React, { Component } from 'react'

export class About extends Component {
  render() {
    return (
      <div>
       <h1>About Us</h1>
      <p>
        This website was created as a learning project to demonstrate the 
        capabilities of React Router DOM, a popular library used for handling 
        navigation in React applications.
      </p>
      <p>
        In traditional websites, clicking a link reloads the entire page. But 
        with React Router DOM, navigation happens instantly without a full 
        reload, which makes the user experience smoother and faster.
      </p>
      <p>
        We built this site with three main pages: Home, About, and Contact Us. 
        Each page is a separate React component, making the code easy to manage 
        and maintain.
      </p>
      <p>
        Our goal is to show you that building a basic multi-page React app can 
        be simple and enjoyable, even if you are just starting your journey in 
        web development.
      </p>
      </div>
    )
  }
}

export default About
