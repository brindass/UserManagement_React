// src/pages/AdminDashboard.jsx
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchUsers } from '../../features/users/usersSlice'
import { logout } from '../../features/auth/authSlice'   
import API from '../../api/axios'
import './AdminDashboard.css'
import { useNavigate } from 'react-router-dom'

export default function AdminDashboard() {
  const dispatch = useDispatch()
  const users = useSelector(s => s.users.list)
  const [q, setQ] = useState('')

  // Form state
  const [showForm, setShowForm] = useState(false)
  const [editId, setEditId] = useState(null)
  const [form, setForm] = useState({ email: '', first_name: '', last_name: '', password: '' })

  const navigate = useNavigate()

  // Load users initially
  useEffect(() => { dispatch(fetchUsers()) }, [dispatch])

  // Search
  const search = () => { dispatch(fetchUsers(q)) }

  // Delete user
  const remove = async (id) => {
    if (!window.confirm('Delete user?')) return
    await API.delete(`admin/users/${id}/`)
    dispatch(fetchUsers())
  }

  // Open form for add
  const openAddForm = () => {
    setEditId(null)
    setForm({ email: '', first_name: '', last_name: '', password: '' })
    setShowForm(true)
  }

  // Open form for edit
  const openEditForm = (user) => {
    setEditId(user.id)
    setForm({ email: user.email, first_name: user.first_name, last_name: user.last_name, password: '' })
    setShowForm(true)
  }

  // Save (add or edit)
  const saveUser = async () => {
    if (editId) {
      await API.put(`admin/users/${editId}/`, form)
    } else {
      await API.post(`admin/users/`, form)
    }
    setShowForm(false)
    dispatch(fetchUsers())
  }

  // Logout
 const handleLogout = () => {
  dispatch(logout())   //  redux state
  navigate("/login")   
}
  return (
    <div className="admin-dashboard">

      {/* Header with Logout */}
      <div className="dashboard-header">
        <h2>Admin Dashboard</h2>
        <button className="btn primary logout-btn" onClick={handleLogout}>Logout</button>
      </div>

      {/* Search Bar */}
      <div className="top-bar">
        <input
          className="search-input"
          placeholder="Search users..."
          value={q}
          onChange={e => setQ(e.target.value)}
        />
        <button className="btn primary" onClick={search}>Search</button>
        <button className="btn success" onClick={openAddForm}> Add User</button>
      </div>

      {/* User Table */}
      <div className="table-container">
        <table className="user-table">
          <thead>
            <tr>
              <th>Email</th>
              <th>Name</th>
              <th className="action-col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id}>
                <td>{u.email}</td>
                <td>{u.first_name} {u.last_name}</td>
                <td>
                  <button className="btn edit" onClick={() => openEditForm(u)}>Edit</button>
                  <button className="btn danger" onClick={() => remove(u.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add/Edit Modal */}
      {showForm && (
        <div className="modal">
          <div className="modal-content">
            <h3>{editId ? 'Edit User' : 'Add User'}</h3>
            <input
              className="form-input"
              placeholder="Email"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
            />
            <input
              className="form-input"
              placeholder="First Name"
              value={form.first_name}
              onChange={e => setForm({ ...form, first_name: e.target.value })}
            />
            <input
              className="form-input"
              placeholder="Last Name"
              value={form.last_name}
              onChange={e => setForm({ ...form, last_name: e.target.value })}
            />
            {!editId && (
              <input
                className="form-input"
                type="password"
                placeholder="Password"
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
              />
            )}
            <div className="modal-actions">
              <button className="btn primary" onClick={saveUser}>Save</button>
              <button className="btn danger" onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
