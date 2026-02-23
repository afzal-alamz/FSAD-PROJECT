import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Login.css'

export default function Register() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'researcher' as 'admin' | 'researcher'
  })
  const [error, setError] = useState('')
  const [emailError, setEmailError] = useState('')
  const [emailChecking, setEmailChecking] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const validateEmailFormat = (email: string): { valid: boolean; message: string } => {
    // Must start with letters, can have numbers after
    if (!/^[a-zA-Z]/.test(email)) {
      return { valid: false, message: 'Email must start with a letter' }
    }

    // Check basic email structure
    const emailRegex = /^[a-zA-Z][a-zA-Z0-9._-]*@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    if (!emailRegex.test(email)) {
      return { valid: false, message: 'Invalid email format (e.g., alex2130@gmail.com)' }
    }

    // Extract domain
    const domain = email.split('@')[1]?.toLowerCase()
    
    // Check for common valid domains (you can expand this list)
    const validDomains = [
      'gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com',
      'university.edu', 'edu', 'ac.uk', 'edu.in',
      'icloud.com', 'protonmail.com', 'mail.com'
    ]
    
    const commonTLDs = ['com', 'edu', 'org', 'net', 'gov', 'mil', 'int']
    const hasValidTLD = commonTLDs.some(tld => domain?.endsWith('.' + tld))
    const isKnownDomain = validDomains.some(validDomain => domain === validDomain || domain?.endsWith('.' + validDomain))
    
    if (!hasValidTLD && !isKnownDomain) {
      return { valid: false, message: 'Please use a valid email domain (e.g., .com, .edu, .org)' }
    }

    return { valid: true, message: '' }
  }

  const checkEmailAvailability = (email: string) => {
    setEmailChecking(true)
    setEmailError('')
    
    // Simulate checking email (in real app, this would be an API call)
    setTimeout(() => {
      const validation = validateEmailFormat(email)
      
      if (!validation.valid) {
        setEmailError(validation.message)
        setEmailChecking(false)
        return
      }

      // Check if email already exists
      const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]')
      const exists = users.some((user: any) => user.email.toLowerCase() === email.toLowerCase())
      
      if (exists) {
        setEmailError('❌ This email is already registered')
      } else {
        setEmailError('✓ Email is available')
      }
      
      setEmailChecking(false)
    }, 800)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    // Validation
    if (!formData.name.trim()) {
      setError('Please enter your name')
      setIsLoading(false)
      return
    }

    const emailValidation = validateEmailFormat(formData.email)
    if (!emailValidation.valid) {
      setError(emailValidation.message)
      setIsLoading(false)
      return
    }

    // Check if email already exists
    const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]')
    const emailExists = users.some((user: any) => user.email.toLowerCase() === formData.email.toLowerCase())
    
    if (emailExists) {
      setError('This email already exists. Please login or use a different email.')
      setIsLoading(false)
      return
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long')
      setIsLoading(false)
      return
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      setIsLoading(false)
      return
    }

    // Simulate registration
    setTimeout(() => {
      // Get existing users
      const existingUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]')
      
      // Add new user with pending status (requires admin approval)
      const newUser = {
        id: Date.now().toString(),
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role,
        status: 'pending',
        registeredAt: new Date().toLocaleString()
      }
      
      existingUsers.push(newUser)
      localStorage.setItem('registeredUsers', JSON.stringify(existingUsers))
      
      setIsLoading(false)
      alert('Registration submitted! Your account is pending admin approval. You will be able to login once approved.')
      navigate('/login')
    }, 500)
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>Create Account</h1>
          <p>Join the Research Collaboration Platform</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {error && <div className="alert alert-error">{error}</div>}

          <div className="form-group">
            <label htmlFor="name" className="form-label">Full Name</label>
            <input
              id="name"
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Dr. John Doe"
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email" className="form-label">Email Address</label>
            <input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => {
                setFormData({ ...formData, email: e.target.value })
                setEmailError('')
              }}
              onBlur={(e) => {
                if (e.target.value.trim() && e.target.value.includes('@')) {
                  checkEmailAvailability(e.target.value.trim())
                }
              }}
              placeholder="alex2130@gmail.com"
              className="form-input"
              required
            />
            {emailChecking && (
              <small style={{ fontSize: '12px', color: '#2563eb', marginTop: '4px', display: 'block' }}>
                🔍 Checking email availability...
              </small>
            )}
            {!emailChecking && emailError && (
              <small style={{ 
                fontSize: '12px', 
                color: emailError.includes('✓') ? '#10b981' : '#ef4444', 
                marginTop: '4px', 
                display: 'block',
                fontWeight: 500
              }}>
                {emailError}
              </small>
            )}
            {!emailError && !emailChecking && (
              <small style={{ fontSize: '12px', color: '#6b7280', marginTop: '4px', display: 'block' }}>
                Format: name123@domain.com (e.g., alex2130@gmail.com)
              </small>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="role" className="form-label">Role</label>
            <select
              id="role"
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value as 'admin' | 'researcher' })}
              className="form-input"
              required
            >
              <option value="researcher">Researcher</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">Password</label>
            <input
              id="password"
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              placeholder="At least 6 characters"
              className="form-input"
              required
              minLength={6}
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
            <input
              id="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              placeholder="Re-enter your password"
              className="form-input"
              required
            />
          </div>

          <button 
            type="submit" 
            className="btn btn-primary btn-full"
            disabled={isLoading}
          >
            {isLoading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <div className="login-divider">
          <span>Already have an account?</span>
        </div>

        <button 
          type="button"
          className="btn btn-outline btn-full"
          onClick={() => navigate('/login')}
        >
          Login Here
        </button>
      </div>
    </div>
  )
}
