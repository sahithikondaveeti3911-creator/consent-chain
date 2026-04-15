import { Download } from 'lucide-react'
import { useAppStore } from '../../store'

export default function History() {
  const { transactions } = useAppStore()

  const handleDownloadPDF = () => {
    alert('Download as PDF feature - integrating PDF library')
  }

  const handleDownloadCSV = () => {
    const csv = [
      ['Date', 'Type', 'Description', 'Transaction ID'],
      ...transactions.map((tx) => [tx.timestamp.toISOString(), tx.type, tx.description, tx.txId || 'N/A']),
    ]
      .map((row) => row.join(','))
      .join('\n')

    const element = document.createElement('a')
    element.setAttribute('href', `data:text/csv;charset=utf-8,${encodeURIComponent(csv)}`)
    element.setAttribute('download', 'PrivyBlock_History.csv')
    element.style.display = 'none'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <div style={{ animation: 'fadeIn 0.5s ease' }}>
      <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Transaction History</h1>
          <p style={{ color: '#9ca3af' }}>View all your consent management transactions</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button
            onClick={handleDownloadPDF}
            style={{
              padding: '0.75rem 1rem',
              borderRadius: '0.5rem',
              backgroundColor: '#2a2a2a',
              border: '1px solid #3a3a3a',
              color: '#a78bfa',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#8b5cf6'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#3a3a3a'
            }}
          >
            <Download size={16} />
            PDF
          </button>
          <button
            onClick={handleDownloadCSV}
            style={{
              padding: '0.75rem 1rem',
              borderRadius: '0.5rem',
              backgroundColor: '#2a2a2a',
              border: '1px solid #3a3a3a',
              color: '#a78bfa',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#8b5cf6'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#3a3a3a'
            }}
          >
            <Download size={16} />
            CSV
          </button>
        </div>
      </div>

      {/* Timeline View */}
      {transactions.length === 0 ? (
        <div
          style={{
            backgroundColor: '#2a2a2a',
            borderRadius: '0.75rem',
            padding: '3rem',
            textAlign: 'center',
            color: '#9ca3af',
          }}
        >
          <p>No transaction history yet</p>
        </div>
      ) : (
        <div style={{ position: 'relative' }}>
          {/* Timeline Line */}
          <div
            style={{
              position: 'absolute',
              left: '30px',
              top: 0,
              bottom: 0,
              width: '2px',
              backgroundColor: '#8b5cf6',
              opacity: 0.2,
            }}
          />

          {/* Transactions */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {transactions.map((tx, _idx) => {
              const getColor = (type: string) => {
                if (type.includes('granted')) return '#10b981'
                if (type.includes('revoked')) return '#ef4444'
                if (type.includes('approved')) return '#10b981'
                if (type.includes('rejected')) return '#ef4444'
                return '#f59e0b'
              }

              return (
                <div
                  key={tx.id}
                  style={{
                    display: 'flex',
                    gap: '1.5rem',
                    paddingLeft: '1rem',
                  }}
                >
                  {/* Timeline Dot */}
                  <div
                    style={{
                      width: '20px',
                      height: '20px',
                      borderRadius: '50%',
                      backgroundColor: getColor(tx.type),
                      border: '4px solid #0a0a0a',
                      position: 'relative',
                      left: '20px',
                      top: '8px',
                      flexShrink: 0,
                    }}
                  />

                  {/* Transaction Card */}
                  <div
                    style={{
                      backgroundColor: '#1a1a1a',
                      border: '1px solid #2a2a2a',
                      borderRadius: '0.75rem',
                      padding: '1.5rem',
                      flex: 1,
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
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                      <div>
                        <h4
                          style={{
                            fontWeight: '600',
                            color: '#e5e7eb',
                            marginBottom: '0.25rem',
                          }}
                        >
                          {tx.description}
                        </h4>
                        <p style={{ color: '#9ca3af', fontSize: '0.85rem', marginBottom: '0.5rem' }}>
                          {tx.type.replace(/_/g, ' ').toUpperCase()}
                        </p>
                        <p style={{ color: '#6b7280', fontSize: '0.85rem' }}>{tx.timestamp.toLocaleString()}</p>
                      </div>
                      {tx.txId && (
                        <div
                          style={{
                            backgroundColor: '#2a2a2a',
                            padding: '0.5rem 1rem',
                            borderRadius: '0.5rem',
                            fontSize: '0.75rem',
                            color: '#9ca3af',
                            fontFamily: 'monospace',
                          }}
                        >
                          {tx.txId.slice(0, 8)}...
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
