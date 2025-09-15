// src/pages/Profile.jsx
import React, { useState, useEffect } from 'react'
import API from '../../api/axios'
import { useSelector, useDispatch } from 'react-redux'
import { logout } from '../../features/auth/authSlice'
import { Link } from 'react-router-dom'
import './Profile.css'

export default function Profile() {
  const auth = useSelector(state => state.auth)
  const [user, setUser] = useState(auth.user)
  const [file, setFile] = useState(null)
  const dispatch = useDispatch()

  useEffect(() => {
    // Optionally fetch fresh profile
    API.get('auth/profile/')
      .then(r => setUser(r.data))
      .catch(e => console.error(e))
  }, [])

  const submit = async (e) => {
    e.preventDefault()
    const formData = new FormData()
    formData.append('first_name', user.first_name || '')
    formData.append('last_name', user.last_name || '')
    if (file) formData.append('profile_image', file)

    try {
      await API.put('auth/profile/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      alert('Profile updated')

      const resp = await API.get('auth/profile/')
      setUser(resp.data)
      localStorage.setItem('user', JSON.stringify(resp.data))
    } catch (err) {
      if (err.response && err.response.status === 401) {
        dispatch(logout())
      }
      alert('Update failed')
    }
  }

  return (
    <div className="profile-container">
      <div className="back-home">
        <Link to="/home" className="back-home-btn">← Back to Home</Link>
      </div>
      <h1 className="profile-heading">User Profile</h1>
    <form onSubmit={submit} encType="multipart/form-data" className="profile-form">
      <div className="profile-image-container">
          {user?.profile_image ? (
            <img
              src={`http://127.0.0.1:8000${user.profile_image}`}
              alt="profile"
              className="profile-image"
            />
          ) : (
            <div className="profile-placeholder">No Image</div>
          )}
        </div>

      <input
        value={user.first_name || ''}
        onChange={e => setUser({ ...user, first_name: e.target.value })}
        placeholder="First name"
        className="profile-input"
      />
      <input
        value={user.last_name || ''}
        onChange={e => setUser({ ...user, last_name: e.target.value })}
        placeholder="Last name"
        className="profile-input"
      />
      <input
        type="file"
        onChange={e => setFile(e.target.files[0])}
        className="profile-file"
      />
      <button type="submit" className="profile-btn">Save</button>
    </form>
    </div>
  )
}
