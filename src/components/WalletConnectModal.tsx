import { useWallet } from '@txnlab/use-wallet-react'
import { X } from 'lucide-react'
import React, { useState } from 'react'

interface WalletConnectModalProps {
  onClose: () => void
  onConnect: (role: 'user' | 'organization', walletId: string) => void
}

export default function WalletConnectModal({ onClose, onConnect }: WalletConnectModalProps) {
  const [step, setStep] = useState<'role' | 'wallet'>('role')
  const [selectedRole, setSelectedRole] = useState<'user' | 'organization' | null>(null)
  const [selectedWallet, setSelectedWallet] = useState<string | null>(null)
  const { wallets, activeAddress } = useWallet()

  // Effect to handle wallet connection
  React.useEffect(() => {
    if (activeAddress && selectedRole && selectedWallet) {
      onConnect(selectedRole, selectedWallet)
      onClose()
    }
  }, [activeAddress, selectedRole, selectedWallet, onConnect, onClose])

  const walletMetadata = [
    {
      id: 'pera',
      name: 'Pera Wallet',
      icon: '📱',
      description: 'Mobile wallet by Algorand',
    },
    {
      id: 'defly',
      name: 'Defly Wallet',
      icon: '🎯',
      description: 'Browser extension wallet',
    },
    {
      id: 'exodus',
      name: 'Exodus Wallet',
      icon: '📊',
      description: 'Multi-asset wallet',
    },
  ]

  const handleWalletSelect = async (walletId: string) => {
    setSelectedWallet(walletId)
    // Find the wallet from the useWallet hook
    const wallet = wallets?.find((w) => w.id === walletId)
    if (wallet) {
      try {
        await wallet.connect()
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error('Failed to connect wallet:', error)
      }
    }
  }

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
                    setStep('wallet')
                  }}
                  style={{
                    backgroundColor: '#2a2a2a',
                    border: '1px solid #3a3a3a',
                    borderRadius: '0.75rem',
                    padding: '1.5rem',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    textAlign: 'left',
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
                  <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{option.icon}</div>
                  <div style={{ fontWeight: '600', color: '#e5e7eb', marginBottom: '0.5rem' }}>{option.title}</div>
                  <div style={{ color: '#9ca3af', fontSize: '0.9rem' }}>{option.description}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 'wallet' && (
          <div>
            <button
              onClick={() => setStep('role')}
              style={{
                background: 'none',
                border: 'none',
                color: '#a78bfa',
                cursor: 'pointer',
                marginBottom: '1rem',
                fontSize: '0.9rem',
              }}
            >
              ← Back
            </button>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '2rem', fontWeight: 'bold' }}>Connect Your Wallet</h2>
            <p style={{ color: '#9ca3af', marginBottom: '2rem' }}>Choose a wallet to connect to PrivyBlock</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {walletMetadata.map((wallet) => (
                <button
                  key={wallet.id}
                  onClick={() => handleWalletSelect(wallet.id)}
                  style={{
                    backgroundColor: '#2a2a2a',
                    border: '1px solid #3a3a3a',
                    borderRadius: '0.75rem',
                    padding: '1.5rem',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    textAlign: 'left',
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
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{wallet.icon}</div>
                      <div style={{ fontWeight: '600', color: '#e5e7eb', marginBottom: '0.25rem' }}>{wallet.name}</div>
                      <div style={{ color: '#9ca3af', fontSize: '0.9rem' }}>{wallet.description}</div>
                    </div>
                    <div style={{ color: '#a78bfa', fontSize: '1.5rem' }}>→</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
