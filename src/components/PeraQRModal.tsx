import { useWallet } from '@txnlab/use-wallet-react'
import { X } from 'lucide-react'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppStore } from '../store'

interface PeraQRModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function PeraQRModal({ isOpen, onClose }: PeraQRModalProps) {
  const [step, setStep] = useState<'role' | 'qr'>('role')
  const [selectedRole, setSelectedRole] = useState<'user' | 'organization' | null>(null)
  const { wallets, activeAddress } = useWallet()
  const { setAuthenticated } = useAppStore()
  const navigate = useNavigate()

  // Effect to handle wallet connection and auto-redirect
  React.useEffect(() => {
    if (activeAddress && selectedRole) {
      setAuthenticated(true, activeAddress, selectedRole)
      setTimeout(() => {
        onClose()
        navigate(selectedRole === 'organization' ? '/org-dashboard' : '/dashboard')
      }, 500)
    }
  }, [activeAddress, selectedRole, setAuthenticated, navigate, onClose])

  const handleConnectPera = async () => {
    if (selectedRole) {
      const peraWallet = wallets?.find((w) => w.id === 'pera')
      if (peraWallet) {
        try {
          await peraWallet.connect()
          setStep('qr')
        } catch (error) {
          // eslint-disable-next-line no-console
          console.error('Failed to connect Pera wallet:', error)
        }
      }
    }
  }

  if (!isOpen) return null

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 2000,
        backdropFilter: 'blur(5px)',
      }}
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: '#1a1a1a',
          border: '1px solid #2a2a2a',
          borderRadius: '1rem',
          padding: '2rem',
          maxWidth: '500px',
          width: '90%',
          maxHeight: '80vh',
          overflowY: 'auto',
          position: 'relative',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            background: 'none',
            border: 'none',
            color: '#9ca3af',
            cursor: 'pointer',
            fontSize: '1.5rem',
          }}
        >
          <X size={24} />
        </button>

        {step === 'role' && (
          <div>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '2rem', fontWeight: 'bold' }}>Choose Your Role</h2>
            <p style={{ color: '#9ca3af', marginBottom: '2rem' }}>
              Select whether you're an individual user managing your data, or an organization requesting access.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                {
                  role: 'user' as const,
                  title: 'Individual User',
                  description: 'Manage and control your personal data permissions',
                  icon: '👤',
                },
                {
                  role: 'organization' as const,
                  title: 'Organization',
                  description: 'Request data access from users',
                  icon: '🏢',
                },
              ].map((option) => (
                <button
                  key={option.role}
                  onClick={() => {
                    setSelectedRole(option.role)
                  }}
                  style={{
                    backgroundColor: selectedRole === option.role ? 'rgba(139, 92, 246, 0.2)' : '#2a2a2a',
                    border: `1px solid${selectedRole === option.role ? '#8b5cf6' : '#3a3a3a'}`,
                    borderRadius: '0.75rem',
                    padding: '1.5rem',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    textAlign: 'left',
                  }}
                  onMouseEnter={(e) => {
                    if (selectedRole !== option.role) {
                      e.currentTarget.style.borderColor = '#8b5cf6'
                      e.currentTarget.style.backgroundColor = 'rgba(139, 92, 246, 0.1)'
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (selectedRole !== option.role) {
                      e.currentTarget.style.borderColor = '#3a3a3a'
                      e.currentTarget.style.backgroundColor = '#2a2a2a'
                    }
                  }}
                >
                  <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{option.icon}</div>
                  <div style={{ fontWeight: '600', color: '#e5e7eb', marginBottom: '0.5rem' }}>{option.title}</div>
                  <div style={{ color: '#9ca3af', fontSize: '0.9rem' }}>{option.description}</div>
                </button>
              ))}
            </div>
            {selectedRole && (
              <button
                onClick={handleConnectPera}
                style={{
                  width: '100%',
                  background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
                  color: 'white',
                  padding: '1rem',
                  borderRadius: '0.5rem',
                  border: 'none',
                  fontSize: '1rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  marginTop: '2rem',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                📱 Connect with Pera Wallet
              </button>
            )}
          </div>
        )}

        {step === 'qr' && (
          <div style={{ textAlign: 'center' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontWeight: 'bold' }}>Scan QR Code</h2>
            <p style={{ color: '#9ca3af', marginBottom: '2rem' }}>
              Use Pera Wallet mobile app to scan this QR code and complete the connection.
            </p>
            <div
              style={{
                backgroundColor: '#2a2a2a',
                borderRadius: '1rem',
                padding: '2rem',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                minHeight: '300px',
                marginBottom: '2rem',
              }}
            >
              <div
                style={{
                  backgroundColor: 'white',
                  padding: '1rem',
                  borderRadius: '0.5rem',
                  textAlign: 'center',
                  color: '#1a1a1a',
                }}
              >
                <div style={{ fontSize: '3rem' }}>📱</div>
                <div style={{ marginTop: '1rem', fontSize: '0.9rem' }}>Open Pera Wallet and point camera at this screen</div>
              </div>
            </div>
            <p style={{ color: '#9ca3af', fontSize: '0.9rem' }}>{activeAddress ? '✓ Wallet Connected!' : 'Waiting for connection...'}</p>
          </div>
        )}
      </div>
    </div>
  )
}
