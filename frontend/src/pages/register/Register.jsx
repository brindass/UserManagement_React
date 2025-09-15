import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { register } from '../../features/auth/authSlice'
import { useNavigate, Link } from 'react-router-dom'
import './Register.css'


export default function Register() {
  const [form, setForm] = useState({
    email: '',
    password: '',
    first_name: '',
    last_name: ''
  })

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    try {
      await dispatch(register(form)).unwrap()
      alert('Registered successfully — please login')
      navigate('/')
    } catch (err) {
      alert('Register failed')
    }
  }

  return (
    <div className="register-container">
      <div className="register-box">
        <h2 className="register-title">Sign Up</h2>
    <form onSubmit={submit}>
      <input
        placeholder="Email"
        value={form.email}
        onChange={e => setForm({ ...form, email: e.target.value })}
      />
      <input
        placeholder="First name"
        value={form.first_name}
        onChange={e => setForm({ ...form, first_name: e.target.value })}
      />
      <input
        placeholder="Last name"
        value={form.last_name}
        onChange={e => setForm({ ...form, last_name: e.target.value })}
        autoComplete="family-name"
      />
      <input
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={e => setForm({ ...form, password: e.target.value })}
        autoComplete="current-password"
      />
      <button>Sign Up</button>
    </form>
     <p className="login-text">
          Already have an account? <Link to="/">Login here</Link>
        </p>
      </div>
    </div>
  )
}
