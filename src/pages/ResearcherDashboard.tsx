import { useState, useEffect } from 'react'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import './Dashboard.css'

interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'researcher'
}

interface ResearcherDashboardProps {
  user: User
  onLogout: () => void
}

export default function ResearcherDashboard({ user, onLogout }: ResearcherDashboardProps) {
  const [myProjects, setMyProjects] = useState<any[]>([])

  // Load projects from localStorage
  useEffect(() => {
    const savedProjects = JSON.parse(localStorage.getItem('projects') || '[]')
    // Filter to show active projects and limit to first 4
    const activeProjects = savedProjects
      .filter((p: any) => p.status === 'Active' || p.status === 'Planning')
      .slice(0, 4)
      .map((p: any) => ({
        id: p.id,
        name: p.name,
        lead: p.lead,
        role: 'Team Member',
        progress: p.progress,
        status: p.status,
        dueDate: p.endDate
      }))
    
    // If no projects, use default
    if (activeProjects.length === 0) {
      setMyProjects([
        {
          id: 1,
          name: 'AI in Climate Science',
          lead: 'Dr. Smith',
          role: 'Co-researcher',
          progress: 65,
          status: 'Active',
          dueDate: '2026-06-30'
        },
        {
          id: 2,
          name: 'Quantum Computing Applications',
          lead: 'Dr. Johnson',
          role: 'Data Analyst',
          progress: 40,
          status: 'Active',
          dueDate: '2026-08-15'
        },
      ])
    } else {
      setMyProjects(activeProjects)
    }
  }, [])

  const [upcomingMilestones] = useState([
    { id: 1, project: 'AI in Climate Science', title: 'Initial Data Collection', dueDate: '2026-03-15', status: 'pending' },
    { id: 2, project: 'AI in Climate Science', title: 'Literature Review Complete', dueDate: '2026-03-31', status: 'pending' },
    { id: 3, project: 'Quantum Computing', title: 'Algorithm Prototype', dueDate: '2026-04-20', status: 'pending' },
  ])

  const [recentActivity] = useState([
    { id: 1, type: 'comment', user: 'Dr. Smith', message: 'Reviewed your analysis report', time: '2 hours ago' },
    { id: 2, type: 'document', user: 'Dr. Johnson', message: 'Shared new dataset for analysis', time: '5 hours ago' },
    { id: 3, type: 'milestone', user: 'System', message: 'Milestone deadline approaching', time: '1 day ago' },
  ])

  return (
    <div className="app-container">
      <Sidebar userRole={user.role} />
      <div className="main-content">
        <Header user={user} onLogout={onLogout} />
        <div className="content">
          <div className="dashboard-header">
            <div>
              <h1>My Research Dashboard</h1>
              <p>Track your projects, milestones, and collaborations</p>
            </div>
          </div>

          {/* My Projects */}
          <div className="card">
            <div className="card-header">Active Projects</div>
            <div className="grid">
              {myProjects.map((project) => (
                <div key={project.id} className="project-card">
                  <div className="project-header">
                    <div className="project-title">{project.name}</div>
                    <span className="badge badge-active">{project.status}</span>
                  </div>
                  <div style={{ fontSize: '12px', marginBottom: '12px' }}>
                    <div style={{ color: '#6b7280' }}>Led by {project.lead}</div>
                    <div style={{ color: 'var(--primary-color)', fontWeight: 500 }}>Your Role: {project.role}</div>
                  </div>
                  <div style={{ marginBottom: '12px' }}>
                    <div className="progress-label">
                      <span>Progress</span>
                      <span>{project.progress}%</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${project.progress}%` }}></div>
                    </div>
                  </div>
                  <div className="project-meta">
                    <span>Due: {new Date(project.dueDate).toLocaleDateString()}</span>
                    <a href={`/projects/${project.id}`} style={{ fontWeight: 500 }}>View Details →</a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Milestones */}
          <div className="card">
            <div className="card-header">Upcoming Milestones</div>
            <ul className="milestone-list">
              {upcomingMilestones.map((milestone) => (
                <li key={milestone.id} className={`milestone-item ${milestone.status}`}>
                  <div className="milestone-date">
                    {new Date(milestone.dueDate).toLocaleDateString()} • {milestone.project}
                  </div>
                  <div className="milestone-title">{milestone.title}</div>
                  <div className="milestone-desc">
                    {milestone.status === 'pending' && '⏳ In Progress'}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Recent Activity */}
          <div className="card">
            <div className="card-header">Recent Activity</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {recentActivity.map((activity) => (
                <div key={activity.id} style={{ display: 'flex', gap: '12px', paddingBottom: '12px', borderBottom: '1px solid var(--border-color)' }}>
                  <div style={{ fontSize: '20px', minWidth: '32px' }}>
                    {activity.type === 'comment' && '💬'}
                    {activity.type === 'document' && '📄'}
                    {activity.type === 'milestone' && '🎯'}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 500 }}>
                      <strong>{activity.user}</strong> {activity.message}
                    </div>
                    <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '4px' }}>{activity.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid">
            <div className="stat-card">
              <div className="stat-icon">📊</div>
              <div className="stat-content">
                <div className="stat-label">Active Projects</div>
                <div className="stat-value">{myProjects.length}</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🎯</div>
              <div className="stat-content">
                <div className="stat-label">Milestones Pending</div>
                <div className="stat-value">{upcomingMilestones.length}</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">📄</div>
              <div className="stat-content">
                <div className="stat-label">Documents Shared</div>
                <div className="stat-value">24</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">👥</div>
              <div className="stat-content">
                <div className="stat-label">Collaborators</div>
                <div className="stat-value">18</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
