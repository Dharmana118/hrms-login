import React from 'react'
import './LoginPage.css'
import loginImage from '../assets/login-image.png'
import logo from '../assets/logo.png'

const LoginPage = () => {
  return (
    <div className="login-container">
      
      <div className="left-section">
        <img src={loginImage} alt="Login Illustration" />
      </div>

      
      <div className="right-section">
        <img src={logo} alt="Logo" className="logo" />
        <h2>Nice to see you again</h2>

        <form className="login-form">
          <label>Login</label>
          <input type="text" placeholder="Company's Mail or Employee ID" />

          <label>Password</label>
          <input type="password" placeholder="Enter password" />

          <div className="options">
            <label>
              <input type="checkbox" /> Remember me
            </label>
            <a href="#">Forgot password?</a>
          </div>

          <button type="submit">Log in</button>

          <p>
            Don’t have an account? <a href="#">Sign up now</a>
          </p>
        </form>
      </div>
    </div>
  )
}

export default LoginPage