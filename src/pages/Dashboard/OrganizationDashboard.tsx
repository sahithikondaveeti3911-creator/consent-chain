import { Plus } from 'lucide-react'
import { useState } from 'react'

export default function OrganizationDashboard() {
  const [selectedUser, setSelectedUser] = useState<string | null>(null)
  const [dataTypes, setDataTypes] = useState<string[]>([])
  const [duration, setDuration] = useState<number>(30)

  const dataTypeOptions = ['Email', 'Phone Number', 'Address', 'Purchase History', 'Location', 'Preferences']

  const mockRequests = [
    { id: '1', userAddress: '0x1234...5678', status: 'pending', requestedAt: new Date(Date.now() - 86400000) },
    { id: '2', userAddress: '0xABCD...EF12', status: 'approved', requestedAt: new Date(Date.now() - 172800000) },
    { id: '3', userAddress: '0x9876...5432', status: 'rejected', requestedAt: new Date(Date.now() - 259200000) },
  ]

  const toggleDataType = (dataType: string) => {
    setDataTypes((prev) => (prev.includes(dataType) ? prev.filter((d) => d !== dataType) : [...prev, dataType]))
  }

  return (
    <div style={{ animation: 'fadeIn 0.5s ease' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Organization Dashboard</h1>
        <p style={{ color: '#9ca3af' }}>Manage data requests and track user permissions</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
        {/* Request Form */}
        <div
          style={{
            backgroundColor: '#1a1a1a',
            border: '1px solid #2a2a2a',
            borderRadius: '0.75rem',
            padding: '1.5rem',
          }}
        >
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1.5rem' }}>Create Data Request</h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: '#9ca3af', fontSize: '0.9rem' }}>User Wallet Address</label>
              <input
                type="text"
                placeholder="Enter Algorand wallet address"
                value={selectedUser || ''}
                onChange={(e) => setSelectedUser(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  backgroundColor: '#2a2a2a',
                  border: '1px solid #3a3a3a',
                  borderRadius: '0.5rem',
                  color: '#e5e7eb',
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.75rem', color: '#9ca3af', fontSize: '0.9rem' }}>Select Data Types</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '0.5rem' }}>
                {dataTypeOptions.map((dataType) => (
                  <button
                    key={dataType}
                    onClick={() => toggleDataType(dataType)}
                    style={{
                      padding: '0.75rem 1rem',
                      borderRadius: '0.5rem',
                      border: '1px solid #3a3a3a',
                      backgroundColor: dataTypes.includes(dataType) ? 'rgba(139, 92, 246, 0.2)' : '#2a2a2a',
                      color: dataTypes.includes(dataType) ? '#a78bfa' : '#9ca3af',
                      cursor: 'pointer',
                      fontSize: '0.9rem',
                      fontWeight: dataTypes.includes(dataType) ? '600' : '500',
                      transition: 'all 0.3s ease',
                    }}
                    onMouseEnter={(e) => {
                      if (!dataTypes.includes(dataType)) {
                        e.currentTarget.style.borderColor = '#8b5cf6'
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!dataTypes.includes(dataType)) {
                        e.currentTarget.style.borderColor = '#3a3a3a'
                      }
                    }}
                  >
                    {dataTypes.includes(dataType) ? '✓' : '+'} {dataType}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: '#9ca3af', fontSize: '0.9rem' }}>Duration (days)</label>
              <input
                type="number"
                min="1"
                max="365"
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  backgroundColor: '#2a2a2a',
                  border: '1px solid #3a3a3a',
                  borderRadius: '0.5rem',
                  color: '#e5e7eb',
                }}
              />
            </div>

            <button
              style={{
                padding: '0.75rem 1.5rem',
                borderRadius: '0.5rem',
                backgroundColor: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
                border: 'none',
                color: 'white',
                fontWeight: '600',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              <Plus size={18} />
              Send Request
            </button>
          </div>
        </div>

        {/* Requests Status */}
        <div
          style={{
            backgroundColor: '#1a1a1a',
            border: '1px solid #2a2a2a',
            borderRadius: '0.75rem',
            padding: '1.5rem',
          }}
        >
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1.5rem' }}>Request Status</h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {mockRequests.map((request) => (
              <div
                key={request.id}
                style={{
                  backgroundColor: '#2a2a2a',
                  borderRadius: '0.5rem',
                  padding: '1rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div>
                  <div style={{ fontWeight: '600', color: '#e5e7eb', marginBottom: '0.25rem' }}>{request.userAddress}</div>
                  <div style={{ fontSize: '0.85rem', color: '#9ca3af' }}>Requested {request.requestedAt.toLocaleDateString()}</div>
                </div>
                <div
                  style={{
                    padding: '0.5rem 1rem',
                    borderRadius: '0.5rem',
                    backgroundColor: request.status === 'pending' ? '#f59e0b' : request.status === 'approved' ? '#10b981' : '#ef4444',
                    color: 'white',
                    fontSize: '0.85rem',
                    fontWeight: '600',
                    textTransform: 'capitalize',
                  }}
                >
                  {request.status}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
