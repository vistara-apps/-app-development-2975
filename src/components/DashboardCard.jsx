import React from 'react'
import { clsx } from 'clsx'

const DashboardCard = ({ children, variant = 'default', className }) => {
  const baseClasses = 'bg-dark-surface rounded-lg shadow-card border border-dark-surface/50'
  
  const variantClasses = {
    default: 'p-6',
    summary: 'p-6',
    detailed: ''
  }

  return (
    <div className={clsx(baseClasses, variantClasses[variant], className)}>
      {children}
    </div>
  )
}

export default DashboardCard