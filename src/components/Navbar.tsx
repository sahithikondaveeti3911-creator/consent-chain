import { useWallet } from '@txnlab/use-wallet-react'
import { Bell, LogOut, Menu, Wallet } from 'lucide-react'
import { useState } from 'react'
import { useAppStore } from '../store'
import PeraQRModal from './PeraQRModal'

export default function Navbar() {
  const { activeAddress } = useWallet()
  const { userAddress, setLoggedOut, toggleSidebar, notifications } = useAppStore()
  const [showNotifications, setShowNotifications] = useState(false)
  const [showPeraModal, setShowPeraModal] = useState(false)
  const unreadCount = notifications.filter((n) => !n.read).length

  const ellipseAddress = (address: string) => {
    if (!address) return ''
    return `${address.slice(0, 6)}...${address.slice(-6)}`
  }

  const handleLogout = () => {
    setLoggedOut()
  }

  return (
    <nav
      style={{
        backgroundColor: '#1a1a1a',
        borderBottom: '1px solid #2a2a2a',
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        height: '80px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button
          onClick={toggleSidebar}
          style={{
            background: 'none',
            border: 'none',
            color: '#8b5cf6',
            cursor: 'pointer',
            fontSize: '1.5rem',
          }}
        >
          <Menu size={24} />
        </button>
        <h1
          style={{
            margin: 0,
            fontSize: '1.5rem',
            fontWeight: 'bold',
            background: 'linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          PrivyBlock
        </h1>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        {!activeAddress && (
          <button
            onClick={() => setShowPeraModal(true)}
            style={{
              background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
              color: 'white',
              padding: '0.5rem 1rem',
              borderRadius: '0.5rem',
              border: 'none',
              fontSize: '0.9rem',
              fontWeight: '600',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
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
            <Wallet size={18} />
            Connect Wallet
          </button>
        )}

        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            style={{
              background: 'none',
              border: 'none',
              color: '#e5e7eb',
              cursor: 'pointer',
              fontSize: '1.5rem',
              position: 'relative',
            }}
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '-8px',
                  right: '-8px',
                  backgroundColor: '#dc2626',
                  color: 'white',
                  borderRadius: '50%',
                  width: '20px',
                  height: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.75rem',
                  fontWeight: 'bold',
                }}
              >
                {unreadCount}
              </span>
            )}
          </button>
          {showNotifications && (
            <div
              style={{
                position: 'absolute',
                top: '40px',
                right: '0',
                backgroundColor: '#1a1a1a',
                border: '1px solid #2a2a2a',
                borderRadius: '0.75rem',
                width: '300px',
                maxHeight: '400px',
                overflowY: 'auto',
                zIndex: 1000,
              }}
            >
              {notifications.length === 0 ? (
                <div style={{ padding: '1rem', color: '#9ca3af', textAlign: 'center' }}>No notifications</div>
              ) : (
                notifications.slice(0, 5).map((notif) => (
                  <div
                    key={notif.id}
                    style={{
                      padding: '1rem',
                      borderBottom: '1px solid #2a2a2a',
                      backgroundColor: notif.read ? 'transparent' : 'rgba(139, 92, 246, 0.1)',
                    }}
                  >
                    <div style={{ fontWeight: 'bold', color: '#e5e7eb', fontSize: '0.9rem' }}>{notif.title}</div>
                    <div style={{ fontSize: '0.85rem', color: '#9ca3af', marginTop: '0.25rem' }}>{notif.message}</div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        <div
          style={{
            backgroundColor: '#2a2a2a',
            padding: '0.5rem 1rem',
            borderRadius: '0.5rem',
            color: '#a78bfa',
            fontSize: '0.9rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          {ellipseAddress(activeAddress || userAddress || '')}
        </div>

        <button
          onClick={handleLogout}
          style={{
            background: 'none',
            border: 'none',
            color: '#ef4444',
            cursor: 'pointer',
            fontSize: '1.5rem',
          }}
        >
          <LogOut size={20} />
        </button>
      </div>

      <PeraQRModal isOpen={showPeraModal} onClose={() => setShowPeraModal(false)} />
    </nav>
  )
}
