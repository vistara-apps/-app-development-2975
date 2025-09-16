import React, { useState, useEffect } from 'react'
import { ArrowLeft, AlertTriangle, CheckCircle, Info, Zap, ExternalLink } from 'lucide-react'
import DashboardCard from './DashboardCard'
import DiagnosticItem from './DiagnosticItem'

const ScanResults = ({ project, onBack, onOptimize }) => {
  const [scanResults, setScanResults] = useState([])
  const [isScanning, setIsScanning] = useState(true)

  useEffect(() => {
    // Simulate scanning process
    const performScan = async () => {
      setIsScanning(true)
      
      // Simulate scan delay
      await new Promise(resolve => setTimeout(resolve, 3000))
      
      // Mock scan results
      const mockResults = [
        {
          scanResultId: '1',
          scanType: 'deployment',
          detectedIssue: 'DNS Configuration',
          severity: 'error',
          recommendation: 'Your CNAME record is not properly configured. Update your DNS settings to point to Webflow\'s servers.',
          status: 'unresolved'
        },
        {
          scanResultId: '2',
          scanType: 'ssl',
          detectedIssue: 'SSL Certificate',
          severity: 'warning',
          recommendation: 'SSL certificate is valid but expires in 30 days. Consider setting up auto-renewal.',
          status: 'unresolved'
        },
        {
          scanResultId: '3',
          scanType: 'performance',
          detectedIssue: 'Image Optimization',
          severity: 'info',
          recommendation: 'Several images are not optimized. Use WebP format and proper sizing for better performance.',
          status: 'unresolved'
        },
        {
          scanResultId: '4',
          scanType: 'seo',
          detectedIssue: 'Meta Descriptions',
          severity: 'info',
          recommendation: 'Some pages are missing meta descriptions. Add them to improve SEO.',
          status: 'resolved'
        }
      ]
      
      setScanResults(mockResults)
      setIsScanning(false)
    }
    
    performScan()
  }, [project])

  const severityCounts = scanResults.reduce((acc, result) => {
    acc[result.severity] = (acc[result.severity] || 0) + 1
    return acc
  }, {})

  if (isScanning) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center space-x-4">
          <button
            onClick={onBack}
            className="text-dark-muted hover:text-white transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-white">Scanning Project</h1>
            <p className="text-dark-muted">{project?.projectName}</p>
          </div>
        </div>

        <DashboardCard variant="detailed">
          <div className="p-12 text-center">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <h3 className="text-xl font-semibold text-white mb-2">Analyzing Your Project</h3>
            <p className="text-dark-muted">
              Checking deployment status, performance metrics, and potential issues...
            </p>
          </div>
        </DashboardCard>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={onBack}
            className="text-dark-muted hover:text-white transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-white">Scan Results</h1>
            <p className="text-dark-muted">{project?.projectName}</p>
          </div>
        </div>
        
        <button
          onClick={onOptimize}
          className="inline-flex items-center space-x-2 bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
        >
          <Zap size={16} />
          <span>Optimize Performance</span>
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <DashboardCard variant="summary">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center">
              <AlertTriangle className="text-red-400" size={24} />
            </div>
            <div>
              <div className="text-2xl font-bold text-white">{severityCounts.error || 0}</div>
              <div className="text-dark-muted">Critical Issues</div>
            </div>
          </div>
        </DashboardCard>

        <DashboardCard variant="summary">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center">
              <AlertTriangle className="text-yellow-400" size={24} />
            </div>
            <div>
              <div className="text-2xl font-bold text-white">{severityCounts.warning || 0}</div>
              <div className="text-dark-muted">Warnings</div>
            </div>
          </div>
        </DashboardCard>

        <DashboardCard variant="summary">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
              <Info className="text-blue-400" size={24} />
            </div>
            <div>
              <div className="text-2xl font-bold text-white">{severityCounts.info || 0}</div>
              <div className="text-dark-muted">Recommendations</div>
            </div>
          </div>
        </DashboardCard>
      </div>

      {/* Detailed Results */}
      <DashboardCard variant="detailed">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-white">Diagnostic Details</h2>
            <div className="flex items-center space-x-2 text-sm text-dark-muted">
              <span>Last scan:</span>
              <span>{new Date().toLocaleString()}</span>
            </div>
          </div>

          <div className="space-y-4">
            {scanResults.map((result) => (
              <DiagnosticItem
                key={result.scanResultId}
                result={result}
                variant={result.severity}
              />
            ))}
          </div>
        </div>
      </DashboardCard>

      {/* Quick Actions */}
      <DashboardCard variant="detailed">
        <div className="p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button className="flex items-center space-x-3 p-4 bg-dark-bg rounded-lg border border-dark-surface hover:border-primary transition-colors">
              <Zap className="text-primary" size={20} />
              <div className="text-left">
                <div className="font-medium text-white">Performance Optimization</div>
                <div className="text-dark-muted text-sm">Get detailed performance recommendations</div>
              </div>
            </button>
            
            <a
              href="https://university.webflow.com/lesson/custom-domains"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-3 p-4 bg-dark-bg rounded-lg border border-dark-surface hover:border-primary transition-colors"
            >
              <ExternalLink className="text-primary" size={20} />
              <div className="text-left">
                <div className="font-medium text-white">Deployment Guide</div>
                <div className="text-dark-muted text-sm">Learn about custom domain setup</div>
              </div>
            </a>
          </div>
        </div>
      </DashboardCard>
    </div>
  )
}

export default ScanResults