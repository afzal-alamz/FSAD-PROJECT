# Research Collaboration Platform

A comprehensive web-based platform for academic research collaboration, built with React and TypeScript.

## 🎯 Project Overview

This platform is designed to support collaboration among academic researchers by providing tools for:
- **Project Management**: Create, track, and manage research projects
- **Document Sharing**: Upload, organize, and share research documents
- **Team Communication**: Real-time messaging and collaboration tools
- **Milestone Tracking**: Monitor project progress and deadlines

## 👥 User Roles

### Admin
- Manage research projects across the platform
- Facilitate document sharing and organization
- Coordinate communication between research teams
- Add/remove team members from projects
- View analytics and platform statistics

### Researcher
- Collaborate on assigned projects
- Share research materials and documents
- Track project milestones and progress
- Communicate with team members
- Upload and access project documents

## 🚀 Features

### Project Management
- Create and manage research projects
- Assign team members and roles
- Track project progress with visual indicators
- Set and monitor milestones
- Filter and search projects

### Document Repository
- Upload documents with categorization
- Grid and list view options
- Search and filter capabilities
- Storage management
- File sharing across teams

### Communication
- Real-time messaging interface
- Team and direct conversations
- File sharing in chats
- Member management
- Conversation search

### Dashboard
- Role-specific dashboards (Admin/Researcher)
- Quick statistics and metrics
- Recent activity feed
- Upcoming milestones
- Quick actions panel

## 🛠️ Technology Stack

- **Frontend Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **Routing**: React Router v6
- **Styling**: Custom CSS with CSS Variables
- **HTTP Client**: Axios (configured for future API integration)

## 📦 Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```
   The application will open at `http://localhost:3000`

3. **Build for Production**
   ```bash
   npm run build
   ```

4. **Preview Production Build**
   ```bash
   npm run preview
   ```

## 🔐 Demo Credentials

### Admin Account
- **Email**: admin@university.edu
- **Password**: admin123

### Researcher Account
- **Email**: john@university.edu
- **Password**: user123

### Create Your Own Account
Click "Create New Account" on the login page to register with your own credentials.

**Email Format Required**: name123@domain.com (e.g., alex2130@gmail.com)

## 🔑 Authentication Features

### User Registration
- Create new accounts with email validation
- Email format: name123@domain.com (letters followed by optional numbers)
- Duplicate email detection
- Password confirmation
- Role selection (Admin/Researcher)
- Minimum 6-character password requirement

### Password Recovery
- **Forgot Password**: Click "Forgot Password?" on login page
- **Email Verification**: System checks if email is registered
- **Password Reset**: Create a new password securely
- Accounts are stored in browser localStorage

### Login System
- Supports both demo accounts and registered users
- Session persistence using localStorage
- Role-based dashboard routing

## 📁 Project Structure

```
src/
├── components/          # Reusable components
│   ├── Header.tsx
│   └── Sidebar.tsx
├── pages/              # Page components
│   ├── Login.tsx
│   ├── AdminDashboard.tsx
│   ├── ResearcherDashboard.tsx
│   ├── Projects.tsx
│   ├── ProjectDetail.tsx
│   ├── Documents.tsx
│   └── Communication.tsx
├── App.tsx             # Main app component with routing
├── main.tsx           # Entry point
└── index.css          # Global styles
```

## 🎨 Key Features by Page

### Login Page
- Credential-based authentication
- Demo account quick access
- Responsive design

### Dashboards
- **Admin**: Platform statistics, project overview, quick actions
- **Researcher**: Personal project tracking, milestones, activity feed

### Projects
- Comprehensive project listing
- Detailed project views
- Team member management
- Milestone tracking timeline
- Document management per project

### Documents
- Centralized document repository
- Multiple view modes (grid/list)
- Category-based organization
- Storage statistics
- Quick upload interface

### Communication
- Three-panel layout: conversations, messages, details
- Real-time message interface
- Team member visibility
- Shared files tracking

## 🔧 Configuration

The application uses Vite for development and building. Configuration can be modified in:
- `vite.config.ts` - Vite configuration
- `tsconfig.json` - TypeScript configuration
- `package.json` - Project dependencies and scripts

## 🎨 Theming

The application uses CSS variables for consistent theming. Main colors:
- **Primary**: Blue (#2563eb)
- **Secondary**: Green (#10b981)
- **Danger**: Red (#ef4444)
- **Warning**: Orange (#f59e0b)

Modify these in `src/index.css` under `:root` selector.

## 📱 Responsive Design

The platform is designed to be responsive:
- Desktop-first approach
- Tablet-optimized layouts
- Mobile-friendly views
- Flexible grid systems

## 🔮 Future Enhancements

- Backend API integration
- Real-time WebSocket communication
- Advanced search with filters
- File preview functionality
- Email notifications
- Calendar integration
- Advanced analytics dashboard
- Export capabilities
- Multi-language support

## 📄 License

This project is created as part of FSAD-PS47 coursework.

## 👨‍💻 Development

### Running Lint
```bash
npm run lint
```

### Building for Production
```bash
npm run build
```

The production build will be in the `dist` folder.

## 🤝 Contributing

This is an academic project. For suggestions or improvements, please contact the development team.

---

**Note**: This is a frontend-only implementation. For full functionality, integrate with a backend API service that handles authentication, data persistence, and real-time communication.
