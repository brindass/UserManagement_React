import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import API from '../../api/axios'

// Initial state
const initialState = {
  user: JSON.parse(localStorage.getItem('user')) || null,
  access: localStorage.getItem('access') || null,
  refresh: localStorage.getItem('refresh') || null,
  status: 'idle',
  error: null,
}

// Async thunk: login
export const login = createAsyncThunk('auth/login', async (credentials, thunkAPI) => {
  const resp = await API.post('auth/login/', credentials)
  return resp.data
})

// Async thunk: register
export const register = createAsyncThunk('auth/register', async (data, thunkAPI) => {
  const resp = await API.post('auth/register/', data)
  return resp.data
})

// Slice
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.user = null
      state.access = null
      state.refresh = null
      localStorage.removeItem('user')
      localStorage.removeItem('access')
      localStorage.removeItem('refresh')
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.fulfilled, (state, action) => {
        state.user = action.payload.user
        state.access = action.payload.access
        state.refresh = action.payload.refresh

        localStorage.setItem('user', JSON.stringify(action.payload.user))
        localStorage.setItem('access', action.payload.access)
        localStorage.setItem('refresh', action.payload.refresh)

        state.status = 'succeeded'
      })
      .addCase(login.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(login.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      .addCase(register.fulfilled, (state, action) => {
        // after register you may want to auto-login or redirect
        state.status = 'succeeded'
      })
  }
})

export const { logout } = authSlice.actions
export default authSlice.reducer
