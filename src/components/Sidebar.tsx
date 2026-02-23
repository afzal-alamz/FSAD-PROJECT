import { useLocation, Link } from 'react-router-dom'

interface SidebarProps {
  userRole: 'admin' | 'researcher'
}

export default function Sidebar({ userRole }: SidebarProps) {
  const location = useLocation()

  const adminMenuItems = [
    { path: '/', label: 'Dashboard', icon: '📊' },
    { path: '/projects', label: 'Projects', icon: '📁' },
    { path: '/documents', label: 'Documents', icon: '📄' },
    { path: '/communication', label: 'Communication', icon: '💬' },
  ]

  const researcherMenuItems = [
    { path: '/', label: 'Dashboard', icon: '📊' },
    { path: '/projects', label: 'My Projects', icon: '📁' },
    { path: '/documents', label: 'Documents', icon: '📄' },
    { path: '/communication', label: 'Messages', icon: '💬' },
  ]

  const menuItems = userRole === 'admin' ? adminMenuItems : researcherMenuItems

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">🔬 ResearchHub</div>
      </div>
      <nav className="sidebar-menu">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`menu-item ${location.pathname === item.path ? 'active' : ''}`}
          >
            <span className="menu-icon">{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  )
}
