import React, { useState } from 'react'
import { Image, Code, Settings, ChevronDown, ChevronRight, Zap } from 'lucide-react'

const OptimizationTip = ({ tip, variant = 'config' }) => {
  const [isExpanded, setIsExpanded] = useState(false)

  const typeConfig = {
    image: {
      icon: Image,
      iconColor: 'text-green-400',
      bgColor: 'bg-green-500/10',
      borderColor: 'border-green-500/20'
    },
    code: {
      icon: Code,
      iconColor: 'text-blue-400',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/20'
    },
    config: {
      icon: Settings,
      iconColor: 'text-purple-400',
      bgColor: 'bg-purple-500/10',
      borderColor: 'border-purple-500/20'
    }
  }

  const impactConfig = {
    High: 'text-red-400 bg-red-500/20',
    Medium: 'text-yellow-400 bg-yellow-500/20',
    Low: 'text-green-400 bg-green-500/20'
  }

  const effortConfig = {
    Low: 'text-green-400 bg-green-500/20',
    Medium: 'text-yellow-400 bg-yellow-500/20',
    High: 'text-red-400 bg-red-500/20'
  }

  const config = typeConfig[variant] || typeConfig.config
  const Icon = config.icon

  const getImplementationSteps = () => {
    switch (variant) {
      case 'image':
        return [
          'Go to your Webflow project settings',
          'Enable "Use WebP when supported" in the Image settings',
          'Review all images and compress large files',
          'Set up responsive image breakpoints',
          'Implement lazy loading for below-the-fold images'
        ]
      case 'code':
        return [
          'Review custom code blocks for unused JavaScript',
          'Minimize external script dependencies',
          'Use Webflow\'s built-in interactions instead of custom code when possible',
          'Enable Webflow\'s automatic minification',
          'Remove unused CSS classes and styles'
        ]
      case 'config':
        return [
          'Configure cache headers in your hosting settings',
          'Set up appropriate TTL values for static resources',
          'Enable compression (Gzip/Brotli)',
          'Implement browser caching policies',
          'Consider using a CDN for global distribution'
        ]
      default:
        return ['Follow the optimization guidelines provided']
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
            <div className={`w-10 h-10 rounded-lg ${config.bgColor} flex items-center justify-center`}>
              <Icon className={config.iconColor} size={20} />
            </div>
            <div>
              <div className="font-medium text-white">{tip.title}</div>
              <div className="text-dark-muted text-sm">{tip.description}</div>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Zap className="text-primary" size={16} />
              <span className="text-white font-medium">{tip.savings}</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${impactConfig[tip.impact]}`}>
                {tip.impact} Impact
              </span>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${effortConfig[tip.effort]}`}>
                {tip.effort} Effort
              </span>
            </div>
            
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
            <h4 className="font-medium text-white mb-3">Implementation Steps</h4>
            <ol className="space-y-2">
              {getImplementationSteps().map((step, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-primary/20 text-primary rounded-full flex items-center justify-center text-sm font-medium">
                    {index + 1}
                  </span>
                  <span className="text-dark-muted text-sm">{step}</span>
                </li>
              ))}
            </ol>
          </div>
          
          <div className="flex items-center justify-between pt-4 border-t border-dark-surface">
            <div className="text-xs text-dark-muted">
              Estimated time savings: {tip.savings}
            </div>
            <button className="text-primary hover:text-blue-400 text-sm font-medium">
              Mark as Implemented
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default OptimizationTip