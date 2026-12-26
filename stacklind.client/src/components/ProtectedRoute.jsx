import React from 'react'
import { Navigate } from 'react-router-dom'

export default function ProtectedRoute({ children }) {
  // allow either a server-issued JWT or a simple dev flag
  const hasJwt = !!localStorage.getItem('jwt')
  const hasAdminFlag = localStorage.getItem('admin-auth') === '1'

  return hasJwt || hasAdminFlag ? children : <Navigate to="/login" replace />
}
