import React, { useState } from 'react'
import { ArrowLeft, Globe, ExternalLink } from 'lucide-react'
import DashboardCard from './DashboardCard'

const ProjectSetup = ({ onProjectCreate, onBack }) => {
  const [formData, setFormData] = useState({
    projectName: '',
    webflowSiteId: '',
    customDomain: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    onProjectCreate(formData)
    setIsSubmitting(false)
  }

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button
          onClick={onBack}
          className="text-dark-muted hover:text-white transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-white">Add New Project</h1>
          <p className="text-dark-muted">Connect your Webflow site for analysis and optimization</p>
        </div>
      </div>

      {/* Setup Form */}
      <DashboardCard variant="detailed">
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Project Name
              </label>
              <input
                type="text"
                required
                value={formData.projectName}
                onChange={(e) => handleInputChange('projectName', e.target.value)}
                placeholder="My Awesome Website"
                className="w-full bg-dark-bg border border-dark-surface rounded-lg px-4 py-3 text-white placeholder-dark-muted focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Webflow Site URL or ID
              </label>
              <input
                type="text"
                required
                value={formData.webflowSiteId}
                onChange={(e) => handleInputChange('webflowSiteId', e.target.value)}
                placeholder="https://mysite.webflow.io or site-id"
                className="w-full bg-dark-bg border border-dark-surface rounded-lg px-4 py-3 text-white placeholder-dark-muted focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Custom Domain (Optional)
              </label>
              <input
                type="text"
                value={formData.customDomain}
                onChange={(e) => handleInputChange('customDomain', e.target.value)}
                placeholder="www.mysite.com"
                className="w-full bg-dark-bg border border-dark-surface rounded-lg px-4 py-3 text-white placeholder-dark-muted focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {/* Integration Info */}
          <div className="bg-dark-bg rounded-lg p-4 border border-dark-surface">
            <div className="flex items-start space-x-3">
              <Globe className="text-primary mt-1" size={20} />
              <div>
                <h3 className="font-medium text-white mb-1">Webflow Integration</h3>
                <p className="text-dark-muted text-sm mb-2">
                  FramerFlow will analyze your site's deployment status, performance metrics, and provide optimization recommendations.
                </p>
                <a 
                  href="https://university.webflow.com/article/webflow-api" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1 text-primary hover:text-blue-400 text-sm"
                >
                  <span>Learn about Webflow API</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting || !formData.projectName || !formData.webflowSiteId}
            className="w-full bg-primary hover:bg-blue-600 disabled:bg-dark-surface disabled:text-dark-muted text-white py-3 rounded-lg font-medium transition-colors"
          >
            {isSubmitting ? 'Analyzing Project...' : 'Start Analysis'}
          </button>
        </form>
      </DashboardCard>
    </div>
  )
}

export default ProjectSetup