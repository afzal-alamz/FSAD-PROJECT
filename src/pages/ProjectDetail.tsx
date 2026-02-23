import { useParams, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import './ProjectDetail.css'

interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'researcher'
}

interface ProjectDetailProps {
  user: User
  onLogout: () => void
}

export default function ProjectDetail({ user, onLogout }: ProjectDetailProps) {
  const { id: _id } = useParams()
  const navigate = useNavigate()

  const [project] = useState({
    id: 1,
    name: 'AI in Climate Science',
    description: 'Machine learning models for climate prediction and analysis',
    lead: 'Dr. Sarah Smith',
    status: 'Active',
    startDate: '2025-09-01',
    endDate: '2026-08-31',
    progress: 65,
  })

  const [milestones] = useState([
    { id: 1, title: 'Literature Review', dueDate: '2025-10-15', status: 'completed', description: 'Complete comprehensive review of existing research' },
    { id: 2, title: 'Data Collection', dueDate: '2026-01-31', status: 'completed', description: 'Gather historical climate data from multiple sources' },
    { id: 3, title: 'Model Development', dueDate: '2026-04-30', status: 'in-progress', description: 'Build and train machine learning models' },
    { id: 4, title: 'Testing & Validation', dueDate: '2026-07-15', status: 'pending', description: 'Validate model accuracy and performance' },
    { id: 5, title: 'Final Report', dueDate: '2026-08-31', status: 'pending', description: 'Prepare comprehensive research report' },
  ])

  const [teamMembers] = useState([
    { id: 1, name: 'Dr. Sarah Smith', role: 'Lead Researcher', email: 'smith@university.edu' },
    { id: 2, name: 'Dr. John Researcher', role: 'Co-Researcher', email: 'john@university.edu' },
    { id: 3, name: 'Dr. Emily Chen', role: 'Data Scientist', email: 'emily@university.edu' },
    { id: 4, name: 'Dr. Mark Johnson', role: 'Analyst', email: 'mark@university.edu' },
  ])

  const [documents] = useState([
    { id: 1, name: 'Project Proposal.pdf', uploadedBy: 'Dr. Smith', date: '2025-09-01', size: '2.4MB' },
    { id: 2, name: 'Dataset_Climate_2023.csv', uploadedBy: 'Dr. Chen', date: '2025-12-15', size: '145MB' },
    { id: 3, name: 'Model_Architecture.docx', uploadedBy: 'Dr. John', date: '2026-02-01', size: '1.2MB' },
  ])

  const [showAddMemberModal, setShowAddMemberModal] = useState(false)
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [showAddNoteModal, setShowAddNoteModal] = useState(false)
  const [showAnalyticsModal, setShowAnalyticsModal] = useState(false)
  const [showSettingsModal, setShowSettingsModal] = useState(false)
  const [noteText, setNoteText] = useState('')

  return (
    <div className="app-container">
      <Sidebar userRole={user.role} />
      <div className="main-content">
        <Header user={user} onLogout={onLogout} />
        <div className="content">
          <div className="breadcrumb">
            <a href="/projects">Projects</a> / {project.name}
          </div>

          {/* Project Overview */}
          <div className="project-detail-header">
            <div>
              <h1>{project.name}</h1>
              <p>{project.description}</p>
            </div>
            <span className={`badge badge-${project.status.toLowerCase()}`}>
              {project.status}
            </span>
          </div>

          <div className="grid-2cols">
            {/* Left Column */}
            <div>
              {/* Project Info */}
              <div className="card">
                <div className="card-header">Project Information</div>
                <div className="detail-grid">
                  <div className="detail-item">
                    <span className="detail-label">Lead Researcher</span>
                    <span className="detail-value">{project.lead}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Start Date</span>
                    <span className="detail-value">{new Date(project.startDate).toLocaleDateString()}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">End Date</span>
                    <span className="detail-value">{new Date(project.endDate).toLocaleDateString()}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Overall Progress</span>
                    <span className="detail-value">{project.progress}%</span>
                  </div>
                </div>
                <div style={{ marginTop: '16px' }}>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${project.progress}%` }}></div>
                  </div>
                </div>
              </div>

              {/* Milestones */}
              <div className="card">
                <div className="card-header">Project Milestones</div>
                <div className="timeline">
                  {milestones.map((milestone) => (
                    <div key={milestone.id} className={`timeline-item ${milestone.status}`}>
                      <div className="timeline-marker">
                        {milestone.status === 'completed' && '✓'}
                        {milestone.status === 'in-progress' && '●'}
                        {milestone.status === 'pending' && '○'}
                      </div>
                      <div className="timeline-content">
                        <h4>{milestone.title}</h4>
                        <p>{milestone.description}</p>
                        <span className="timeline-date">Due: {new Date(milestone.dueDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Documents */}
              <div className="card">
                <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>Project Documents</span>
                  <button className="btn btn-primary btn-small" onClick={() => setShowUploadModal(true)}>
                    ➕ Upload
                  </button>
                </div>
                <div className="document-list">
                  {documents.map((doc) => (
                    <div key={doc.id} className="document-item">
                      <div className="document-icon">📄</div>
                      <div className="document-info">
                        <div className="document-name">{doc.name}</div>
                        <div className="document-meta">
                          {doc.uploadedBy} • {new Date(doc.date).toLocaleDateString()} • {doc.size}
                        </div>
                      </div>
                      <div className="document-actions">
                        <button className="btn-icon">📥</button>
                        <button className="btn-icon">👁️</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div>
              {/* Team Members */}
              <div className="card">
                <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>Team Members</span>
                  {user.role === 'admin' && (
                    <button className="btn btn-primary btn-small" onClick={() => setShowAddMemberModal(true)}>
                      ➕ Add
                    </button>
                  )}
                </div>
                <div className="member-list">
                  {teamMembers.map((member) => (
                    <div key={member.id} className="member-item">
                      <div className="member-avatar-large">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="member-info">
                        <div className="member-name">{member.name}</div>
                        <div className="member-role">{member.role}</div>
                        <div className="member-email">{member.email}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="card">
                <div className="card-header">Quick Actions</div>
                <div className="action-list">
                  <button className="action-button" onClick={() => setShowAddNoteModal(true)}>
                    <span>📝</span>
                    <span>Add Note</span>
                  </button>
                  <button className="action-button" onClick={() => setShowAnalyticsModal(true)}>
                    <span>📊</span>
                    <span>View Analytics</span>
                  </button>
                  <button className="action-button" onClick={() => navigate('/communication')}>
                    <span>💬</span>
                    <span>Team Discussion</span>
                  </button>
                  <button className="action-button" onClick={() => setShowSettingsModal(true)}>
                    <span>⚙️</span>
                    <span>Project Settings</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add Member Modal */}
      {showAddMemberModal && (
        <div className="modal-overlay" onClick={() => setShowAddMemberModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">Add Team Member</div>
            <div className="form-group">
              <label className="form-label">Researcher Name</label>
              <input type="text" className="form-input" placeholder="Search researcher..." />
            </div>
            <div className="form-group">
              <label className="form-label">Role</label>
              <select className="form-input">
                <option>Co-Researcher</option>
                <option>Data Scientist</option>
                <option>Analyst</option>
                <option>Research Assistant</option>
              </select>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setShowAddMemberModal(false)}>Cancel</button>
              <button className="btn btn-primary">Add Member</button>
            </div>
          </div>
        </div>
      )}

      {/* Upload Document Modal */}
      {showUploadModal && (
        <div className="modal-overlay" onClick={() => setShowUploadModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">Upload Document</div>
            <div className="form-group">
              <label className="form-label">Select File</label>
              <input type="file" className="form-input" />
            </div>
            <div className="form-group">
              <label className="form-label">Description (Optional)</label>
              <textarea className="form-input" rows={3} placeholder="Add description..."></textarea>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setShowUploadModal(false)}>Cancel</button>
              <button className="btn btn-primary">Upload</button>
            </div>
          </div>
        </div>
      )}

      {/* Add Note Modal */}
      {showAddNoteModal && (
        <div className="modal-overlay" onClick={() => setShowAddNoteModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">Add Project Note</div>
            <div className="form-group">
              <label className="form-label">Note Title</label>
              <input type="text" className="form-input" placeholder="Enter note title" />
            </div>
            <div className="form-group">
              <label className="form-label">Note Content</label>
              <textarea 
                className="form-input" 
                rows={5} 
                placeholder="Write your note here..."
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
              ></textarea>
            </div>
            <div className="form-group">
              <label className="form-label">Priority</label>
              <select className="form-input">
                <option>Normal</option>
                <option>High</option>
                <option>Urgent</option>
              </select>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => {
                setShowAddNoteModal(false)
                setNoteText('')
              }}>Cancel</button>
              <button className="btn btn-primary" onClick={() => {
                alert('Note added successfully!')
                setShowAddNoteModal(false)
                setNoteText('')
              }}>Add Note</button>
            </div>
          </div>
        </div>
      )}

      {/* Analytics Modal */}
      {showAnalyticsModal && (
        <div className="modal-overlay" onClick={() => setShowAnalyticsModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '700px' }}>
            <div className="modal-header">Project Analytics</div>
            <div style={{ padding: '20px 0' }}>
              <div className="grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '24px' }}>
                <div className="stat-card">
                  <div className="stat-icon">📈</div>
                  <div className="stat-content">
                    <div className="stat-label">Completion Rate</div>
                    <div className="stat-value">{project.progress}%</div>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">👥</div>
                  <div className="stat-content">
                    <div className="stat-label">Team Members</div>
                    <div className="stat-value">{teamMembers.length}</div>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">📄</div>
                  <div className="stat-content">
                    <div className="stat-label">Documents</div>
                    <div className="stat-value">{documents.length}</div>
                  </div>
                </div>
              </div>
              
              <div style={{ marginBottom: '20px' }}>
                <h4 style={{ marginBottom: '12px' }}>Milestone Progress</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {milestones.map(m => (
                    <div key={m.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span>{m.title}</span>
                      <span className={`badge badge-${m.status}`}>{m.status}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 style={{ marginBottom: '12px' }}>Activity Summary</h4>
                <div style={{ fontSize: '14px', color: '#6b7280' }}>
                  <p>✅ {milestones.filter(m => m.status === 'completed').length} milestones completed</p>
                  <p>⏳ {milestones.filter(m => m.status === 'in-progress').length} milestones in progress</p>
                  <p>📅 {milestones.filter(m => m.status === 'pending').length} milestones pending</p>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-primary" onClick={() => setShowAnalyticsModal(false)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Project Settings Modal */}
      {showSettingsModal && (
        <div className="modal-overlay" onClick={() => setShowSettingsModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">Project Settings</div>
            <div className="form-group">
              <label className="form-label">Project Name</label>
              <input type="text" className="form-input" defaultValue={project.name} />
            </div>
            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea className="form-input" rows={3} defaultValue={project.description}></textarea>
            </div>
            <div className="form-group">
              <label className="form-label">Status</label>
              <select className="form-input" defaultValue={project.status}>
                <option>Active</option>
                <option>Planning</option>
                <option>On Hold</option>
                <option>Completed</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Visibility</label>
              <select className="form-input">
                <option>Public</option>
                <option>Private</option>
                <option>Team Only</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Notifications</label>
              <div style={{ display: 'flex', gap: '16px', marginTop: '8px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input type="checkbox" defaultChecked />
                  <span>Email updates</span>
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input type="checkbox" defaultChecked />
                  <span>Milestone alerts</span>
                </label>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setShowSettingsModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => {
                alert('Settings updated successfully!')
                setShowSettingsModal(false)
              }}>Save Changes</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
