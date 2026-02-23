import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Login.css'

interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'researcher'
}

interface LoginProps {
  onLoginSuccess: (user: User) => void
}

const mockUsers = [
  { id: '1', name: 'Dr. Sarah Admin', email: 'admin@university.edu', password: 'admin123', role: 'admin' as const },
  { id: '2', name: 'Dr. John Researcher', email: 'john@university.edu', password: 'user123', role: 'researcher' as const },
  { id: '3', name: 'Dr. Emily Smith', email: 'emily@university.edu', password: 'user123', role: 'researcher' as const },
]

export default function Login({ onLoginSuccess }: LoginProps) {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      // Check registered users first
      const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]')
      const allUsers = [...mockUsers, ...registeredUsers]
      
      // Case-insensitive email comparison
      const user = allUsers.find(u => 
        u.email.toLowerCase() === email.toLowerCase() && u.password === password
      )
      
      if (user) {
        // Check if registered user is approved (mock users don't need approval)
        const isRegisteredUser = registeredUsers.some((u: any) => u.email.toLowerCase() === email.toLowerCase())
        if (isRegisteredUser && user.status === 'pending') {
          setError('Your account is pending admin approval. Please wait for approval before logging in.')
          setIsLoading(false)
          return
        }
        if (isRegisteredUser && user.status === 'rejected') {
          setError('Your account registration was rejected. Please contact the administrator.')
          setIsLoading(false)
          return
        }
        
        const { password, ...userData } = user
        onLoginSuccess(userData as User)
      } else {
        setError('Invalid email or password. Please check your credentials.')
      }
      setIsLoading(false)
    }, 500)
  }

  const handleDemoLogin = (userEmail: string) => {
    const user = mockUsers.find(u => u.email === userEmail)
    if (user) {
      const { password, ...userData } = user
      onLoginSuccess(userData as User)
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>Research Collaboration Platform</h1>
          <p>Advancing Academic Research Together</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {error && <div className="alert alert-error">{error}</div>}

          <div className="form-group">
            <label htmlFor="email" className="form-label">Email Address</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your.email@university.edu"
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="form-input"
              required
            />
            <div style={{ textAlign: 'right', marginTop: '8px' }}>
              <a 
                href="#" 
                onClick={(e) => {
                  e.preventDefault()
                  navigate('/forgot-password')
                }}
                style={{ fontSize: '13px', color: 'var(--primary-color)', textDecoration: 'none' }}
              >
                Forgot Password?
              </a>
            </div>
          </div>

          <button 
            type="submit" 
            className="btn btn-primary btn-full"
            disabled={isLoading}
          >
            {isLoading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="login-divider">
          <span>Don't have an account?</span>
        </div>

        <button 
          type="button"
          className="btn btn-secondary btn-full"
          onClick={() => navigate('/register')}
          style={{ marginBottom: '16px' }}
        >
          Create New Account
        </button>

        <div className="login-divider">
          <span>Demo Accounts</span>
        </div>

        <div className="demo-buttons">
          <button 
            type="button"
            className="btn btn-outline btn-full"
            onClick={() => handleDemoLogin('admin@university.edu')}
          >
            Admin Demo
          </button>
          <button 
            type="button"
            className="btn btn-outline btn-full"
            onClick={() => handleDemoLogin('john@university.edu')}
          >
            Researcher Demo
          </button>
        </div>

        <div className="credentials-info">
          <h3>Demo Credentials:</h3>
          <div className="cred-item">
            <strong>Admin:</strong> admin@university.edu / admin123
          </div>
          <div className="cred-item">
            <strong>Researcher:</strong> john@university.edu / user123
          </div>
        </div>
      </div>
    </div>
  )
}
