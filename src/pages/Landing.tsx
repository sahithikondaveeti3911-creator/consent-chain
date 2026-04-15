import { useWallet } from '@txnlab/use-wallet-react'
import { Lock, Shield, Zap } from 'lucide-react'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PeraQRModal from '../components/PeraQRModal'
import { useAppStore } from '../store'

export default function LandingPage() {
  const navigate = useNavigate()
  const { activeAddress } = useWallet()
  const { setAuthenticated } = useAppStore()
  const [showPeraModal, setShowPeraModal] = useState(false)

  // Auto-navigate when wallet connects
  React.useEffect(() => {
    if (activeAddress) {
      // For now, default to user role. This will be set in the PeraQRModal
      setAuthenticated(true, activeAddress, 'user')
      setTimeout(() => {
        navigate('/dashboard')
      }, 500)
    }
  }, [activeAddress, setAuthenticated, navigate])

  return (
    <div style={{ backgroundColor: '#0a0a0a', color: '#e5e7eb', minHeight: '100vh' }}>
      {/* Navigation - Sticky */}
      <nav
        style={{
          backgroundColor: 'rgba(26, 26, 26, 0.95)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid #2a2a2a',
          padding: '1rem 2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          position: 'sticky',
          top: 0,
          zIndex: 1000,
        }}
      >
        <div
          style={{
            fontSize: '1.8rem',
            fontWeight: 'bold',
            background: 'linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          🔒 PrivyBlock
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <a
            href="#features"
            style={{
              color: '#9ca3af',
              textDecoration: 'none',
              padding: '0.5rem 1rem',
              transition: 'color 0.3s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#a78bfa')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#9ca3af')}
          >
            Features
          </a>
          <a
            href="#howitworks"
            style={{
              color: '#9ca3af',
              textDecoration: 'none',
              padding: '0.5rem 1rem',
              transition: 'color 0.3s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#a78bfa')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#9ca3af')}
          >
            How It Works
          </a>
          <button
            onClick={() => navigate('/about')}
            style={{
              color: '#9ca3af',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '0.5rem 1rem',
              transition: 'color 0.3s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#a78bfa')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#9ca3af')}
          >
            About
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        style={{
          minHeight: '80vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          padding: '2rem',
          background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.05) 0%, rgba(26, 26, 26, 0.5) 100%)',
        }}
      >
        <div style={{ maxWidth: '800px' }}>
          <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', fontWeight: 'bold', lineHeight: '1.2' }}>
            Take Control of Your <span style={{ color: '#a78bfa' }}>Data Privacy</span>
          </h1>
          <p
            style={{
              fontSize: '1.25rem',
              color: '#9ca3af',
              marginBottom: '2rem',
              lineHeight: '1.8',
            }}
          >
            Manage your consent permissions on the blockchain. Grant, revoke, and monitor access to your personal data with complete
            transparency.
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginBottom: '4rem' }}>
            <button
              onClick={() => setShowPeraModal(true)}
              style={{
                background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
                color: 'white',
                padding: '1rem 2rem',
                borderRadius: '0.5rem',
                border: 'none',
                fontSize: '1.1rem',
                fontWeight: '600',
                cursor: 'pointer',
                boxShadow: '0 4px 15px rgba(139, 92, 246, 0.3)',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)'
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(139, 92, 246, 0.4)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(139, 92, 246, 0.3)'
              }}
            >
              Get Started
            </button>
            <button
              onClick={() => navigate('/about')}
              style={{
                background: 'transparent',
                color: '#a78bfa',
                padding: '1rem 2rem',
                borderRadius: '0.5rem',
                border: '2px solid #8b5cf6',
                fontSize: '1.1rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(139, 92, 246, 0.1)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent'
              }}
            >
              Learn More
            </button>
          </div>

          {/* Trust Indicators */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '2rem',
              marginTop: '4rem',
              maxWidth: '600px',
              margin: '4rem auto 0',
            }}
          >
            {[
              { label: 'Blockchain Backed', value: 'on Algorand' },
              { label: 'Zero Custodian', value: 'Self-Sovereign' },
              { label: 'Instant Finality', value: 'No Delays' },
            ].map((item, idx) => (
              <div
                key={idx}
                style={{
                  padding: '1.5rem',
                  backgroundColor: 'rgba(139, 92, 246, 0.1)',
                  borderRadius: '0.75rem',
                  border: '1px solid rgba(139, 92, 246, 0.2)',
                }}
              >
                <div style={{ fontSize: '0.9rem', color: '#9ca3af', marginBottom: '0.5rem' }}>{item.label}</div>
                <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#a78bfa' }}>{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="howitworks" style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '3rem', fontWeight: 'bold' }}>How It Works</h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
          }}
        >
          {[
            {
              icon: Lock,
              title: 'Connect Wallet',
              description: 'Link your Algorand wallet securely to PrivyBlock',
              step: '1',
            },
            {
              icon: Shield,
              title: 'Manage Consents',
              description: 'Review and approve/reject data access requests from organizations',
              step: '2',
            },
            {
              icon: Zap,
              title: 'Track & Revoke',
              description: 'Monitor your permissions and revoke access anytime on the blockchain',
              step: '3',
            },
          ].map((item, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: '#1a1a1a',
                border: '1px solid #2a2a2a',
                borderRadius: '0.75rem',
                padding: '2rem',
                transition: 'all 0.3s ease',
                position: 'relative',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#8b5cf6'
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(139, 92, 246, 0.2)'
                e.currentTarget.style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#2a2a2a'
                e.currentTarget.style.boxShadow = ''
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: '-15px',
                  left: '1.5rem',
                  backgroundColor: '#8b5cf6',
                  color: 'white',
                  width: '30px',
                  height: '30px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.2rem',
                  fontWeight: 'bold',
                }}
              >
                {item.step}
              </div>
              <item.icon
                size={40}
                style={{
                  color: '#a78bfa',
                  marginBottom: '1rem',
                  marginTop: '1rem',
                }}
              />
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', fontWeight: '600' }}>{item.title}</h3>
              <p style={{ color: '#9ca3af' }}>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Highlight */}
      <section id="features" style={{ padding: '4rem 2rem', backgroundColor: '#1a1a1a', marginTop: '2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '3rem', fontWeight: 'bold' }}>Powerful Features</h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '2rem',
            }}
          >
            {[
              { title: 'Real-time Alerts', description: 'Get instant notifications for new consent requests' },
              {
                title: 'Privacy Score',
                description: 'Monitor your data protection level with our intelligent scoring system',
              },
              { title: 'Granular Control', description: 'Choose exactly which data types to share' },
              {
                title: 'Time-based Expiry',
                description: 'Set automatic expiration dates for permissions',
              },
              {
                title: 'Transparent History',
                description: 'View complete audit logs of all consent changes',
              },
              {
                title: 'Emergency Revoke',
                description: 'Instantly revoke all permissions with one click',
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: '#0a0a0a',
                  border: '1px solid #2a2a2a',
                  borderRadius: '0.75rem',
                  padding: '1.5rem',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#8b5cf6'
                  e.currentTarget.style.backgroundColor = 'rgba(139, 92, 246, 0.05)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#2a2a2a'
                  e.currentTarget.style.backgroundColor = '#0a0a0a'
                }}
              >
                <h4 style={{ marginBottom: '0.5rem', color: '#a78bfa', fontWeight: '600' }}>✓ {feature.title}</h4>
                <p style={{ color: '#9ca3af', fontSize: '0.95rem' }}>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section
        style={{
          padding: '4rem 2rem',
          textAlign: 'center',
          background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(26, 26, 26, 0.5) 100%)',
        }}
      >
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', fontWeight: 'bold' }}>Ready to Take Control?</h2>
        <p style={{ fontSize: '1.1rem', color: '#9ca3af', marginBottom: '2rem', maxWidth: '600px', margin: '1rem auto 2rem' }}>
          Join thousands of users protecting their privacy with PrivyBlock. Connect your wallet and start managing your data today.
        </p>
        <button
          onClick={() => setShowPeraModal(true)}
          style={{
            background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
            color: 'white',
            padding: '1rem 3rem',
            borderRadius: '0.5rem',
            border: 'none',
            fontSize: '1.1rem',
            fontWeight: '600',
            cursor: 'pointer',
            boxShadow: '0 4px 15px rgba(139, 92, 246, 0.3)',
            transition: 'all 0.3s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)'
            e.currentTarget.style.boxShadow = '0 6px 20px rgba(139, 92, 246, 0.4)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = '0 4px 15px rgba(139, 92, 246, 0.3)'
          }}
        >
          Connect Wallet Now
        </button>
      </section>

      {/* Footer */}
      <footer
        style={{
          backgroundColor: '#1a1a1a',
          borderTop: '1px solid #2a2a2a',
          padding: '2rem',
          textAlign: 'center',
          color: '#9ca3af',
        }}
      >
        <p>&copy; 2024 PrivyBlock. All rights reserved. Powered by Algorand</p>
      </footer>

      {/* Wallet Connect Modal */}
      <PeraQRModal isOpen={showPeraModal} onClose={() => setShowPeraModal(false)} />
    </div>
  )
}
