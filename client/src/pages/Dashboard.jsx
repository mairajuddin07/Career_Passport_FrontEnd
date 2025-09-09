import React from 'react'
import TopBar from '../components/TopBar'
import SideBar from '../components/SideBar'
import { Outlet } from 'react-router-dom'
import './dashboard.css'   // Custom CSS import

export default function Dashboard() {
  return (
    <div className="dashboard-container">
      <TopBar />
      <div className="dashboard-main">
        <SideBar />
        <div className="dashboard-content">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
