import React, { useEffect } from 'react'
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import Login from './Pages/Login/Login'
import Public from './Pages/Public/Public'
import Register from './Pages/Register/Register'
import Private from './Pages/Private/Private'
import InfoDetail from './Pages/InfoDetail/InfoDetail'
import "./App.css"
import Default from './Pages/Default/Default'
import { useSelector } from 'react-redux'
import ProtectedRoute from './Pages/ProtectedRoute/ProtectedRoute'

function App() {
  const isToken = useSelector(state => state.auth.token)
  const role = useSelector(state => state.auth.role)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    if (!isToken) {
      navigate("/")
    } else if (isToken && role === 'admin' && location.pathname === '/') {
      navigate("/private")
    } else if (isToken && role === 'student' && location.pathname === '/') {
      navigate("/public")
    }
  }, [isToken, role])

  return (
    <Routes>
      <Route path='/' element={<Default />} />
      <Route path='/login' element={<Login />} />
      <Route path='/register' element={<Register />} />
      <Route path='/info' element={
        <ProtectedRoute>
          <InfoDetail />
        </ProtectedRoute>
      } />
      <Route path='/public' element={
        <ProtectedRoute role="student">
          <Public />
        </ProtectedRoute>
      } />
      <Route path='/private' element={
        <ProtectedRoute role="admin">
          <Private />
        </ProtectedRoute>
      } />
    </Routes>
  )
}

export default App