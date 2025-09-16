import React, { useState, useEffect } from 'react'
import { ArrowLeft, Zap, Image, Code, Globe, TrendingUp } from 'lucide-react'
import DashboardCard from './DashboardCard'
import OptimizationTip from './OptimizationTip'

const PerformanceOptimizer = ({ project, onBack }) => {
  const [performanceData, setPerformanceData] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(true)

  useEffect(() => {
    // Simulate performance analysis
    const analyzePerformance = async () => {
      setIsAnalyzing(true)
      
      await new Promise(resolve => setTimeout(resolve, 2500))
      
      // Mock performance data
      const mockData = {
        overallScore: 78,
        metrics: {
          fcp: { value: 1.8, score: 85, unit: 's' },
          lcp: { value: 2.4, score: 75, unit: 's' },
          cls: { value: 0.12, score: 82, unit: '' },
          fid: { value: 95, score: 88, unit: 'ms' }
        },
        optimizations: [
          {
            id: '1',
            type: 'image',
            title: 'Optimize Images',
            description: 'Compress and convert images to modern formats like WebP',
            impact: 'High',
            savings: '1.2s',
            effort: 'Medium'
          },
          {
            id: '2',
            type: 'code',
            title: 'Minify CSS and JavaScript',
            description: 'Remove unnecessary characters and whitespace from code files',
            impact: 'Medium',
            savings: '0.4s',
            effort: 'Low'
          },
          {
            id: '3',
            type: 'config',
            title: 'Enable Browser Caching',
            description: 'Configure cache headers to store static resources locally',
            impact: 'High',
            savings: '2.1s',
            effort: 'Low'
          },
          {
            id: '4',
            type: 'image',
            title: 'Lazy Load Images',
            description: 'Load images only when they enter the viewport',
            impact: 'Medium',
            savings: '0.8s',
            effort: 'Medium'
          }
        ]
      }
      
      setPerformanceData(mockData)
      setIsAnalyzing(false)
    }
    
    analyzePerformance()
  }, [project])

  if (isAnalyzing) {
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
            <h1 className="text-3xl font-bold text-white">Performance Analysis</h1>
            <p className="text-dark-muted">{project?.projectName}</p>
          </div>
        </div>

        <DashboardCard variant="detailed">
          <div className="p-12 text-center">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <h3 className="text-xl font-semibold text-white mb-2">Analyzing Performance</h3>
            <p className="text-dark-muted">
              Running PageSpeed Insights and analyzing Core Web Vitals...
            </p>
          </div>
        </DashboardCard>
      </div>
    )
  }

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-green-400'
    if (score >= 70) return 'text-yellow-400'
    return 'text-red-400'
  }

  const getScoreBg = (score) => {
    if (score >= 90) return 'bg-green-500/20'
    if (score >= 70) return 'bg-yellow-500/20'
    return 'bg-red-500/20'
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button
          onClick={onBack}
          className="text-dark-muted hover:text-white transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-white">Performance Optimizer</h1>
          <p className="text-dark-muted">{project?.projectName}</p>
        </div>
      </div>

      {/* Performance Score */}
      <DashboardCard variant="detailed">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-white">Overall Performance Score</h2>
            <div className="flex items-center space-x-2">
              <TrendingUp className="text-primary" size={20} />
              <span className="text-dark-muted">PageSpeed Insights</span>
            </div>
          </div>
          
          <div className="flex items-center justify-center mb-8">
            <div className={`w-32 h-32 rounded-full ${getScoreBg(performanceData.overallScore)} flex items-center justify-center`}>
              <div className="text-center">
                <div className={`text-4xl font-bold ${getScoreColor(performanceData.overallScore)}`}>
                  {performanceData.overallScore}
                </div>
                <div className="text-dark-muted text-sm">Score</div>
              </div>
            </div>
          </div>

          {/* Core Web Vitals */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-dark-bg rounded-lg">
              <div className={`text-2xl font-bold ${getScoreColor(performanceData.metrics.fcp.score)}`}>
                {performanceData.metrics.fcp.value}{performanceData.metrics.fcp.unit}
              </div>
              <div className="text-dark-muted text-sm">First Contentful Paint</div>
            </div>
            
            <div className="text-center p-4 bg-dark-bg rounded-lg">
              <div className={`text-2xl font-bold ${getScoreColor(performanceData.metrics.lcp.score)}`}>
                {performanceData.metrics.lcp.value}{performanceData.metrics.lcp.unit}
              </div>
              <div className="text-dark-muted text-sm">Largest Contentful Paint</div>
            </div>
            
            <div className="text-center p-4 bg-dark-bg rounded-lg">
              <div className={`text-2xl font-bold ${getScoreColor(performanceData.metrics.cls.score)}`}>
                {performanceData.metrics.cls.value}
              </div>
              <div className="text-dark-muted text-sm">Cumulative Layout Shift</div>
            </div>
            
            <div className="text-center p-4 bg-dark-bg rounded-lg">
              <div className={`text-2xl font-bold ${getScoreColor(performanceData.metrics.fid.score)}`}>
                {performanceData.metrics.fid.value}{performanceData.metrics.fid.unit}
              </div>
              <div className="text-dark-muted text-sm">First Input Delay</div>
            </div>
          </div>
        </div>
      </DashboardCard>

      {/* Optimization Recommendations */}
      <DashboardCard variant="detailed">
        <div className="p-6">
          <h2 className="text-xl font-semibold text-white mb-6">Optimization Recommendations</h2>
          
          <div className="space-y-4">
            {performanceData.optimizations.map((optimization) => (
              <OptimizationTip
                key={optimization.id}
                tip={optimization}
                variant={optimization.type}
              />
            ))}
          </div>
        </div>
      </DashboardCard>

      {/* Implementation Guide */}
      <DashboardCard variant="detailed">
        <div className="p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Quick Implementation Tips</h3>
          
          <div className="grid gap-4">
            <div className="flex items-start space-x-3 p-4 bg-dark-bg rounded-lg">
              <Image className="text-primary mt-1" size={20} />
              <div>
                <h4 className="font-medium text-white mb-1">Image Optimization in Webflow</h4>
                <p className="text-dark-muted text-sm">
                  Use Webflow's built-in responsive images feature and enable WebP format in your project settings.
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3 p-4 bg-dark-bg rounded-lg">
              <Code className="text-primary mt-1" size={20} />
              <div>
                <h4 className="font-medium text-white mb-1">Code Optimization</h4>
                <p className="text-dark-muted text-sm">
                  Webflow automatically minifies CSS and JavaScript. Remove unused interactions and clean up custom code.
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3 p-4 bg-dark-bg rounded-lg">
              <Globe className="text-primary mt-1" size={20} />
              <div>
                <h4 className="font-medium text-white mb-1">Hosting Optimization</h4>
                <p className="text-dark-muted text-sm">
                  Consider Webflow's hosting with global CDN or integrate with a service like Cloudflare for better caching.
                </p>
              </div>
            </div>
          </div>
        </div>
      </DashboardCard>
    </div>
  )
}

export default PerformanceOptimizer