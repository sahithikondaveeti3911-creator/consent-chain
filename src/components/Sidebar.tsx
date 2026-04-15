import { Building2, ChevronRight, FileText, History, Home, Info, Lock, Network } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { useAppStore } from '../store'

export default function Sidebar() {
  const location = useLocation()
  const { userRole, sidebarOpen } = useAppStore()

  const isActive = (path: string) => location.pathname === path

  const userMenuItems = [
    { icon: Home, label: 'Dashboard', path: '/dashboard' },
    { icon: FileText, label: 'Consent Requests', path: '/consent-requests' },
    { icon: Lock, label: 'Active Permissions', path: '/permissions' },
    { icon: History, label: 'History', path: '/history' },
    { icon: Network, label: 'Blockchain', path: '/transparency' },
  ]

  const orgMenuItems = [
    { icon: Building2, label: 'Dashboard', path: '/org-dashboard' },
    { icon: Network, label: 'Blockchain', path: '/transparency' },
  ]

  const commonMenuItems = [{ icon: Info, label: 'About', path: '/about' }]

  const menuItems = userRole === 'organization' ? orgMenuItems : userMenuItems

  return (
    <aside
      style={{
        width: sidebarOpen ? '280px' : '80px',
        backgroundColor: '#1a1a1a',
        borderRight: '1px solid #2a2a2a',
        padding: '2rem 1rem',
        height: '100vh',
        overflowY: 'auto',
        transition: 'width 0.3s ease',
        position: 'sticky',
        top: 0,
      }}
    >
      <div style={{ marginBottom: '2rem' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.5rem',
            fontSize: '1.5rem',
            fontWeight: 'bold',
            background: 'linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            justifyContent: sidebarOpen ? 'flex-start' : 'center',
          }}
        >
          🔒
          {sidebarOpen && 'Block'}
        </div>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              padding: '1rem',
              borderRadius: '0.5rem',
              backgroundColor: isActive(item.path) ? 'rgba(139, 92, 246, 0.2)' : 'transparent',
              color: isActive(item.path) ? '#a78bfa' : '#9ca3af',
              fontSize: '0.95rem',
              fontWeight: isActive(item.path) ? '600' : '500',
              transition: 'all 0.3s ease',
              textDecoration: 'none',
              borderLeft: isActive(item.path) ? '3px solid #8b5cf6' : '3px solid transparent',
              cursor: 'pointer',
            }}
            onMouseEnter={(e) => {
              if (!isActive(item.path)) {
                e.currentTarget.style.backgroundColor = 'rgba(139, 92, 246, 0.1)'
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive(item.path)) {
                e.currentTarget.style.backgroundColor = 'transparent'
              }
            }}
          >
            <item.icon size={20} style={{ flexShrink: 0 }} />
            {sidebarOpen && <span>{item.label}</span>}
            {sidebarOpen && isActive(item.path) && <ChevronRight size={16} style={{ marginLeft: 'auto' }} />}
          </Link>
        ))}

        <div style={{ height: '1px', backgroundColor: '#2a2a2a', margin: '1rem 0' }} />

        {commonMenuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              padding: '1rem',
              borderRadius: '0.5rem',
              backgroundColor: isActive(item.path) ? 'rgba(139, 92, 246, 0.2)' : 'transparent',
              color: isActive(item.path) ? '#a78bfa' : '#9ca3af',
              fontSize: '0.95rem',
              fontWeight: isActive(item.path) ? '600' : '500',
              transition: 'all 0.3s ease',
              textDecoration: 'none',
              borderLeft: isActive(item.path) ? '3px solid #8b5cf6' : '3px solid transparent',
              cursor: 'pointer',
            }}
            onMouseEnter={(e) => {
              if (!isActive(item.path)) {
                e.currentTarget.style.backgroundColor = 'rgba(139, 92, 246, 0.1)'
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive(item.path)) {
                e.currentTarget.style.backgroundColor = 'transparent'
              }
            }}
          >
            <item.icon size={20} style={{ flexShrink: 0 }} />
            {sidebarOpen && <span>{item.label}</span>}
            {sidebarOpen && isActive(item.path) && <ChevronRight size={16} style={{ marginLeft: 'auto' }} />}
          </Link>
        ))}
      </nav>
    </aside>
  )
}
