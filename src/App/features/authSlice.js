import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  isDark: localStorage.getItem('theme') === 'dark',
  token: localStorage.getItem('token') || null,
  userId: localStorage.getItem('userId') || null,
   role: localStorage.getItem('role') || null,
}

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.isDark = !state.isDark
      localStorage.setItem('theme', state.isDark ? 'dark' : 'light')
    },
      setCredentials: (state, action) => {
  state.token = action.payload.token
  state.userId = action.payload.userId
  state.role = action.payload.role
  localStorage.setItem('token', action.payload.token)
  localStorage.setItem('userId', action.payload.userId)
  localStorage.setItem('role', action.payload.role)
    },
    logout: (state) => {
  state.token = null
  state.userId = null
  state.role = null
  localStorage.removeItem('token')
  localStorage.removeItem('userId')
  localStorage.removeItem('role')
}
  }
})

export const { toggleTheme , setCredentials,logout} = authSlice.actions
export default authSlice.reducer