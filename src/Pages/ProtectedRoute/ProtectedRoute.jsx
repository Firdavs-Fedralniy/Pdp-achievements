import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'

function ProtectedRoute({ role, children }) {
  const token = useSelector(state => state.auth.token)
  const userRole = useSelector(state => state.auth.role)

  if (!token) return <Navigate to="/login" />
  if (role && userRole !== role && token) return <Navigate to="/public" />

  return children
}

export default ProtectedRoute