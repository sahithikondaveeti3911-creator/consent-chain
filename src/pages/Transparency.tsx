import { Check, Copy, ExternalLink } from 'lucide-react'
import { useState } from 'react'

export default function TransparencyPage() {
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const mockTransactions = [
    {
      id: 'XYZ123ABC456DEF789GHI',
      type: 'Consent Granted',
      org: 'TechCorp Inc',
      timestamp: new Date(Date.now() - 86400000),
      dataTypes: ['Email', 'Phone'],
      duration: 90,
      blockHeight: 45234,
      confirmed: true,
    },
    {
      id: 'ABC789XYZ456DEFGHI123',
      type: 'Consent Revoked',
      org: 'DataInc',
      timestamp: new Date(Date.now() - 172800000),
      dataTypes: ['Address'],
      duration: 0,
      blockHeight: 45123,
      confirmed: true,
    },
    {
      id: 'DEFGHI987XYZ654ABC123',
      type: 'Request Submitted',
      org: 'Analytics Pro',
      timestamp: new Date(Date.now() - 259200000),
      dataTypes: ['Location', 'Preferences'],
      duration: 60,
      blockHeight: 45012,
      confirmed: true,
    },
  ]

  const handleCopyTxId = (txId: string) => {
    navigator.clipboard.writeText(txId)
    setCopiedId(txId)
    setTimeout(() => setCopiedId(null), 2000)
  }

  return (
    <div style={{ animation: 'fadeIn 0.5s ease' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Blockchain Transparency</h1>
        <p style={{ color: '#9ca3af', marginBottom: '2rem' }}>
          View all consent transactions on the Algorand blockchain - complete immutability and transparency
        </p>
      </div>

      {/* Blockchain Stats */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1.5rem',
          marginBottom: '3rem',
        }}
      >
        {[
          { label: 'Total Transactions', value: mockTransactions.length },
          { label: 'Confirmed', value: mockTransactions.filter((t) => t.confirmed).length },
          { label: 'Smart Contract', value: 'Deployed' },
          { label: 'Network', value: 'Algorand' },
        ].map((stat, idx) => (
          <div
            key={idx}
            style={{
              backgroundColor: '#1a1a1a',
              border: '1px solid #2a2a2a',
              borderRadius: '0.75rem',
              padding: '1.5rem',
              textAlign: 'center',
            }}
          >
            <div style={{ color: '#9ca3af', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{stat.label}</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#a78bfa' }}>{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Transaction Logs */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem' }}>Recent Transactions</h2>

        {mockTransactions.map((tx) => (
          <div
            key={tx.id}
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
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'start' }}>
              {/* Left Side - Info */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                  {tx.type === 'Consent Granted' && (
                    <div
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        backgroundColor: '#10b981',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.2rem',
                      }}
                    >
                      ✓
                    </div>
                  )}
                  {tx.type === 'Consent Revoked' && (
                    <div
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        backgroundColor: '#ef4444',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.2rem',
                      }}
                    >
                      ✗
                    </div>
                  )}
                  {tx.type === 'Request Submitted' && (
                    <div
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        backgroundColor: '#f59e0b',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.2rem',
                      }}
                    >
                      📬
                    </div>
                  )}
                  <div>
                    <h3 style={{ fontWeight: '600', color: '#e5e7eb', marginBottom: '0.25rem' }}>{tx.type}</h3>
                    <p style={{ color: '#9ca3af', fontSize: '0.9rem' }}>{tx.org}</p>
                  </div>
                </div>

                <div
                  style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', marginBottom: '1rem', fontSize: '0.9rem' }}
                >
                  <div>
                    <div style={{ color: '#6b7280', marginBottom: '0.25rem' }}>Timestamp</div>
                    <div style={{ color: '#e5e7eb', fontWeight: '500' }}>{tx.timestamp.toLocaleString()}</div>
                  </div>
                  <div>
                    <div style={{ color: '#6b7280', marginBottom: '0.25rem' }}>Duration</div>
                    <div style={{ color: '#e5e7eb', fontWeight: '500' }}>{tx.duration} days</div>
                  </div>
                </div>

                <div>
                  <div style={{ color: '#6b7280', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Data Types</div>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {tx.dataTypes.map((dataType, idx) => (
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
              </div>

              {/* Right Side - Blockchain Info */}
              <div>
                <div style={{ backgroundColor: '#2a2a2a', borderRadius: '0.75rem', padding: '1rem', marginBottom: '1rem' }}>
                  <div style={{ fontSize: '0.85rem', color: '#9ca3af', marginBottom: '0.5rem' }}>Transaction ID</div>
                  <div
                    style={{
                      backgroundColor: '#1a1a1a',
                      borderRadius: '0.5rem',
                      padding: '0.75rem',
                      fontSize: '0.75rem',
                      fontFamily: 'monospace',
                      color: '#a78bfa',
                      wordBreak: 'break-all',
                      marginBottom: '0.75rem',
                    }}
                  >
                    {tx.id}
                  </div>
                  <button
                    onClick={() => handleCopyTxId(tx.id)}
                    style={{
                      width: '100%',
                      padding: '0.5rem',
                      borderRadius: '0.5rem',
                      backgroundColor: 'rgba(139, 92, 246, 0.1)',
                      border: '1px solid rgba(139, 92, 246, 0.2)',
                      color: '#a78bfa',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem',
                      fontSize: '0.85rem',
                      transition: 'all 0.3s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(139, 92, 246, 0.2)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(139, 92, 246, 0.1)'
                    }}
                  >
                    {copiedId === tx.id ? <Check size={14} /> : <Copy size={14} />}
                    {copiedId === tx.id ? 'Copied' : 'Copy ID'}
                  </button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', fontSize: '0.9rem' }}>
                  <div>
                    <div style={{ color: '#6b7280', marginBottom: '0.25rem' }}>Block Height</div>
                    <div style={{ color: '#e5e7eb', fontWeight: '500' }}>#{tx.blockHeight}</div>
                  </div>
                  <div>
                    <div style={{ color: '#6b7280', marginBottom: '0.25rem' }}>Status</div>
                    <div
                      style={{
                        color: tx.confirmed ? '#10b981' : '#f59e0b',
                        fontWeight: '500',
                      }}
                    >
                      {tx.confirmed ? '✓ Confirmed' : '⏳ Pending'}
                    </div>
                  </div>
                </div>

                <a
                  href={`https://allo.info/tx/${tx.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    marginTop: '1rem',
                    color: '#a78bfa',
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    fontWeight: '500',
                    padding: '0.5rem',
                    borderRadius: '0.5rem',
                    backgroundColor: 'rgba(139, 92, 246, 0.1)',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(139, 92, 246, 0.2)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(139, 92, 246, 0.1)'
                  }}
                >
                  View on Explorer
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Smart Contract Info */}
      <div
        style={{
          backgroundColor: '#1a1a1a',
          border: '1px solid #2a2a2a',
          borderRadius: '0.75rem',
          padding: '1.5rem',
          marginTop: '3rem',
        }}
      >
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem' }}>Smart Contract</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem', fontSize: '0.9rem' }}>
          <div>
            <div style={{ color: '#6b7280', marginBottom: '0.5rem' }}>Contract Address</div>
            <div
              style={{
                backgroundColor: '#2a2a2a',
                borderRadius: '0.5rem',
                padding: '0.75rem',
                fontFamily: 'monospace',
                color: '#a78bfa',
                fontSize: '0.85rem',
                wordBreak: 'break-all',
              }}
            >
              Q6DU4JTFVQPJLZ2T6Q2SLZFTUVPJL2T6Q2S
            </div>
          </div>
          <div>
            <div style={{ color: '#6b7280', marginBottom: '0.5rem' }}>Network</div>
            <div style={{ color: '#e5e7eb', fontWeight: '500' }}>Algorand Testnet</div>
          </div>
          <div>
            <div style={{ color: '#6b7280', marginBottom: '0.5rem' }}>Language</div>
            <div style={{ color: '#e5e7eb', fontWeight: '500' }}>TealScript</div>
          </div>
        </div>
      </div>
    </div>
  )
}
