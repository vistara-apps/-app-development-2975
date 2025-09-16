import React, { useState } from 'react'
import AppShell from './components/AppShell'
import Dashboard from './components/Dashboard'
import ProjectSetup from './components/ProjectSetup'
import ScanResults from './components/ScanResults'
import PerformanceOptimizer from './components/PerformanceOptimizer'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [user, setUser] = useState({
    email: 'demo@example.com',
    subscriptionTier: 'pro'
  })
  const [projects, setProjects] = useState([])
  const [selectedProject, setSelectedProject] = useState(null)

  const handleProjectCreate = (project) => {
    const newProject = {
      ...project,
      projectId: Date.now().toString(),
      lastScanDate: new Date().toISOString(),
      deploymentStatus: 'pending',
      performanceScore: null
    }
    setProjects([...projects, newProject])
    setSelectedProject(newProject)
    setCurrentView('scan-results')
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <Dashboard 
            projects={projects}
            onProjectSelect={(project) => {
              setSelectedProject(project)
              setCurrentView('scan-results')
            }}
            onNewProject={() => setCurrentView('project-setup')}
          />
        )
      case 'project-setup':
        return (
          <ProjectSetup 
            onProjectCreate={handleProjectCreate}
            onBack={() => setCurrentView('dashboard')}
          />
        )
      case 'scan-results':
        return (
          <ScanResults 
            project={selectedProject}
            onBack={() => setCurrentView('dashboard')}
            onOptimize={() => setCurrentView('performance')}
          />
        )
      case 'performance':
        return (
          <PerformanceOptimizer 
            project={selectedProject}
            onBack={() => setCurrentView('scan-results')}
          />
        )
      default:
        return <Dashboard projects={projects} onNewProject={() => setCurrentView('project-setup')} />
    }
  }

  return (
    <AppShell 
      user={user}
      currentView={currentView}
      onViewChange={setCurrentView}
    >
      {renderCurrentView()}
    </AppShell>
  )
}

export default App