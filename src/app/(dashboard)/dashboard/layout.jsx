import React from 'react'

function DashboardLayout({children}) {
  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      <h2>Sidebar</h2>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  )
}

export default DashboardLayout
