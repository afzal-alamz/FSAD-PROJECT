import { useState, useEffect } from 'react'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import './Projects.css'

interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'researcher'
}

interface ProjectsProps {
  user: User
  onLogout: () => void
}

interface Project {
  id: number
  name: string
  description: string
  lead: string
  members: number
  status: string
  startDate: string
  endDate: string
  progress: number
}

const defaultProjects: Project[] = [
  {
    id: 1,
    name: 'AI in Climate Science',
    description: 'Machine learning models for climate prediction',
    lead: 'Dr. Sarah Smith',
    members: 12,
    status: 'Active',
    startDate: '2025-09-01',
    endDate: '2026-08-31',
    progress: 65,
  },
  {
    id: 2,
    name: 'Quantum Computing Applications',
    description: 'Exploring quantum algorithms for drug discovery',
    lead: 'Dr. John Johnson',
    members: 8,
    status: 'Active',
    startDate: '2025-10-15',
    endDate: '2026-09-30',
    progress: 40,
  },
  {
    id: 3,
    name: 'Genomic Analysis Framework',
    description: 'Advanced tools for genomic data analysis',
    lead: 'Dr. Emily Williams',
    members: 15,
    status: 'Planning',
    startDate: '2026-02-01',
    endDate: '2027-01-31',
    progress: 15,
  },
  {
    id: 4,
    name: 'Deep Learning in Medical Imaging',
    description: 'Neural networks for disease detection',
    lead: 'Dr. Michael Brown',
    members: 10,
    status: 'Active',
    startDate: '2025-08-01',
    endDate: '2026-07-31',
    progress: 75,
  },
]

export default function Projects({ user, onLogout }: ProjectsProps) {
  const [projects, setProjects] = useState<Project[]>([])
  const [filterStatus, setFilterStatus] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [editingProjectId, setEditingProjectId] = useState<number | null>(null)
  
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    lead: '',
    startDate: '',
    endDate: '',
  })

  // Load projects from localStorage on mount
  useEffect(() => {
    const savedProjects = localStorage.getItem('projects')
    if (savedProjects) {
      setProjects(JSON.parse(savedProjects))
    } else {
      // Initialize with default projects
      localStorage.setItem('projects', JSON.stringify(defaultProjects))
      setProjects(defaultProjects)
    }
  }, [])

  // Handle form input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  // Handle project creation or update
  const handleCreateProject = () => {
    if (!formData.name || !formData.description || !formData.lead || !formData.startDate || !formData.endDate) {
      alert('Please fill in all required fields')
      return
    }

    if (isEditing && editingProjectId) {
      // Update existing project
      const updatedProjects = projects.map(project => 
        project.id === editingProjectId
          ? {
              ...project,
              name: formData.name,
              description: formData.description,
              lead: formData.lead,
              startDate: formData.startDate,
              endDate: formData.endDate,
            }
          : project
      )
      setProjects(updatedProjects)
      localStorage.setItem('projects', JSON.stringify(updatedProjects))
      alert('Project updated successfully!')
    } else {
      // Create new project
      const newProject: Project = {
        id: Date.now(), // Use timestamp as unique ID
        name: formData.name,
        description: formData.description,
        lead: formData.lead,
        members: 1, // Default to 1 (the lead)
        status: 'Planning', // Default status
        startDate: formData.startDate,
        endDate: formData.endDate,
        progress: 0, // Default progress
      }

      const updatedProjects = [...projects, newProject]
      setProjects(updatedProjects)
      localStorage.setItem('projects', JSON.stringify(updatedProjects))
      alert('Project created successfully!')
    }

    // Reset form and close modal
    setFormData({
      name: '',
      description: '',
      lead: '',
      startDate: '',
      endDate: '',
    })
    setShowCreateModal(false)
    setIsEditing(false)
    setEditingProjectId(null)
  }

  // Handle edit button click
  const handleEditProject = (project: Project) => {
    setFormData({
      name: project.name,
      description: project.description,
      lead: project.lead,
      startDate: project.startDate,
      endDate: project.endDate,
    })
    setEditingProjectId(project.id)
    setIsEditing(true)
    setShowCreateModal(true)
  }

  // Handle delete button click
  const handleDeleteProject = (projectId: number) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      const updatedProjects = projects.filter(project => project.id !== projectId)
      setProjects(updatedProjects)
      localStorage.setItem('projects', JSON.stringify(updatedProjects))
      alert('Project deleted successfully!')
    }
  }

  // Handle modal close
  const handleCloseModal = () => {
    setShowCreateModal(false)
    setIsEditing(false)
    setEditingProjectId(null)
    setFormData({
      name: '',
      description: '',
      lead: '',
      startDate: '',
      endDate: '',
    })
  }

  const filteredProjects = projects.filter((project) => {
    const matchStatus = filterStatus === 'All' || project.status === filterStatus
    const matchSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       project.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchStatus && matchSearch
  })

  return (
    <div className="app-container">
      <Sidebar userRole={user.role} />
      <div className="main-content">
        <Header user={user} onLogout={onLogout} />
        <div className="content">
          <div className="page-header">
            <div>
              <h1>{user.role === 'admin' ? 'Manage Projects' : 'My Projects'}</h1>
              <p>{user.role === 'admin' ? 'Oversee all research projects and team assignments' : 'View and manage your research projects'}</p>
            </div>
            {user.role === 'admin' && (
              <button className="btn btn-primary" onClick={() => setShowCreateModal(true)}>
                ➕ New Project
              </button>
            )}
          </div>

          {/* Filters */}
          <div className="card">
            <div className="filters">
              <div className="filter-group">
                <label className="form-label">Search Projects</label>
                <input
                  type="text"
                  placeholder="Search by name or description..."
                  className="form-input"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="filter-group">
                <label className="form-label">Filter by Status</label>
                <select
                  className="form-input"
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                >
                  <option>All</option>
                  <option>Active</option>
                  <option>Planning</option>
                  <option>Completed</option>
                </select>
              </div>
            </div>
          </div>

          {/* Projects Grid */}
          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <div key={project.id} className="project-card detailed">
                <div className="project-card-header">
                  <h3>{project.name}</h3>
                  <span className={`badge badge-${project.status.toLowerCase()}`}>
                    {project.status}
                  </span>
                </div>
                <p className="project-description">{project.description}</p>
                
                <div className="project-info">
                  <div className="info-item">
                    <span className="info-label">Lead Researcher</span>
                    <span className="info-value">{project.lead}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Team Members</span>
                    <span className="info-value">{project.members}</span>
                  </div>
                </div>

                <div className="project-timeline">
                  <span className="timeline-label">Timeline</span>
                  <span className="timeline-dates">
                    {new Date(project.startDate).toLocaleDateString()} - {new Date(project.endDate).toLocaleDateString()}
                  </span>
                </div>

                <div className="progress-section">
                  <div className="progress-label">
                    <span>Project Progress</span>
                    <span>{project.progress}%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${project.progress}%` }}></div>
                  </div>
                </div>

                <div className="project-actions">
                  <a href={`/projects/${project.id}`} className="btn btn-outline btn-small">
                    View Details
                  </a>
                  {user.role === 'admin' && (
                    <>
                      <button 
                        className="btn btn-outline btn-small" 
                        onClick={() => handleEditProject(project)}
                      >
                        Edit
                      </button>
                      <button 
                        className="btn btn-outline btn-small" 
                        onClick={() => handleDeleteProject(project.id)}
                        style={{ color: '#dc2626' }}
                      >
                        Delete
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="empty-state">
              <div className="empty-icon">📭</div>
              <h3>No projects found</h3>
              <p>Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </div>

      {/* Create/Edit Project Modal */}
      {showCreateModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">{isEditing ? 'Edit Project' : 'Create New Project'}</div>
            <div className="form-group">
              <label className="form-label">Project Name</label>
              <input 
                type="text" 
                name="name"
                className="form-input" 
                placeholder="Enter project name"
                value={formData.name}
                onChange={handleInputChange}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea 
                name="description"
                className="form-input" 
                rows={3} 
                placeholder="Project description..."
                value={formData.description}
                onChange={handleInputChange}
              ></textarea>
            </div>
            <div className="form-group">
              <label className="form-label">Lead Researcher</label>
              <input 
                type="text" 
                name="lead"
                className="form-input" 
                placeholder="Select researcher"
                value={formData.lead}
                onChange={handleInputChange}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Start Date</label>
              <input 
                type="date" 
                name="startDate"
                className="form-input"
                value={formData.startDate}
                onChange={handleInputChange}
              />
            </div>
            <div className="form-group">
              <label className="form-label">End Date</label>
              <input 
                type="date" 
                name="endDate"
                className="form-input"
                value={formData.endDate}
                onChange={handleInputChange}
              />
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={handleCloseModal}>Cancel</button>
              <button className="btn btn-primary" onClick={handleCreateProject}>
                {isEditing ? 'Update Project' : 'Create Project'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
