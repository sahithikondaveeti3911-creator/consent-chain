import { useWallet } from '@txnlab/use-wallet-react'
import { Bell, Lock, Moon, Shield, Sun } from 'lucide-react'
import { useState } from 'react'
import { useAppStore } from '../store'

export default function SettingsPage() {
  const { activeAddress } = useWallet()
  const { userAddress, isDarkMode } = useAppStore()
  const [notifications, setNotifications] = useState({
    requests: true,
    approvals: true,
    expirations: true,
    suspicious: true,
  })
  const [theme, setTheme] = useState('dark')

  const handleNotificationChange = (key: keyof typeof notifications) => {
    setNotifications((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
  }

  return (
    <div style={{ animation: 'fadeIn 0.5s ease', maxWidth: '900px' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Settings</h1>
        <p style={{ color: '#9ca3af' }}>Manage your preferences and account settings</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {/* Profile Section */}
        <div
          style={{
            backgroundColor: '#1a1a1a',
            border: '1px solid #2a2a2a',
            borderRadius: '0.75rem',
            padding: '1.5rem',
          }}
        >
          <h2
            style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <Shield size={20} />
            Profile & Wallet
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: '#9ca3af', fontSize: '0.9rem' }}>
                Connected Wallet Address
              </label>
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
                {activeAddress || userAddress || 'Not connected'}
              </div>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: '#9ca3af', fontSize: '0.9rem' }}>
                Profile Name (Optional)
              </label>
              <input
                type="text"
                placeholder="Enter your display name"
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
              <label style={{ display: 'block', marginBottom: '0.5rem', color: '#9ca3af', fontSize: '0.9rem' }}>
                Email Address (Optional)
              </label>
              <input
                type="email"
                placeholder="your@email.com"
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
          </div>
        </div>

        {/* Notifications Section */}
        <div
          style={{
            backgroundColor: '#1a1a1a',
            border: '1px solid #2a2a2a',
            borderRadius: '0.75rem',
            padding: '1.5rem',
          }}
        >
          <h2
            style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <Bell size={20} />
            Notification Preferences
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[
              {
                key: 'requests',
                label: 'New Consent Requests',
                description: 'Get notified when organizations request access to your data',
              },
              {
                key: 'approvals',
                label: 'Approvals & Rejections',
                description: 'Receive updates when your requests are approved or rejected',
              },
              {
                key: 'expirations',
                label: 'Permission Expirations',
                description: 'Get reminded before your permissions expire',
              },
              {
                key: 'suspicious',
                label: 'Suspicious Activity Alerts',
                description: 'Receive alerts for unusual account activity',
              },
            ].map((setting) => (
              <div
                key={setting.key}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '1rem',
                  backgroundColor: '#2a2a2a',
                  borderRadius: '0.5rem',
                }}
              >
                <div>
                  <div style={{ fontWeight: '600', color: '#e5e7eb', marginBottom: '0.25rem' }}>{setting.label}</div>
                  <div style={{ color: '#9ca3af', fontSize: '0.9rem' }}>{setting.description}</div>
                </div>
                <label
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    cursor: 'pointer',
                  }}
                >
                  <input
                    type="checkbox"
                    checked={notifications[setting.key as keyof typeof notifications]}
                    onChange={() => handleNotificationChange(setting.key as keyof typeof notifications)}
                    style={{
                      width: '20px',
                      height: '20px',
                      cursor: 'pointer',
                    }}
                  />
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Display & Theme Section */}
        <div
          style={{
            backgroundColor: '#1a1a1a',
            border: '1px solid #2a2a2a',
            borderRadius: '0.75rem',
            padding: '1.5rem',
          }}
        >
          <h2
            style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            {isDarkMode ? <Moon size={20} /> : <Sun size={20} />}
            Display & Theme
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ backgroundColor: '#2a2a2a', borderRadius: '0.5rem', padding: '1rem' }}>
              <div style={{ fontWeight: '600', color: '#e5e7eb', marginBottom: '1rem' }}>Theme</div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                {['light', 'dark', 'auto'].map((themeOption) => (
                  <button
                    key={themeOption}
                    onClick={() => setTheme(themeOption)}
                    style={{
                      padding: '0.75rem 1.5rem',
                      borderRadius: '0.5rem',
                      backgroundColor: theme === themeOption ? 'rgba(139, 92, 246, 0.2)' : '#1a1a1a',
                      border: `1px solid ${theme === themeOption ? '#8b5cf6' : '#3a3a3a'}`,
                      color: theme === themeOption ? '#a78bfa' : '#9ca3af',
                      cursor: 'pointer',
                      fontWeight: theme === themeOption ? '600' : '500',
                      textTransform: 'capitalize',
                      transition: 'all 0.3s ease',
                    }}
                    onMouseEnter={(e) => {
                      if (theme !== themeOption) {
                        e.currentTarget.style.borderColor = '#8b5cf6'
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (theme !== themeOption) {
                        e.currentTarget.style.borderColor = '#3a3a3a'
                      }
                    }}
                  >
                    {themeOption === 'light' && '☀️ Light'}
                    {themeOption === 'dark' && '🌙 Dark'}
                    {themeOption === 'auto' && '⚙️ Auto'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Privacy & Security Section */}
        <div
          style={{
            backgroundColor: '#1a1a1a',
            border: '1px solid #2a2a2a',
            borderRadius: '0.75rem',
            padding: '1.5rem',
          }}
        >
          <h2
            style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <Lock size={20} />
            Privacy & Security
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <button
              style={{
                padding: '1rem',
                backgroundColor: '#2a2a2a',
                border: '1px solid #3a3a3a',
                borderRadius: '0.5rem',
                color: '#e5e7eb',
                cursor: 'pointer',
                textAlign: 'left',
                fontWeight: '500',
                transition: 'all 0.3s ease',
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
              🔐 Update Security Settings
            </button>
            <button
              style={{
                padding: '1rem',
                backgroundColor: '#2a2a2a',
                border: '1px solid #3a3a3a',
                borderRadius: '0.5rem',
                color: '#e5e7eb',
                cursor: 'pointer',
                textAlign: 'left',
                fontWeight: '500',
                transition: 'all 0.3s ease',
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
              📋 Download My Data (GDPR)
            </button>
            <button
              style={{
                padding: '1rem',
                backgroundColor: 'rgba(239, 68, 68, 0.1)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                borderRadius: '0.5rem',
                color: '#ef4444',
                cursor: 'pointer',
                textAlign: 'left',
                fontWeight: '500',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.2)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.1)'
              }}
            >
              🗑️ Delete Account & Data
            </button>
          </div>
        </div>

        {/* Save Button */}
        <button
          style={{
            padding: '0.75rem 2rem',
            borderRadius: '0.5rem',
            background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
            border: 'none',
            color: 'white',
            fontWeight: '600',
            cursor: 'pointer',
            fontSize: '1rem',
            transition: 'all 0.3s ease',
            width: 'fit-content',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)'
          }}
        >
          💾 Save Settings
        </button>
      </div>
    </div>
  )
}
