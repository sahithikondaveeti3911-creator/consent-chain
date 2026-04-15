import { AlertCircle, CheckCircle, Clock, XCircle } from 'lucide-react'
import { useState } from 'react'
import { useAppStore } from '../../store'

export default function ConsentRequestsPage() {
  const { userConsents } = useAppStore()
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all')

  const filteredRequests = userConsents.filter((req) => {
    if (filter === 'all') return true
    return req.status === filter
  })

  return (
    <div style={{ animation: 'fadeIn 0.5s ease' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Consent Requests</h1>
        <p style={{ color: '#9ca3af' }}>Manage and review data access requests from organizations</p>
      </div>

      {/* Filter Buttons */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
        {['all', 'pending', 'approved', 'rejected'].map((filterOption) => (
          <button
            key={filterOption}
            onClick={() => setFilter(filterOption as 'all' | 'pending' | 'approved' | 'rejected')}
            style={{
              padding: '0.75rem 1.5rem',
              borderRadius: '0.5rem',
              border: '1px solid #2a2a2a',
              backgroundColor: filter === filterOption ? 'rgba(139, 92, 246, 0.2)' : '#2a2a2a',
              color: filter === filterOption ? '#a78bfa' : '#9ca3af',
              fontWeight: filter === filterOption ? '600' : '500',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              textTransform: 'capitalize',
              whiteSpace: 'nowrap',
            }}
          >
            {filterOption}
          </button>
        ))}
      </div>

      {/* Requests List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {filteredRequests.length === 0 ? (
          <div
            style={{
              backgroundColor: '#2a2a2a',
              borderRadius: '0.75rem',
              padding: '3rem',
              textAlign: 'center',
              color: '#9ca3af',
            }}
          >
            <AlertCircle size={48} style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
            <p>No requests found in this category</p>
          </div>
        ) : (
          filteredRequests.map((request) => (
            <div
              key={request.id}
              style={{
                backgroundColor: '#1a1a1a',
                border: '1px solid #2a2a2a',
                borderRadius: '0.75rem',
                padding: '1.5rem',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#8b5cf6'
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(139, 92, 246, 0.2)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#2a2a2a'
                e.currentTarget.style.boxShadow = ''
              }}
            >
              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '2rem', alignItems: 'start' }}>
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      marginBottom: '1rem',
                    }}
                  >
                    <div
                      style={{
                        width: '50px',
                        height: '50px',
                        borderRadius: '50%',
                        backgroundColor: '#8b5cf6',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.5rem',
                      }}
                    >
                      🏢
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: '#e5e7eb' }}>{request.organizationName}</h3>
                      <p style={{ color: '#9ca3af', fontSize: '0.9rem' }}>{request.organizationAddress.slice(0, 10)}...</p>
                    </div>
                  </div>

                  <div style={{ marginBottom: '1rem' }}>
                    <p style={{ color: '#9ca3af', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Requesting access to:</p>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                      {request.dataTypes.map((dataType, idx) => (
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

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', fontSize: '0.9rem' }}>
                    <div>
                      <div style={{ color: '#6b7280', marginBottom: '0.25rem' }}>Duration</div>
                      <div style={{ color: '#e5e7eb', fontWeight: '500' }}>{request.duration} days</div>
                    </div>
                    <div>
                      <div style={{ color: '#6b7280', marginBottom: '0.25rem' }}>Requested</div>
                      <div style={{ color: '#e5e7eb', fontWeight: '500' }}>{request.requestedAt.toLocaleDateString()}</div>
                    </div>
                    <div>
                      <div style={{ color: '#6b7280', marginBottom: '0.25rem' }}>Expires</div>
                      <div style={{ color: '#e5e7eb', fontWeight: '500' }}>{request.expiresAt?.toLocaleDateString() || 'N/A'}</div>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.75rem 1rem',
                      borderRadius: '0.5rem',
                      backgroundColor: '#2a2a2a',
                      fontSize: '0.9rem',
                      fontWeight: '600',
                      marginBottom: '0.5rem',
                    }}
                  >
                    {request.status === 'pending' && (
                      <>
                        <Clock size={16} style={{ color: '#f59e0b' }} />
                        <span style={{ color: '#f59e0b' }}>Pending</span>
                      </>
                    )}
                    {request.status === 'approved' && (
                      <>
                        <CheckCircle size={16} style={{ color: '#10b981' }} />
                        <span style={{ color: '#10b981' }}>Approved</span>
                      </>
                    )}
                    {request.status === 'rejected' && (
                      <>
                        <XCircle size={16} style={{ color: '#ef4444' }} />
                        <span style={{ color: '#ef4444' }}>Rejected</span>
                      </>
                    )}
                  </div>

                  {request.status === 'pending' && (
                    <>
                      <button
                        style={{
                          padding: '0.75rem 1.5rem',
                          borderRadius: '0.5rem',
                          backgroundColor: '#10b981',
                          border: 'none',
                          color: 'white',
                          cursor: 'pointer',
                          fontWeight: '600',
                          transition: 'all 0.3s ease',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = '#059669'
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = '#10b981'
                        }}
                      >
                        Approve
                      </button>
                      <button
                        style={{
                          padding: '0.75rem 1.5rem',
                          borderRadius: '0.5rem',
                          backgroundColor: '#ef4444',
                          border: 'none',
                          color: 'white',
                          cursor: 'pointer',
                          fontWeight: '600',
                          transition: 'all 0.3s ease',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = '#dc2626'
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = '#ef4444'
                        }}
                      >
                        Reject
                      </button>
                    </>
                  )}

                  {request.status === 'approved' && (
                    <button
                      style={{
                        padding: '0.75rem 1.5rem',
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
                      Revoke
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
