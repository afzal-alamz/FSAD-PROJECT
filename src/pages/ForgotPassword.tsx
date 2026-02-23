import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Login.css'

export default function ForgotPassword() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const validateEmailFormat = (email: string): { valid: boolean; message: string } => {
    // Must start with letters
    if (!/^[a-zA-Z]/.test(email)) {
      return { valid: false, message: 'Email must start with a letter' }
    }

    // Check basic email structure
    const emailRegex = /^[a-zA-Z][a-zA-Z0-9._-]*@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    if (!emailRegex.test(email)) {
      return { valid: false, message: 'Invalid email format' }
    }

    // Extract domain
    const domain = email.split('@')[1]?.toLowerCase()
    const commonTLDs = ['com', 'edu', 'org', 'net', 'gov', 'mil', 'int']
    const hasValidTLD = commonTLDs.some(tld => domain?.endsWith('.' + tld))
    
    if (!hasValidTLD && !domain?.includes('.')) {
      return { valid: false, message: 'Please use a valid email domain' }
    }

    return { valid: true, message: '' }
  }

  const checkEmailExists = (email: string): boolean => {
    const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]')
    return users.some((user: any) => user.email === email)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess(false)
    setIsLoading(true)

    const emailValidation = validateEmailFormat(email)
    if (!emailValidation.valid) {
      setError(emailValidation.message + '. Use format like: alex2130@gmail.com')
      setIsLoading(false)
      return
    }

    // Simulate checking email
    setTimeout(() => {
      if (!checkEmailExists(email)) {
        setError('This email is not registered. Please check your email or create a new account.')
        setIsLoading(false)
        return
      }

      // Store email for password reset
      localStorage.setItem('resetEmail', email)
      setSuccess(true)
      setIsLoading(false)

      // Redirect to reset password page after 2 seconds
      setTimeout(() => {
        navigate('/reset-password')
      }, 2000)
    }, 500)
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>Forgot Password?</h1>
          <p>Enter your email to reset your password</p>
        </div>

        {!success ? (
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

            <button 
              type="submit" 
              className="btn btn-primary btn-full"
              disabled={isLoading}
            >
              {isLoading ? 'Verifying...' : 'Continue'}
            </button>
          </form>
        ) : (
          <div className="alert alert-success" style={{ marginBottom: '16px' }}>
            ✓ Email verified! Redirecting to password reset page...
          </div>
        )}

        <div className="login-divider">
          <span>Remember your password?</span>
        </div>

        <button 
          type="button"
          className="btn btn-outline btn-full"
          onClick={() => navigate('/login')}
        >
          Back to Login
        </button>
      </div>
    </div>
  )
}
