import { Navigate, Route, Routes } from 'react-router-dom'
import { useAppStore } from '../store'

// Pages
import AboutPage from '../pages/About'
import ActivePermissionsPage from '../pages/Dashboard/ActivePermissions'
import ConsentRequestsPage from '../pages/Dashboard/ConsentRequests'
import History from '../pages/Dashboard/History'
import OrganizationDashboard from '../pages/Dashboard/OrganizationDashboard'
import UserDashboard from '../pages/Dashboard/UserDashboard'
import LandingPage from '../pages/Landing'
import TransparencyPage from '../pages/Transparency'

import Navbar from './Navbar'
import Sidebar from './Sidebar'

export default function AppContent() {
  const { isAuthenticated, userRole } = useAppStore()

  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    )
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#0a0a0a' }}>
      <Sidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <main style={{ flex: 1, overflow: 'auto', padding: '2rem', maxHeight: 'calc(100vh - 80px)' }}>
          <Routes>
            {userRole === 'user' && (
              <>
                <Route path="/dashboard" element={<UserDashboard />} />
                <Route path="/consent-requests" element={<ConsentRequestsPage />} />
                <Route path="/permissions" element={<ActivePermissionsPage />} />
                <Route path="/history" element={<History />} />
              </>
            )}
            {userRole === 'organization' && (
              <>
                <Route path="/org-dashboard" element={<OrganizationDashboard />} />
              </>
            )}
            <Route path="/transparency" element={<TransparencyPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="*" element={<Navigate to={userRole === 'organization' ? '/org-dashboard' : '/dashboard'} replace />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
