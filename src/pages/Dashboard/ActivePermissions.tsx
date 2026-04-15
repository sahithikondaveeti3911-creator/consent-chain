import { AlertTriangle, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useAppStore } from '../../store'

export default function ActivePermissionsPage() {
  const { userPermissions, addNotification } = useAppStore()
  const [showRevokeWarning, setShowRevokeWarning] = useState<string | null>(null)

  const handleRevokePermission = (permId: string, orgName: string) => {
    setShowRevokeWarning(null)
    addNotification({
      id: Date.now().toString(),
      type: 'approval',
      title: 'Permission Revoked',
      message: `Access revoked for ${orgName}`,
      timestamp: new Date(),
      read: false,
    })
  }

  const handleRevokeAll = () => {
    addNotification({
      id: Date.now().toString(),
      type: 'approval',
      title: 'Emergency Revoke Activated',
      message: 'All permissions have been revoked',
      timestamp: new Date(),
      read: false,
    })
  }

  const activePermissions = userPermissions.filter((p) => !p.revoked)

  const isExpiringSoon = (expiresAt: Date) => {
    const daysUntilExpiry = (expiresAt.getTime() - Date.now()) / (1000 * 60 * 60 * 24)
    return daysUntilExpiry <= 7 && daysUntilExpiry > 0
  }

  return (
    <div style={{ animation: 'fadeIn 0.5s ease' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Active Permissions</h1>
        <p style={{ color: '#9ca3af' }}>Manage your granted permissions and data access controls</p>
      </div>

      {/* Emergency Revoke Button */}
      <div style={{ marginBottom: '2rem' }}>
        <button
          onClick={() => {
            if (window.confirm('Are you sure? This will revoke ALL permissions immediately.')) {
              handleRevokeAll()
            }
          }}
          style={{
            padding: '0.75rem 1.5rem',
            borderRadius: '0.5rem',
            backgroundColor: '#dc2626',
            border: 'none',
            color: 'white',
            cursor: 'pointer',
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            transition: 'all 0.3s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#b91c1c'
            e.currentTarget.style.transform = 'scale(1.05)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#dc2626'
            e.currentTarget.style.transform = 'scale(1)'
          }}
        >
          <AlertTriangle size={18} />
          Emergency Revoke All
        </button>
      </div>

      {/* Permissions Grid */}
      {activePermissions.length === 0 ? (
        <div
          style={{
            backgroundColor: '#2a2a2a',
            borderRadius: '0.75rem',
            padding: '3rem',
            textAlign: 'center',
            color: '#9ca3af',
          }}
        >
          <p>No active permissions. Organizations can request access to your data.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {activePermissions.map((permission) => (
            <div
              key={permission.id}
              style={{
                backgroundColor: '#1a1a1a',
                border: '1px solid #2a2a2a',
                borderRadius: '0.75rem',
                padding: '1.5rem',
                transition: 'all 0.3s ease',
                borderLeftWidth: '4px',
                borderLeftColor: isExpiringSoon(permission.expiresAt) ? '#f59e0b' : '#8b5cf6',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(139, 92, 246, 0.2)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = ''
              }}
            >
              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '2rem', alignItems: 'start' }}>
                <div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '1rem' }}>{permission.organizationName}</h3>

                  <div style={{ marginBottom: '1rem' }}>
                    <p style={{ color: '#9ca3af', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                      <strong>Approved Data Types:</strong>
                    </p>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                      {permission.dataTypes.map((dataType, idx) => (
                        <span
                          key={idx}
                          style={{
                            backgroundColor: 'rgba(139, 92, 246, 0.1)',
                            border: '1px solid rgba(139, 92, 246, 0.2)',
                            borderRadius: '1rem',
                            padding: '0.35rem 0.75rem',
                            fontSize: '0.85rem',
                            color: '#a78bfa',
                          }}
                        >
                          {dataType}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                      gap: '1rem',
                      fontSize: '0.9rem',
                    }}
                  >
                    <div>
                      <div style={{ color: '#6b7280', marginBottom: '0.25rem' }}>Granted On</div>
                      <div style={{ color: '#e5e7eb', fontWeight: '500' }}>{permission.grantedAt.toLocaleDateString()}</div>
                    </div>
                    <div>
                      <div style={{ color: '#6b7280', marginBottom: '0.25rem' }}>Expires On</div>
                      <div style={{ color: isExpiringSoon(permission.expiresAt) ? '#f59e0b' : '#e5e7eb', fontWeight: '500' }}>
                        {permission.expiresAt.toLocaleDateString()}
                        {isExpiringSoon(permission.expiresAt) && (
                          <span style={{ color: '#f59e0b', marginLeft: '0.5rem' }}>⚠ Expiring soon</span>
                        )}
                      </div>
                    </div>
                    <div>
                      <div style={{ color: '#6b7280', marginBottom: '0.25rem' }}>Days Remaining</div>
                      <div style={{ color: '#e5e7eb', fontWeight: '500' }}>
                        {Math.ceil((permission.expiresAt.getTime() - Date.now()) / (1000 * 60 * 60 * 24))} days
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setShowRevokeWarning(permission.id)}
                  style={{
                    padding: '0.75rem 1rem',
                    borderRadius: '0.5rem',
                    backgroundColor: 'rgba(239, 68, 68, 0.1)',
                    border: '1px solid rgba(239, 68, 68, 0.3)',
                    color: '#ef4444',
                    cursor: 'pointer',
                    fontWeight: '600',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    transition: 'all 0.3s ease',
                    whiteSpace: 'nowrap',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.2)'
                    e.currentTarget.style.borderColor = 'rgba(239, 68, 68, 0.5)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.1)'
                    e.currentTarget.style.borderColor = 'rgba(239, 68, 68, 0.3)'
                  }}
                >
                  <Trash2 size={16} />
                  Revoke
                </button>
              </div>

              {/* Revoke Confirmation */}
              {showRevokeWarning === permission.id && (
                <div
                  style={{
                    marginTop: '1rem',
                    padding: '1rem',
                    backgroundColor: 'rgba(239, 68, 68, 0.1)',
                    borderRadius: '0.5rem',
                    border: '1px solid rgba(239, 68, 68, 0.3)',
                  }}
                >
                  <p style={{ color: '#ef4444', marginBottom: '0.75rem', fontWeight: '500' }}>
                    Are you sure? This action cannot be undone.
                  </p>
                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <button
                      onClick={() => handleRevokePermission(permission.id, permission.organizationName)}
                      style={{
                        padding: '0.5rem 1rem',
                        borderRadius: '0.5rem',
                        backgroundColor: '#dc2626',
                        border: 'none',
                        color: 'white',
                        cursor: 'pointer',
                        fontWeight: '600',
                        transition: 'all 0.3s ease',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#b91c1c'
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = '#dc2626'
                      }}
                    >
                      Confirm Revoke
                    </button>
                    <button
                      onClick={() => setShowRevokeWarning(null)}
                      style={{
                        padding: '0.5rem 1rem',
                        borderRadius: '0.5rem',
                        backgroundColor: '#2a2a2a',
                        border: '1px solid #3a3a3a',
                        color: '#e5e7eb',
                        cursor: 'pointer',
                        fontWeight: '600',
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
