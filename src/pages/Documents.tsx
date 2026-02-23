import { useState } from 'react'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import './Documents.css'

interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'researcher'
}

interface DocumentsProps {
  user: User
  onLogout: () => void
}

export default function Documents({ user, onLogout }: DocumentsProps) {
  const [documents] = useState([
    { id: 1, name: 'Climate_Model_2025.pdf', project: 'AI in Climate Science', uploadedBy: 'Dr. Smith', date: '2026-02-15', size: '4.2MB', type: 'pdf', category: 'Research' },
    { id: 2, name: 'Dataset_Analysis.xlsx', project: 'AI in Climate Science', uploadedBy: 'Dr. Chen', date: '2026-02-10', size: '12.5MB', type: 'excel', category: 'Data' },
    { id: 3, name: 'Project_Proposal.docx', project: 'Quantum Computing', uploadedBy: 'Dr. Johnson', date: '2026-02-05', size: '2.8MB', type: 'doc', category: 'Proposal' },
    { id: 4, name: 'Genomic_Sequences.csv', project: 'Genomic Analysis', uploadedBy: 'Dr. Williams', date: '2026-02-01', size: '156MB', type: 'csv', category: 'Data' },
    { id: 5, name: 'Meeting_Notes_Feb.pdf', project: 'AI in Climate Science', uploadedBy: 'Dr. Smith', date: '2026-01-28', size: '1.2MB', type: 'pdf', category: 'Notes' },
    { id: 6, name: 'Algorithm_Presentation.pptx', project: 'Quantum Computing', uploadedBy: 'Dr. Johnson', date: '2026-01-25', size: '8.9MB', type: 'ppt', category: 'Presentation' },
  ])

  const [filterCategory, setFilterCategory] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  const filteredDocuments = documents.filter((doc) => {
    const matchCategory = filterCategory === 'All' || doc.category === filterCategory
    const matchSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       doc.project.toLowerCase().includes(searchTerm.toLowerCase())
    return matchCategory && matchSearch
  })

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'pdf': return '📕'
      case 'doc': return '📘'
      case 'excel': return '📗'
      case 'csv': return '📊'
      case 'ppt': return '📙'
      default: return '📄'
    }
  }

  return (
    <div className="app-container">
      <Sidebar userRole={user.role} />
      <div className="main-content">
        <Header user={user} onLogout={onLogout} />
        <div className="content">
          <div className="page-header">
            <div>
              <h1>Document Repository</h1>
              <p>Manage and share research documents across projects</p>
            </div>
            <button className="btn btn-primary" onClick={() => setShowUploadModal(true)}>
              ➕ Upload Document
            </button>
          </div>

          {/* Filters and Search */}
          <div className="card">
            <div className="document-controls">
              <div className="filter-group">
                <label className="form-label">Search Documents</label>
                <input
                  type="text"
                  placeholder="Search by name or project..."
                  className="form-input"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="filter-group">
                <label className="form-label">Category</label>
                <select
                  className="form-input"
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                >
                  <option>All</option>
                  <option>Research</option>
                  <option>Data</option>
                  <option>Proposal</option>
                  <option>Notes</option>
                  <option>Presentation</option>
                </select>
              </div>
              <div className="filter-group">
                <label className="form-label">View Mode</label>
                <div className="view-toggle">
                  <button 
                    className={`btn ${viewMode === 'grid' ? 'btn-primary' : 'btn-outline'} btn-small`}
                    onClick={() => setViewMode('grid')}
                  >
                    🔲 Grid
                  </button>
                  <button 
                    className={`btn ${viewMode === 'list' ? 'btn-primary' : 'btn-outline'} btn-small`}
                    onClick={() => setViewMode('list')}
                  >
                    📋 List
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Documents Display */}
          {viewMode === 'grid' ? (
            <div className="documents-grid">
              {filteredDocuments.map((doc) => (
                <div key={doc.id} className="document-card">
                  <div className="document-card-icon">{getFileIcon(doc.type)}</div>
                  <div className="document-card-body">
                    <h3 className="document-card-title">{doc.name}</h3>
                    <div className="document-card-project">
                      <span className="badge badge-active">{doc.project}</span>
                    </div>
                    <div className="document-card-meta">
                      <span className="badge badge-success">{doc.category}</span>
                      <span>{doc.size}</span>
                    </div>
                    <div className="document-card-footer">
                      <div className="document-card-user">
                        <span>{doc.uploadedBy}</span>
                        <span>{new Date(doc.date).toLocaleDateString()}</span>
                      </div>
                      <div className="document-card-actions">
                        <button className="btn-icon" title="Download">📥</button>
                        <button className="btn-icon" title="View">👁️</button>
                        <button className="btn-icon" title="Share">🔗</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="card">
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Project</th>
                    <th>Category</th>
                    <th>Uploaded By</th>
                    <th>Date</th>
                    <th>Size</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredDocuments.map((doc) => (
                    <tr key={doc.id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span>{getFileIcon(doc.type)}</span>
                          <span style={{ fontWeight: 500 }}>{doc.name}</span>
                        </div>
                      </td>
                      <td>{doc.project}</td>
                      <td>
                        <span className="badge badge-success">{doc.category}</span>
                      </td>
                      <td>{doc.uploadedBy}</td>
                      <td>{new Date(doc.date).toLocaleDateString()}</td>
                      <td>{doc.size}</td>
                      <td>
                        <div style={{ display: 'flex', gap: '4px' }}>
                          <button className="btn btn-outline btn-small">Download</button>
                          <button className="btn btn-outline btn-small">View</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {filteredDocuments.length === 0 && (
            <div className="empty-state">
              <div className="empty-icon">📭</div>
              <h3>No documents found</h3>
              <p>Try adjusting your search or filters</p>
            </div>
          )}

          {/* Storage Stats */}
          <div className="card">
            <div className="card-header">Storage Overview</div>
            <div className="storage-stats">
              <div className="storage-info">
                <span>Total Storage Used</span>
                <span style={{ fontSize: '24px', fontWeight: 700 }}>186.5 GB / 500 GB</span>
              </div>
              <div className="progress-bar" style={{ height: '12px' }}>
                <div className="progress-fill" style={{ width: '37%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="modal-overlay" onClick={() => setShowUploadModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">Upload Document</div>
            <div className="form-group">
              <label className="form-label">Select Project</label>
              <select className="form-input">
                <option>AI in Climate Science</option>
                <option>Quantum Computing Applications</option>
                <option>Genomic Analysis Framework</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Category</label>
              <select className="form-input">
                <option>Research</option>
                <option>Data</option>
                <option>Proposal</option>
                <option>Notes</option>
                <option>Presentation</option>
              </select>
            </div>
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
    </div>
  )
}
