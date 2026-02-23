import { useState } from 'react'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import './Communication.css'

interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'researcher'
}

interface CommunicationProps {
  user: User
  onLogout: () => void
}

export default function Communication({ user, onLogout }: CommunicationProps) {
  const [conversations] = useState([
    { id: 1, name: 'AI Climate Team', project: 'AI in Climate Science', lastMessage: 'Updated the data analysis...', time: '10:30 AM', unread: 3, members: 8 },
    { id: 2, name: 'Dr. Johnson', project: 'Direct Message', lastMessage: 'Can we schedule a meeting?', time: 'Yesterday', unread: 1, members: 1 },
    { id: 3, name: 'Quantum Research Group', project: 'Quantum Computing', lastMessage: 'Check out the new prototype', time: 'Yesterday', unread: 0, members: 6 },
    { id: 4, name: 'Genomics Team', project: 'Genomic Analysis', lastMessage: 'Milestone completed!', time: '2 days ago', unread: 0, members: 12 },
  ])

  const [selectedConversation, setSelectedConversation] = useState(conversations[0])

  const [messages, setMessages] = useState([
    { id: 1, sender: 'Dr. Sarah Smith', message: 'Good morning team! I\'ve uploaded the latest dataset to the project repository.', time: '9:15 AM', isSelf: false },
    { id: 2, sender: 'Dr. Emily Chen', message: 'Thanks Sarah! I\'ll start the analysis this afternoon.', time: '9:30 AM', isSelf: false },
    { id: 3, sender: user.name, message: 'Perfect timing! I just finished reviewing the preliminary results.', time: '10:00 AM', isSelf: true },
    { id: 4, sender: 'Dr. Mark Johnson', message: 'Great work everyone. Let\'s schedule a sync meeting for tomorrow.', time: '10:15 AM', isSelf: false },
    { id: 5, sender: user.name, message: 'Updated the data analysis model. The accuracy improved by 12%.', time: '10:30 AM', isSelf: true },
  ])

  const [newMessage, setNewMessage] = useState('')

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const newMsg = {
        id: messages.length + 1,
        sender: user.name,
        message: newMessage.trim(),
        time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
        isSelf: true
      }
      setMessages([...messages, newMsg])
      setNewMessage('')
    }
  }

  return (
    <div className="app-container">
      <Sidebar userRole={user.role} />
      <div className="main-content">
        <Header user={user} onLogout={onLogout} />
        <div className="content communication-layout">
          {/* Conversations List */}
          <div className="conversations-panel">
            <div className="conversations-header">
              <h2>Messages</h2>
              <button className="btn btn-primary btn-small">➕ New</button>
            </div>
            <div className="conversations-list">
              {conversations.map((conv) => (
                <div
                  key={conv.id}
                  className={`conversation-item ${selectedConversation.id === conv.id ? 'active' : ''}`}
                  onClick={() => setSelectedConversation(conv)}
                >
                  <div className="conversation-avatar">
                    {conv.name.charAt(0)}
                  </div>
                  <div className="conversation-info">
                    <div className="conversation-name">
                      {conv.name}
                      {conv.unread > 0 && <span className="unread-badge">{conv.unread}</span>}
                    </div>
                    <div className="conversation-project">{conv.project}</div>
                    <div className="conversation-preview">{conv.lastMessage}</div>
                  </div>
                  <div className="conversation-time">{conv.time}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Messages Area */}
          <div className="messages-panel">
            <div className="messages-header">
              <div>
                <h2>{selectedConversation.name}</h2>
                <p>{selectedConversation.members} members • {selectedConversation.project}</p>
              </div>
              <div className="message-actions">
                <button className="btn btn-outline btn-small">📹 Call</button>
                <button className="btn btn-outline btn-small">ℹ️ Info</button>
              </div>
            </div>

            <div className="messages-container">
              {messages.map((msg) => (
                <div key={msg.id} className={`message ${msg.isSelf ? 'message-self' : ''}`}>
                  {!msg.isSelf && (
                    <div className="message-avatar">
                      {msg.sender.charAt(0)}
                    </div>
                  )}
                  <div className="message-content">
                    {!msg.isSelf && <div className="message-sender">{msg.sender}</div>}
                    <div className="message-bubble">
                      {msg.message}
                    </div>
                    <div className="message-time">{msg.time}</div>
                  </div>
                  {msg.isSelf && (
                    <div className="message-avatar message-avatar-self">
                      {msg.sender.charAt(0)}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="message-input-container">
              <button className="btn-icon-large">📎</button>
              <button className="btn-icon-large">😊</button>
              <input
                type="text"
                placeholder="Type your message..."
                className="message-input"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              />
              <button className="btn btn-primary" onClick={handleSendMessage}>
                Send ➤
              </button>
            </div>
          </div>

          {/* Details Panel */}
          <div className="details-panel">
            <div className="details-header">
              <h3>Details</h3>
            </div>

            <div className="details-section">
              <h4>Team Members ({selectedConversation.members})</h4>
              <div className="members-list-compact">
                <div className="member-compact">
                  <div className="member-avatar-small">SS</div>
                  <span>Dr. Sarah Smith</span>
                </div>
                <div className="member-compact">
                  <div className="member-avatar-small">EC</div>
                  <span>Dr. Emily Chen</span>
                </div>
                <div className="member-compact">
                  <div className="member-avatar-small">MJ</div>
                  <span>Dr. Mark Johnson</span>
                </div>
                <div className="member-compact">
                  <div className="member-avatar-small">JR</div>
                  <span>{user.name}</span>
                </div>
              </div>
            </div>

            <div className="details-section">
              <h4>Shared Files</h4>
              <div className="shared-files">
                <div className="file-item-compact">
                  <span>📄</span>
                  <span>Analysis_Report.pdf</span>
                </div>
                <div className="file-item-compact">
                  <span>📊</span>
                  <span>Dataset_Feb.csv</span>
                </div>
                <div className="file-item-compact">
                  <span>📘</span>
                  <span>Meeting_Notes.docx</span>
                </div>
              </div>
            </div>

            <div className="details-section">
              <h4>Options</h4>
              <div className="options-list">
                <button className="option-button">🔕 Mute Notifications</button>
                <button className="option-button">📌 Pin Conversation</button>
                <button className="option-button">🔍 Search Messages</button>
                <button className="option-button">⚙️ Settings</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
