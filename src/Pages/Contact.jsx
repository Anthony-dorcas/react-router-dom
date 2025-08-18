
import React, { useState } from 'react';
import axios from "axios"
import { toast } from 'react-toastify';

function Contact() {
  const [formData, setFormData] = useState({ password: "", name: "", email: "", message: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // console.log({ formData })

    // https://task-79s6.onrender.com/api



    try {

      if(!formData.email){
        return toast.error("Please enter email!")
      }
      if(!formData.password){
        return toast.error("Please enter passsword!")
      }

      const response = await axios
        .post("https://task-79s6.onrender.com/api/login",
          {
            identifier: formData.email,
            password: formData.password
          })

      const result = response.data

      // console.log({ result })

      // toast.success(result?.message)

      const accessToken = result?.data?.accessToken
      const user = result?.data?.user

      console.log({accessToken, user})

      if(accessToken){
        // Navigate("/.dashboard")
      } else {
        toast.error("Login unsuccessful!")
      }






    } catch (error) {
      const errorMsg = error?.response?.data?.message

      toast.error(errorMsg)

      console.log({ errorMsg})

    }


    // alert(`Thank you ${formData.name}, we received your message!`);
    // setFormData({ name: "", email: "", message: "" }); // Reset form
  };

  return (
    <div>
      <h1>Contact Us</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
        // required 
        />
        <br />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
        // required 
        />
        <input
          type="password"
          name="password"
          placeholder="Your Password"
          value={formData.password}
          onChange={handleChange}
        // required 
        />
        <br />
        <textarea
          name="message"
          placeholder="Your Message"
          value={formData.message}
          onChange={handleChange}
        // required
        />
        <br />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}

export default Contact;