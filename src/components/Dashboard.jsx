import React from 'react'
import { Plus, Globe, AlertTriangle, CheckCircle, Clock } from 'lucide-react'
import DashboardCard from './DashboardCard'

const Dashboard = ({ projects, onProjectSelect, onNewProject }) => {
  const stats = {
    totalProjects: projects.length,
    activeIssues: projects.filter(p => p.deploymentStatus === 'error').length,
    optimized: projects.filter(p => p.performanceScore > 90).length,
    lastScan: projects.length > 0 ? new Date().toLocaleDateString() : 'Never'
  }

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-extrabold text-white">
          Effortless Deployment & Optimization
          <span className="block text-primary">for Webflow Creators</span>
        </h1>
        <p className="text-xl text-dark-muted max-w-3xl mx-auto">
          Get instant diagnostics and actionable advice for your Webflow deployment errors and performance optimization.
        </p>
        <button
          onClick={onNewProject}
          className="inline-flex items-center space-x-2 bg-primary hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
        >
          <Plus size={20} />
          <span>Add New Project</span>
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard variant="summary">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
              <Globe className="text-primary" size={24} />
            </div>
            <div>
              <div className="text-2xl font-bold text-white">{stats.totalProjects}</div>
              <div className="text-dark-muted">Total Projects</div>
            </div>
          </div>
        </DashboardCard>

        <DashboardCard variant="summary">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center">
              <AlertTriangle className="text-red-400" size={24} />
            </div>
            <div>
              <div className="text-2xl font-bold text-white">{stats.activeIssues}</div>
              <div className="text-dark-muted">Active Issues</div>
            </div>
          </div>
        </DashboardCard>

        <DashboardCard variant="summary">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
              <CheckCircle className="text-green-400" size={24} />
            </div>
            <div>
              <div className="text-2xl font-bold text-white">{stats.optimized}</div>
              <div className="text-dark-muted">Optimized Sites</div>
            </div>
          </div>
        </DashboardCard>

        <DashboardCard variant="summary">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
              <Clock className="text-accent" size={24} />
            </div>
            <div>
              <div className="text-2xl font-bold text-white">{stats.lastScan}</div>
              <div className="text-dark-muted">Last Scan</div>
            </div>
          </div>
        </DashboardCard>
      </div>

      {/* Projects List */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">Your Projects</h2>
          {projects.length > 0 && (
            <button
              onClick={onNewProject}
              className="text-primary hover:text-blue-400 font-medium"
            >
              Add Project
            </button>
          )}
        </div>

        {projects.length === 0 ? (
          <DashboardCard variant="detailed">
            <div className="text-center py-12">
              <Globe className="mx-auto text-dark-muted mb-4" size={48} />
              <h3 className="text-xl font-semibold text-white mb-2">No projects yet</h3>
              <p className="text-dark-muted mb-6">
                Get started by adding your first Webflow project for analysis.
              </p>
              <button
                onClick={onNewProject}
                className="bg-primary hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
              >
                Add Your First Project
              </button>
            </div>
          </DashboardCard>
        ) : (
          <div className="grid gap-4">
            {projects.map((project) => (
              <DashboardCard key={project.projectId} variant="detailed">
                <div className="flex items-center justify-between p-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                      <Globe className="text-primary" size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">{project.projectName}</h3>
                      <p className="text-dark-muted">{project.webflowSiteId}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        project.deploymentStatus === 'success' 
                          ? 'bg-green-500/20 text-green-400'
                          : project.deploymentStatus === 'error'
                          ? 'bg-red-500/20 text-red-400'
                          : 'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {project.deploymentStatus}
                      </div>
                      <div className="text-dark-muted text-sm mt-1">
                        Last scan: {new Date(project.lastScanDate).toLocaleDateString()}
                      </div>
                    </div>
                    
                    <button
                      onClick={() => onProjectSelect(project)}
                      className="bg-dark-surface hover:bg-dark-bg text-white px-4 py-2 rounded-lg font-medium transition-colors"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </DashboardCard>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard