import { AlertCircle, Clock, Eye, FileText, Lock, Shield, TrendingUp } from 'lucide-react'
import { useAppStore } from '../../store'

export default function UserDashboard() {
  const { privacyScore, userConsents } = useAppStore()

  const activeConsents = userConsents.filter((c) => c.status === 'approved').length
  const pendingRequests = userConsents.filter((c) => c.status === 'pending').length

  // Mock analytics
  const recentActivity = [
    { id: '1', type: 'consent_granted', org: 'TechCorp', date: new Date(Date.now() - 86400000) },
    {
      id: '2',
      type: 'consent_revoked',
      org: 'DataInc',
      date: new Date(Date.now() - 172800000),
    },
    { id: '3', type: 'request_received', org: 'Analytics Pro', date: new Date(Date.now() - 259200000) },
  ]

  const stats = [
    {
      icon: Shield,
      label: 'Privacy Score',
      value: `${privacyScore}%`,
      change: '+5%',
      color: '#8b5cf6',
    },
    {
      icon: Clock,
      label: 'Active Permissions',
      value: activeConsents.toString(),
      subText: `${pendingRequests} pending`,
      color: '#06b6d4',
    },
    {
      icon: AlertCircle,
      label: 'Suspicious Alerts',
      value: '0',
      subText: 'All clear',
      color: '#10b981',
    },
    {
      icon: TrendingUp,
      label: 'Data Shared',
      value: `${activeConsents} requests`,
      subText: 'This month',
      color: '#f59e0b',
    },
  ]

  return (
    <div style={{ animation: 'fadeIn 0.5s ease' }}>
      {/* Header */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Welcome Back, User</h1>
        <p style={{ color: '#9ca3af' }}>Track your data permissions and manage your privacy settings</p>
      </div>

      {/* Stats Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1.5rem',
          marginBottom: '3rem',
        }}
      >
        {stats.map((stat, idx) => (
          <div
            key={idx}
            style={{
              backgroundColor: '#1a1a1a',
              border: '1px solid #2a2a2a',
              borderRadius: '0.75rem',
              padding: '1.5rem',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = stat.color
              e.currentTarget.style.boxShadow = `0 4px 20px ${stat.color}20`
              e.currentTarget.style.transform = 'translateY(-2px)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#2a2a2a'
              e.currentTarget.style.boxShadow = ''
              e.currentTarget.style.transform = 'translateY(0)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ color: '#9ca3af', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{stat.label}</div>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#e5e7eb', marginBottom: '0.25rem' }}>{stat.value}</div>
                {stat.subText && <div style={{ fontSize: '0.85rem', color: '#6b7280' }}>{stat.subText}</div>}
              </div>
              <stat.icon size={32} style={{ color: stat.color, opacity: 0.6 }} />
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', gap: '2rem' }}>
        {/* Recent Activity */}
        <div
          style={{
            backgroundColor: '#1a1a1a',
            border: '1px solid #2a2a2a',
            borderRadius: '0.75rem',
            padding: '1.5rem',
          }}
        >
          <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Recent Activity</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {recentActivity.map((activity) => (
              <div
                key={activity.id}
                style={{
                  backgroundColor: '#2a2a2a',
                  borderRadius: '0.5rem',
                  padding: '1rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderLeft: '3px solid #8b5cf6',
                }}
              >
                <div>
                  <div style={{ fontWeight: '500', color: '#e5e7eb', marginBottom: '0.25rem' }}>
                    {activity.type === 'consent_granted' && '✓ Consent Granted'}
                    {activity.type === 'consent_revoked' && '✗ Consent Revoked'}
                    {activity.type === 'request_received' && '📬 Request Received'}
                  </div>
                  <div style={{ fontSize: '0.9rem', color: '#9ca3af' }}>{activity.org}</div>
                </div>
                <div style={{ fontSize: '0.85rem', color: '#6b7280' }}>{activity.date.toLocaleDateString()}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div
          style={{
            backgroundColor: '#1a1a1a',
            border: '1px solid #2a2a2a',
            borderRadius: '0.75rem',
            padding: '1.5rem',
          }}
        >
          <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Quick Actions</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <button
              style={{
                backgroundColor: '#2a2a2a',
                border: '1px solid #3a3a3a',
                borderRadius: '0.5rem',
                padding: '1rem',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#8b5cf6'
                e.currentTarget.style.backgroundColor = 'rgba(139, 92, 246, 0.1)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#3a3a3a'
                e.currentTarget.style.backgroundColor = '#2a2a2a'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <FileText size={20} style={{ color: '#a78bfa' }} />
                <div>
                  <div style={{ fontWeight: '600', color: '#e5e7eb' }}>Review Requests</div>
                  <div style={{ fontSize: '0.85rem', color: '#9ca3af' }}>{pendingRequests} pending authorization</div>
                </div>
              </div>
            </button>

            <button
              style={{
                backgroundColor: '#2a2a2a',
                border: '1px solid #3a3a3a',
                borderRadius: '0.5rem',
                padding: '1rem',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#8b5cf6'
                e.currentTarget.style.backgroundColor = 'rgba(139, 92, 246, 0.1)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#3a3a3a'
                e.currentTarget.style.backgroundColor = '#2a2a2a'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Lock size={20} style={{ color: '#a78bfa' }} />
                <div>
                  <div style={{ fontWeight: '600', color: '#e5e7eb' }}>Manage Permissions</div>
                  <div style={{ fontSize: '0.85rem', color: '#9ca3af' }}>Adjust access controls</div>
                </div>
              </div>
            </button>

            <button
              style={{
                backgroundColor: '#2a2a2a',
                border: '1px solid #3a3a3a',
                borderRadius: '0.5rem',
                padding: '1rem',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#8b5cf6'
                e.currentTarget.style.backgroundColor = 'rgba(139, 92, 246, 0.1)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#3a3a3a'
                e.currentTarget.style.backgroundColor = '#2a2a2a'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Eye size={20} style={{ color: '#a78bfa' }} />
                <div>
                  <div style={{ fontWeight: '600', color: '#e5e7eb' }}>View Analytics</div>
                  <div style={{ fontSize: '0.85rem', color: '#9ca3af' }}>Track your privacy data</div>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
