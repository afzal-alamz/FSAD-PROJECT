import { useNavigate } from 'react-router-dom'

interface HeaderProps {
  user: {
    id: string
    name: string
    email: string
    role: 'admin' | 'researcher'
  }
  onLogout: () => void
}

export default function Header({ user, onLogout }: HeaderProps) {
  const navigate = useNavigate()

  const handleLogout = () => {
    onLogout()
    navigate('/login')
  }

  return (
    <div className="top-bar">
      <div>
        <h2 style={{ color: 'var(--dark-text)' }}>Welcome back!</h2>
      </div>
      <div className="user-info">
        <div>
          <div style={{ fontSize: '14px', fontWeight: 500 }}>{user.name}</div>
          <div style={{ fontSize: '12px', color: '#6b7280' }}>{user.role}</div>
        </div>
        <div className="user-avatar">{user.name.charAt(0)}</div>
        <button 
          className="btn btn-outline btn-small"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </div>
  )
}
