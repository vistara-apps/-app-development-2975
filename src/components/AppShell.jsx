import React from 'react'
import { Globe, Zap, BookOpen, Settings, User, Search } from 'lucide-react'

const AppShell = ({ children, user, currentView, onViewChange }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Globe },
    { id: 'performance', label: 'Performance', icon: Zap },
    { id: 'guides', label: 'Guides', icon: BookOpen },
    { id: 'settings', label: 'Settings', icon: Settings },
  ]

  return (
    <div className="min-h-screen bg-dark-bg">
      {/* Header */}
      <header className="border-b border-dark-surface bg-dark-bg">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="text-2xl font-bold text-white">
                FramerFlow
              </div>
              <div className="hidden md:flex items-center space-x-1 bg-dark-surface rounded-lg p-1">
                {navItems.map((item) => {
                  const Icon = item.icon
                  return (
                    <button
                      key={item.id}
                      onClick={() => onViewChange(item.id)}
                      className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        currentView === item.id
                          ? 'bg-primary text-white'
                          : 'text-dark-muted hover:text-white hover:bg-dark-bg'
                      }`}
                    >
                      <Icon size={16} />
                      <span>{item.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-dark-muted" size={16} />
                <input
                  type="text"
                  placeholder="Search projects..."
                  className="bg-dark-surface border border-dark-surface rounded-lg pl-10 pr-4 py-2 text-white placeholder-dark-muted focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <User size={16} className="text-white" />
                </div>
                <div className="hidden md:block">
                  <div className="text-sm font-medium text-white">{user.email}</div>
                  <div className="text-xs text-dark-muted capitalize">{user.subscriptionTier} Plan</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-8">
        {children}
      </main>
    </div>
  )
}

export default AppShell