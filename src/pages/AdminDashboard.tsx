import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import './Dashboard.css'

interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'researcher'
}

interface AdminDashboardProps {
  user: User
  onLogout: () => void
}

export default function AdminDashboard({ user, onLogout }: AdminDashboardProps) {
  const navigate = useNavigate()
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showTeamModal, setShowTeamModal] = useState(false)
  const [showAnalyticsModal, setShowAnalyticsModal] = useState(false)
  const [showSettingsModal, setShowSettingsModal] = useState(false)
  const [registeredUsers, setRegisteredUsers] = useState<any[]>([])
  const [projects] = useState([
    { id: 1, name: 'AI in Climate Science', lead: 'Dr. Smith', members: 12, status: 'Active' },
    { id: 2, name: 'Quantum Computing Applications', lead: 'Dr. Johnson', members: 8, status: 'Active' },
    { id: 3, name: 'Genomic Analysis Framework', lead: 'Dr. Williams', members: 15, status: 'Planning' },
  ])

  const [statistics] = useState({
    projects: 24,
    researchers: 156,
    documents: 842,
    activeCollaborations: 89,
  })

  // Load registered users
  useState(() => {
    const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]')
    setRegisteredUsers(users)
  })

  const handleApproveUser = (userId: string) => {
    const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]')
    const updatedUsers = users.map((u: any) => 
      u.id === userId ? { ...u, status: 'approved' } : u
    )
    localStorage.setItem('registeredUsers', JSON.stringify(updatedUsers))
    setRegisteredUsers(updatedUsers)
    alert('User approved successfully!')
  }

  const handleRejectUser = (userId: string) => {
    const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]')
    const updatedUsers = users.map((u: any) => 
      u.id === userId ? { ...u, status: 'rejected' } : u
    )
    localStorage.setItem('registeredUsers', JSON.stringify(updatedUsers))
    setRegisteredUsers(updatedUsers)
    alert('User registration rejected.')
  }

  const pendingUsers = registeredUsers.filter(u => u.status === 'pending')
  const approvedUsers = registeredUsers.filter(u => u.status === 'approved')

  return (
    <div className="app-container">
      <Sidebar userRole={user.role} />
      <div className="main-content">
        <Header user={user} onLogout={onLogout} />
        <div className="content">
          <div className="dashboard-header">
            <div>
              <h1>Admin Dashboard</h1>
              <p>Manage research projects, teams, and resources</p>
            </div>
            <button className="btn btn-primary" onClick={() => setShowCreateModal(true)}>
              ➕ Create Project
            </button>
          </div>

          {/* Statistics */}
          <div className="grid">
            <div className="stat-card">
              <div className="stat-icon">📊</div>
              <div className="stat-content">
                <div className="stat-label">Total Projects</div>
                <div className="stat-value">{statistics.projects}</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">👥</div>
              <div className="stat-content">
                <div className="stat-label">Active Researchers</div>
                <div className="stat-value">{statistics.researchers}</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">📄</div>
              <div className="stat-content">
                <div className="stat-label">Documents</div>
                <div className="stat-value">{statistics.documents}</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🤝</div>
              <div className="stat-content">
                <div className="stat-label">Collaborations</div>
                <div className="stat-value">{statistics.activeCollaborations}</div>
              </div>
            </div>
          </div>

          {/* User Management - Pending Approvals */}
          {pendingUsers.length > 0 && (
            <div className="card" style={{ border: '2px solid var(--warning-color)' }}>
              <div className="card-header" style={{ backgroundColor: '#fff3cd', color: '#856404' }}>
                ⚠️ Pending User Registrations ({pendingUsers.length})
              </div>
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Registered</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {pendingUsers.map((user) => (
                    <tr key={user.id}>
                      <td style={{ fontWeight: 500 }}>{user.name}</td>
                      <td>{user.email}</td>
                      <td>
                        <span className="badge badge-active">{user.role}</span>
                      </td>
                      <td style={{ fontSize: '13px', color: '#6b7280' }}>{user.registeredAt}</td>
                      <td>
                        <button 
                          className="btn btn-primary btn-small" 
                          onClick={() => handleApproveUser(user.id)}
                          style={{ marginRight: '8px' }}
                        >
                          ✓ Approve
                        </button>
                        <button 
                          className="btn btn-outline btn-small" 
                          onClick={() => handleRejectUser(user.id)}
                          style={{ color: 'var(--danger-color)', borderColor: 'var(--danger-color)' }}
                        >
                          ✗ Reject
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Registered Users */}
          <div className="card">
            <div className="card-header">
              Registered Users ({registeredUsers.length})
              <span style={{ fontSize: '13px', fontWeight: 400, marginLeft: '12px', color: '#6b7280' }}>
                Approved: {approvedUsers.length} | Pending: {pendingUsers.length}
              </span>
            </div>
            {registeredUsers.length > 0 ? (
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Registered</th>
                  </tr>
                </thead>
                <tbody>
                  {registeredUsers.map((user) => (
                    <tr key={user.id}>
                      <td style={{ fontWeight: 500 }}>{user.name}</td>
                      <td>{user.email}</td>
                      <td>
                        <span className="badge badge-active">{user.role}</span>
                      </td>
                      <td>
                        <span className={`badge badge-${user.status === 'approved' ? 'active' : user.status === 'pending' ? 'planning' : 'completed'}`}>
                          {user.status === 'approved' ? '✓ Approved' : user.status === 'pending' ? '⏳ Pending' : '✗ Rejected'}
                        </span>
                      </td>
                      <td style={{ fontSize: '13px', color: '#6b7280' }}>{user.registeredAt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div style={{ padding: '32px', textAlign: 'center', color: '#6b7280' }}>
                No registered users yet. Users will appear here when they register.
              </div>
            )}
          </div>

          {/* Recent Projects */}
          <div className="card">
            <div className="card-header">Recent Projects</div>
            <table className="table">
              <thead>
                <tr>
                  <th>Project Name</th>
                  <th>Lead Researcher</th>
                  <th>Members</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((project) => (
                  <tr key={project.id}>
                    <td>
                      <a href={`/projects/${project.id}`} style={{ fontWeight: 500 }}>
                        {project.name}
                      </a>
                    </td>
                    <td>{project.lead}</td>
                    <td>{project.members}</td>
                    <td>
                      <span className={`badge badge-${project.status.toLowerCase()}`}>
                        {project.status}
                      </span>
                    </td>
                    <td>
                      <button className="btn btn-outline btn-small">View</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Quick Actions */}
          <div className="card">
            <div className="card-header">Quick Actions</div>
            <div className="quick-actions">
              <button className="action-btn" onClick={() => setShowTeamModal(true)}>
                <span>📋</span>
                <div>
                  <div className="action-title">Manage Team Members</div>
                  <div className="action-desc">Add, remove, or update researchers</div>
                </div>
              </button>
              <button className="action-btn" onClick={() => navigate('/documents')}>
                <span>📂</span>
                <div>
                  <div className="action-title">Document Repository</div>
                  <div className="action-desc">Organize and manage research files</div>
                </div>
              </button>
              <button className="action-btn" onClick={() => setShowAnalyticsModal(true)}>
                <span>📈</span>
                <div>
                  <div className="action-title">View Analytics</div>
                  <div className="action-desc">Track collaboration metrics</div>
                </div>
              </button>
              <button className="action-btn" onClick={() => setShowSettingsModal(true)}>
                <span>⚙️</span>
                <div>
                  <div className="action-title">System Settings</div>
                  <div className="action-desc">Configure platform preferences</div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Create Project Modal */}
      {showCreateModal && (
        <div className="modal-overlay" onClick={() => setShowCreateModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">Create New Project</div>
            <div className="form-group">
              <label className="form-label">Project Name</label>
              <input type="text" className="form-input" placeholder="Enter project name" />
            </div>
            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea className="form-input" rows={3} placeholder="Project description..."></textarea>
            </div>
            <div className="form-group">
              <label className="form-label">Lead Researcher</label>
              <input type="text" className="form-input" placeholder="Select researcher" />
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setShowCreateModal(false)}>Cancel</button>
              <button className="btn btn-primary">Create Project</button>
            </div>
          </div>
        </div>
      )}

      {/* Manage Team Modal */}
      {showTeamModal && (
        <div className="modal-overlay" onClick={() => setShowTeamModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">Manage Team Members</div>
            <div className="form-group">
              <label className="form-label">Add New Researcher</label>
              <input type="text" className="form-input" placeholder="Search by name or email" />
            </div>
            <div className="form-group">
              <label className="form-label">Role</label>
              <select className="form-input">
                <option>Researcher</option>
                <option>Admin</option>
                <option>Guest</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Department</label>
              <input type="text" className="form-input" placeholder="e.g., Computer Science" />
            </div>
            <div style={{ marginTop: '20px', padding: '12px', backgroundColor: 'var(--light-bg)', borderRadius: '6px' }}>
              <h4 style={{ fontSize: '14px', marginBottom: '12px' }}>Current Team ({statistics.researchers})</h4>
              <div style={{ fontSize: '13px', color: '#6b7280' }}>
                <p>✓ Use the search to find and add researchers</p>
                <p>✓ Assign appropriate roles and permissions</p>
                <p>✓ Team members will receive email notifications</p>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setShowTeamModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => {
                alert('Team member added successfully!')
                setShowTeamModal(false)
              }}>Add Member</button>
            </div>
          </div>
        </div>
      )}

      {/* Analytics Modal */}
      {showAnalyticsModal && (
        <div className="modal-overlay" onClick={() => setShowAnalyticsModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '700px' }}>
            <div className="modal-header">Platform Analytics</div>
            <div style={{ padding: '20px 0' }}>
              <div className="grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' }}>
                <div className="stat-card">
                  <div className="stat-icon">📊</div>
                  <div className="stat-content">
                    <div className="stat-label">Projects</div>
                    <div className="stat-value">{statistics.projects}</div>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">👥</div>
                  <div className="stat-content">
                    <div className="stat-label">Researchers</div>
                    <div className="stat-value">{statistics.researchers}</div>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">📄</div>
                  <div className="stat-content">
                    <div className="stat-label">Documents</div>
                    <div className="stat-value">{statistics.documents}</div>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">🤝</div>
                  <div className="stat-content">
                    <div className="stat-label">Collaborations</div>
                    <div className="stat-value">{statistics.activeCollaborations}</div>
                  </div>
                </div>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <h4 style={{ marginBottom: '12px' }}>Activity Trends</h4>
                <div style={{ padding: '16px', backgroundColor: 'var(--light-bg)', borderRadius: '8px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                    <span>New Projects This Month</span>
                    <span style={{ fontWeight: 600, color: 'var(--secondary-color)' }}>+8</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                    <span>Active Researchers</span>
                    <span style={{ fontWeight: 600, color: 'var(--primary-color)' }}>{statistics.researchers}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Documents Uploaded</span>
                    <span style={{ fontWeight: 600, color: 'var(--warning-color)' }}>+142 this week</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 style={{ marginBottom: '12px' }}>Platform Health</h4>
                <div style={{ fontSize: '14px' }}>
                  <div style={{ marginBottom: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <span>Project Completion Rate</span>
                      <span>78%</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: '78%' }}></div>
                    </div>
                  </div>
                  <div style={{ marginBottom: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <span>User Engagement</span>
                      <span>92%</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: '92%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setShowAnalyticsModal(false)}>Close</button>
              <button className="btn btn-primary">Export Report</button>
            </div>
          </div>
        </div>
      )}

      {/* System Settings Modal */}
      {showSettingsModal && (
        <div className="modal-overlay" onClick={() => setShowSettingsModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">System Settings</div>
            <div className="form-group">
              <label className="form-label">Platform Name</label>
              <input type="text" className="form-input" defaultValue="Research Collaboration Platform" />
            </div>
            <div className="form-group">
              <label className="form-label">Default Project Visibility</label>
              <select className="form-input">
                <option>Public</option>
                <option>Private</option>
                <option>Team Only</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Email Notifications</label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '8px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input type="checkbox" defaultChecked />
                  <span>Project updates</span>
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input type="checkbox" defaultChecked />
                  <span>New member alerts</span>
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input type="checkbox" defaultChecked />
                  <span>Document uploads</span>
                </label>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Storage Limit (GB)</label>
              <input type="number" className="form-input" defaultValue="500" />
            </div>
            <div className="form-group">
              <label className="form-label">User Registration</label>
              <select className="form-input">
                <option>Open to all</option>
                <option>By invitation only</option>
                <option>Admin approval required</option>
              </select>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setShowSettingsModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => {
                alert('Settings saved successfully!')
                setShowSettingsModal(false)
              }}>Save Settings</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
