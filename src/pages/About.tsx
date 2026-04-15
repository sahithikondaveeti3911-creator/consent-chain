import { Code2, GitBranch, Shield, Zap } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAppStore } from '../store'

export default function AboutPage() {
  const navigate = useNavigate()
  const { isAuthenticated } = useAppStore()

  return (
    <div
      style={{
        backgroundColor: '#0a0a0a',
        color: '#e5e7eb',
        minHeight: '100vh',
        paddingTop: isAuthenticated ? '0' : '5rem',
      }}
    >
      {!isAuthenticated && (
        <nav
          style={{
            backgroundColor: 'rgba(26, 26, 26, 0.95)',
            backdropFilter: 'blur(10px)',
            borderBottom: '1px solid #2a2a2a',
            padding: '1rem 2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            position: 'fixed',
            top: 0,
            width: '100%',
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
              cursor: 'pointer',
            }}
            onClick={() => navigate('/')}
          >
            🔒 PrivyBlock
          </div>
          <button
            onClick={() => navigate('/')}
            style={{
              padding: '0.75rem 1.5rem',
              borderRadius: '0.5rem',
              backgroundColor: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
              border: 'none',
              color: 'white',
              cursor: 'pointer',
              fontWeight: '600',
            }}
          >
            Back
          </button>
        </nav>
      )}

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
        {/* Hero */}
        <div style={{ textAlign: 'center', marginBottom: '4rem', marginTop: isAuthenticated ? '0' : '2rem' }}>
          <h1 style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '1rem', lineHeight: '1.2' }}>
            About <span style={{ color: '#a78bfa' }}>PrivyBlock</span>
          </h1>
          <p style={{ fontSize: '1.25rem', color: '#9ca3af', maxWidth: '700px', margin: '0 auto' }}>
            Revolutionizing data privacy through blockchain technology
          </p>
        </div>

        {/* Problem Statement */}
        <div
          style={{
            backgroundColor: '#1a1a1a',
            border: '1px solid #2a2a2a',
            borderRadius: '1rem',
            padding: '2rem',
            marginBottom: '3rem',
          }}
        >
          <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1rem' }}>🎯 The Problem</h2>
          <p style={{ color: '#9ca3af', lineHeight: '1.8', fontSize: '1.1rem', marginBottom: '1rem' }}>
            Users have minimal control over their personal data. Organizations collect, store, and share data with limited transparency.
            There's no single source of truth for consent, leading to:
          </p>
          <ul style={{ color: '#9ca3af', lineHeight: '2', fontSize: '1rem', marginLeft: '2rem' }}>
            <li>❌ Data breaches and unauthorized access</li>
            <li>❌ Lack of visibility into who has your data</li>
            <li>❌ Difficult consent revocation processes</li>
            <li>❌ No immutable audit trail</li>
            <li>❌ Regulatory non-compliance (GDPR, CCPA)</li>
          </ul>
        </div>

        {/* Solution */}
        <div
          style={{
            backgroundColor: '#1a1a1a',
            border: '1px solid #2a2a2a',
            borderRadius: '1rem',
            padding: '2rem',
            marginBottom: '3rem',
          }}
        >
          <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1rem' }}>✨ Our Solution</h2>
          <p style={{ color: '#9ca3af', lineHeight: '1.8', fontSize: '1.1rem', marginBottom: '2rem' }}>
            PrivyBlock brings complete transparency and control through blockchain:
          </p>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '1.5rem',
            }}
          >
            {[
              {
                icon: Shield,
                title: 'Self-Sovereign Identity',
                description: 'You own your wallet and all consent records',
              },
              {
                icon: Zap,
                title: 'Instant Revocation',
                description: 'Revoke access instantly with blockchain finality',
              },
              {
                icon: GitBranch,
                title: 'Immutable Records',
                description: 'All consent changes are permanently recorded',
              },
              {
                icon: Code2,
                title: 'Smart Contracts',
                description: 'Automated, trustless consent management',
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: '#2a2a2a',
                  borderRadius: '0.75rem',
                  padding: '1.5rem',
                  border: '1px solid #3a3a3a',
                }}
              >
                <feature.icon size={32} style={{ color: '#a78bfa', marginBottom: '0.75rem' }} />
                <h3 style={{ fontWeight: '600', marginBottom: '0.5rem' }}>{feature.title}</h3>
                <p style={{ color: '#9ca3af', fontSize: '0.95rem' }}>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div
          style={{
            backgroundColor: '#1a1a1a',
            border: '1px solid #2a2a2a',
            borderRadius: '1rem',
            padding: '2rem',
            marginBottom: '3rem',
          }}
        >
          <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1rem' }}>🛠️ Technology Stack</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
            <div>
              <h3 style={{ fontWeight: '600', marginBottom: '0.75rem', color: '#a78bfa' }}>Frontend</h3>
              <ul style={{ color: '#9ca3af', lineHeight: '2' }}>
                <li>⚛️ React 18 + TypeScript</li>
                <li>🎨 Custom CSS (Black/Lavender/Gray theme)</li>
                <li>📊 Recharts for analytics</li>
                <li>🔐 Pera Wallet integration</li>
              </ul>
            </div>
            <div>
              <h3 style={{ fontWeight: '600', marginBottom: '0.75rem', color: '#a78bfa' }}>Backend</h3>
              <ul style={{ color: '#9ca3af', lineHeight: '2' }}>
                <li>⛓️ Algorand Blockchain</li>
                <li>📝 TealScript Smart Contracts</li>
                <li>🔗 algosdk for transactions</li>
                <li>📱 QR Code for wallet connection</li>
              </ul>
            </div>
            <div>
              <h3 style={{ fontWeight: '600', marginBottom: '0.75rem', color: '#a78bfa' }}>Infrastructure</h3>
              <ul style={{ color: '#9ca3af', lineHeight: '2' }}>
                <li>🚀 Vite + Node.js</li>
                <li>🧪 Vitest for testing</li>
                <li>📱 Responsive design</li>
                <li>🌐 CORS-enabled API</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Features Highlights */}
        <div
          style={{
            backgroundColor: '#1a1a1a',
            border: '1px solid #2a2a2a',
            borderRadius: '1rem',
            padding: '2rem',
            marginBottom: '3rem',
          }}
        >
          <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1rem' }}>⭐ Key Features</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            {[
              'Pera Wallet Integration',
              'QR Code Connection',
              'Privacy Score Tracking',
              'Real-time Notifications',
              'Granular Permissions',
              'Emergency Revoke',
              'Transaction History',
              'Analytics Dashboard',
              'Blockchain Transparency',
              'Time-based Expiry',
              'Multi-org Management',
              'Data Type Filtering',
            ].map((feature, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: '#2a2a2a',
                  borderRadius: '0.5rem',
                  padding: '1rem',
                  border: '1px solid #3a3a3a',
                  color: '#e5e7eb',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                }}
              >
                <span style={{ color: '#a78bfa' }}>✓</span>
                {feature}
              </div>
            ))}
          </div>
        </div>

        {/* Roadmap */}
        <div
          style={{
            backgroundColor: '#1a1a1a',
            border: '1px solid #2a2a2a',
            borderRadius: '1rem',
            padding: '2rem',
            marginBottom: '3rem',
          }}
        >
          <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1rem' }}>🗺️ Roadmap</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {[
              {
                phase: 'Phase 1',
                status: '✓ Complete',
                items: ['Smart contract deployment', 'Wallet integration', 'Basic UI'],
              },
              {
                phase: 'Phase 2',
                status: '🔄 In Progress',
                items: ['Enhanced analytics', 'Organization dashboard', 'Advanced permissions'],
              },
              {
                phase: 'Phase 3',
                status: '⏳ Upcoming',
                items: ['AI recommendations', 'Mobile app', 'Mainnet deployment'],
              },
            ].map((roadmap, idx) => (
              <div key={idx}>
                <h3
                  style={{
                    fontWeight: '600',
                    marginBottom: '0.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                  }}
                >
                  {roadmap.phase}
                  <span style={{ color: '#a78bfa', fontSize: '0.9rem' }}>{roadmap.status}</span>
                </h3>
                <ul style={{ color: '#9ca3af', marginLeft: '1rem' }}>
                  {roadmap.items.map((item, i) => (
                    <li key={i}>• {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        {!isAuthenticated && (
          <div
            style={{
              textAlign: 'center',
              backgroundColor: 'rgba(139, 92, 246, 0.1)',
              borderRadius: '1rem',
              padding: '2rem',
              border: '1px solid rgba(139, 92, 246, 0.2)',
              marginBottom: '3rem',
            }}
          >
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>Ready to Take Control of Your Data?</h2>
            <button
              onClick={() => navigate('/')}
              style={{
                padding: '1rem 2rem',
                background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
                border: 'none',
                color: 'white',
                borderRadius: '0.5rem',
                fontWeight: '600',
                cursor: 'pointer',
                fontSize: '1rem',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              Get Started Now
            </button>
          </div>
        )}

        {/* Footer */}
        <footer
          style={{
            textAlign: 'center',
            color: '#6b7280',
            fontSize: '0.9rem',
            borderTop: '1px solid #2a2a2a',
            paddingTop: '2rem',
          }}
        >
          <p>
            &copy; 2024 PrivyBlock. Bringing privacy back to the blockchain.
            <br />
            Built on Algorand | Secured by TealScript Smart Contracts
          </p>
        </footer>
      </div>
    </div>
  )
}
