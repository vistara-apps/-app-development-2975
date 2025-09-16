import React, { useState } from 'react'
import { AlertTriangle, CheckCircle, Info, ChevronDown, ChevronRight, ExternalLink } from 'lucide-react'

const DiagnosticItem = ({ result, variant = 'info' }) => {
  const [isExpanded, setIsExpanded] = useState(false)

  const severityConfig = {
    error: {
      icon: AlertTriangle,
      iconColor: 'text-red-400',
      bgColor: 'bg-red-500/10',
      borderColor: 'border-red-500/20'
    },
    warning: {
      icon: AlertTriangle,
      iconColor: 'text-yellow-400',
      bgColor: 'bg-yellow-500/10',
      borderColor: 'border-yellow-500/20'
    },
    info: {
      icon: Info,
      iconColor: 'text-blue-400',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/20'
    }
  }

  const config = severityConfig[variant] || severityConfig.info
  const Icon = config.icon

  const getActionButton = () => {
    switch (result.scanType) {
      case 'deployment':
        return (
          <a
            href="https://university.webflow.com/lesson/custom-domains"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-1 text-primary hover:text-blue-400 text-sm font-medium"
          >
            <span>Fix DNS Settings</span>
            <ExternalLink size={12} />
          </a>
        )
      case 'ssl':
        return (
          <button className="text-primary hover:text-blue-400 text-sm font-medium">
            Configure SSL
          </button>
        )
      case 'performance':
        return (
          <button className="text-primary hover:text-blue-400 text-sm font-medium">
            Optimize Images
          </button>
        )
      default:
        return (
          <button className="text-primary hover:text-blue-400 text-sm font-medium">
            Learn More
          </button>
        )
    }
  }

  return (
    <div className={`rounded-lg border ${config.bgColor} ${config.borderColor} transition-all duration-200`}>
      <div
        className="p-4 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`w-8 h-8 rounded-lg ${config.bgColor} flex items-center justify-center`}>
              <Icon className={config.iconColor} size={16} />
            </div>
            <div>
              <div className="font-medium text-white">{result.detectedIssue}</div>
              <div className="text-dark-muted text-sm capitalize">{result.scanType} • {result.severity}</div>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            {result.status === 'resolved' && (
              <CheckCircle className="text-green-400" size={16} />
            )}
            {isExpanded ? (
              <ChevronDown className="text-dark-muted" size={16} />
            ) : (
              <ChevronRight className="text-dark-muted" size={16} />
            )}
          </div>
        </div>
      </div>

      {isExpanded && (
        <div className="border-t border-dark-surface p-4 space-y-4">
          <div>
            <h4 className="font-medium text-white mb-2">Recommendation</h4>
            <p className="text-dark-muted text-sm leading-relaxed">
              {result.recommendation}
            </p>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="text-xs text-dark-muted">
              Issue ID: {result.scanResultId}
            </div>
            {getActionButton()}
          </div>
        </div>
      )}
    </div>
  )
}

export default DiagnosticItem