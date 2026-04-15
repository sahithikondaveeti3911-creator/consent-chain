import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useAppStore } from '../../store'

export default function Analytics() {
  const { userConsents, userPermissions } = useAppStore()

  // Mock data for analytics
  const chartData = [
    { date: 'Mon', requests: 2, approved: 1, rejected: 1 },
    { date: 'Tue', requests: 3, approved: 2, rejected: 1 },
    { date: 'Wed', requests: 1, approved: 1, rejected: 0 },
    { date: 'Thu', requests: 4, approved: 3, rejected: 1 },
    { date: 'Fri', requests: 3, approved: 3, rejected: 0 },
    { date: 'Sat', requests: 2, approved: 2, rejected: 0 },
    { date: 'Sun', requests: 1, approved: 0, rejected: 1 },
  ]

  const dataDistribution = [
    { name: 'Email', value: 35, color: '#8b5cf6' },
    { name: 'Phone', value: 25, color: '#a78bfa' },
    { name: 'Address', value: 20, color: '#6d28d9' },
    { name: 'Others', value: 20, color: '#5b21b6' },
  ]

  const stats = [
    { label: 'Total Requests', value: userConsents.length },
    { label: 'Approved', value: userConsents.filter((c) => c.status === 'approved').length },
    { label: 'Rejected', value: userConsents.filter((c) => c.status === 'rejected').length },
    { label: 'Active Permissions', value: userPermissions.filter((p) => !p.revoked).length },
  ]

  return (
    <div style={{ animation: 'fadeIn 0.5s ease' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Analytics & Insights</h1>
        <p style={{ color: '#9ca3af' }}>Track your data sharing patterns and privacy metrics</p>
      </div>

      {/* Stats Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1.5rem',
          marginBottom: '3rem',
        }}
      >
        {stats.map((stat, idx) => (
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
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#a78bfa', marginBottom: '0.5rem' }}>{stat.value}</div>
            <div style={{ color: '#9ca3af' }}>{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
        {/* Line Chart */}
        <div
          style={{
            backgroundColor: '#1a1a1a',
            border: '1px solid #2a2a2a',
            borderRadius: '0.75rem',
            padding: '1.5rem',
          }}
        >
          <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '1rem' }}>Weekly Request Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
              <XAxis dataKey="date" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#2a2a2a',
                  border: '1px solid #3a3a3a',
                  borderRadius: '0.5rem',
                }}
                labelStyle={{ color: '#e5e7eb' }}
              />
              <Legend />
              <Line type="monotone" dataKey="requests" stroke="#8b5cf6" strokeWidth={2} />
              <Line type="monotone" dataKey="approved" stroke="#10b981" strokeWidth={2} />
              <Line type="monotone" dataKey="rejected" stroke="#ef4444" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div
          style={{
            backgroundColor: '#1a1a1a',
            border: '1px solid #2a2a2a',
            borderRadius: '0.75rem',
            padding: '1.5rem',
          }}
        >
          <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '1rem' }}>Data Type Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={dataDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={80}
                fill="#8b5cf6"
                dataKey="value"
              >
                {dataDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#2a2a2a',
                  border: '1px solid #3a3a3a',
                  borderRadius: '0.5rem',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bar Chart */}
      <div
        style={{
          backgroundColor: '#1a1a1a',
          border: '1px solid #2a2a2a',
          borderRadius: '0.75rem',
          padding: '1.5rem',
        }}
      >
        <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '1rem' }}>Request Status Distribution</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
            <XAxis dataKey="date" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#2a2a2a',
                border: '1px solid #3a3a3a',
                borderRadius: '0.5rem',
              }}
              labelStyle={{ color: '#e5e7eb' }}
            />
            <Legend />
            <Bar dataKey="approved" fill="#10b981" />
            <Bar dataKey="rejected" fill="#ef4444" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Insights */}
      <div
        style={{
          backgroundColor: '#1a1a1a',
          border: '1px solid #2a2a2a',
          borderRadius: '0.75rem',
          padding: '1.5rem',
          marginTop: '2rem',
        }}
      >
        <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '1rem' }}>Key Insights</h3>
        <ul style={{ color: '#9ca3af', lineHeight: '1.8' }}>
          <li>
            ✓ You have{' '}
            <span style={{ color: '#a78bfa', fontWeight: '600' }}>
              {userConsents.filter((c) => c.status === 'approved').length} active permissions
            </span>{' '}
            with organizations
          </li>
          <li>✓ Your privacy score is improving - maintain your current settings to stay secure</li>
          <li>✓ Email data is your most shared information type - consider limiting access if not needed</li>
          <li>✓ No suspicious activity detected on your account</li>
        </ul>
      </div>
    </div>
  )
}
