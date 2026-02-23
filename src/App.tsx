import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import Login from './pages/Login'
import Register from './pages/Register'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'
import AdminDashboard from './pages/AdminDashboard'
import ResearcherDashboard from './pages/ResearcherDashboard'
import Projects from './pages/Projects'
import Documents from './pages/Documents'
import Communication from './pages/Communication'
import ProjectDetail from './pages/ProjectDetail'

interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'researcher'
}

function App() {
  const [user, setUser] = useState<User | null>(null)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const handleLoginSuccess = (userData: User) => {
    setUser(userData)
    setIsLoggedIn(true)
    localStorage.setItem('user', JSON.stringify(userData))
  }

  const handleLogout = () => {
    setUser(null)
    setIsLoggedIn(false)
    localStorage.removeItem('user')
  }

  // Check if user is already logged in on mount
  if (!isLoggedIn && localStorage.getItem('user')) {
    const storedUser = JSON.parse(localStorage.getItem('user') || '{}')
    setUser(storedUser)
    setIsLoggedIn(true)
  }

  return (
    <Router>
      <Routes>
        <Route 
          path="/login" 
          element={!isLoggedIn ? <Login onLoginSuccess={handleLoginSuccess} /> : <Navigate to="/" replace />} 
        />
        <Route 
          path="/register" 
          element={!isLoggedIn ? <Register /> : <Navigate to="/" replace />} 
        />
        <Route 
          path="/forgot-password" 
          element={!isLoggedIn ? <ForgotPassword /> : <Navigate to="/" replace />} 
        />
        <Route 
          path="/reset-password" 
          element={!isLoggedIn ? <ResetPassword /> : <Navigate to="/" replace />} 
        />
        <Route
          path="/*"
          element={isLoggedIn && user ? (
            user.role === 'admin' ? (
              <Routes>
                <Route path="/" element={<AdminDashboard user={user} onLogout={handleLogout} />} />
                <Route path="/projects" element={<Projects user={user} onLogout={handleLogout} />} />
                <Route path="/projects/:id" element={<ProjectDetail user={user} onLogout={handleLogout} />} />
                <Route path="/documents" element={<Documents user={user} onLogout={handleLogout} />} />
                <Route path="/communication" element={<Communication user={user} onLogout={handleLogout} />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            ) : (
              <Routes>
                <Route path="/" element={<ResearcherDashboard user={user} onLogout={handleLogout} />} />
                <Route path="/projects" element={<Projects user={user} onLogout={handleLogout} />} />
                <Route path="/projects/:id" element={<ProjectDetail user={user} onLogout={handleLogout} />} />
                <Route path="/documents" element={<Documents user={user} onLogout={handleLogout} />} />
                <Route path="/communication" element={<Communication user={user} onLogout={handleLogout} />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            )
          ) : (
            <Navigate to="/login" replace />
          )}
        />
      </Routes>
    </Router>
  )
}

export default App
