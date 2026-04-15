// Types for PrivyBlock application

export interface User {
  address: string
  name?: string
  email?: string
  privacyScore: number
  activeConsents: number
}

export interface Organization {
  address: string
  name: string
  logo?: string
  website?: string
}

export interface ConsentRequest {
  id: string
  organizationAddress: string
  organizationName: string
  dataTypes: string[]
  duration: number // in days
  requestedAt: Date
  expiresAt?: Date
  status: 'pending' | 'approved' | 'rejected' | 'revoked'
  reason?: string
}

export interface Permission {
  id: string
  organizationAddress: string
  organizationName: string
  dataTypes: string[]
  grantedAt: Date
  expiresAt: Date
  revoked: boolean
}

export interface Transaction {
  id: string
  timestamp: Date
  type: 'consent_granted' | 'consent_revoked' | 'request_received' | 'request_approved' | 'request_rejected'
  description: string
  txId?: string // Blockchain transaction ID
}

export interface Notification {
  id: string
  type: 'request' | 'approval' | 'rejection' | 'expiry' | 'alert'
  title: string
  message: string
  timestamp: Date
  read: boolean
  actionUrl?: string
}

export interface AnalyticsData {
  date: string
  requests: number
  approved: number
  rejected: number
}

export interface PrivacyMetrics {
  totalConsents: number
  activeConsents: number
  revokedConsents: number
  avgDuration: number
  suspiciousActivities: number
}
