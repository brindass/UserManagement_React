import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { login } from '../../features/auth/authSlice'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'
import './Login.css'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    try {
      const res = await dispatch(login({ email, password })).unwrap()

      console.log("Login response:", res) 

      if (res.user.is_admin) {
        navigate('/admin/dashboard')
      } else {
        navigate('/home')
      }

    } catch (err) {
      alert('Login failed')
    }
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <h2 className="login-title">Login Page</h2>
    <form onSubmit={submit}>
      <input 
        value={email} 
        onChange={e => setEmail(e.target.value)}
        placeholder="Email" 
      />
      <input 
        type="password" 
        value={password}
        onChange={e => setPassword(e.target.value)} 
        placeholder="Password" 
      />
      <button>Login</button>
      <p>
        Don’t have an account? <Link to="/register">Register here</Link>
        </p>
    </form>
     </div>
    </div>
  )
}
