# PrivyBlock Frontend Smart Contract Integration Guide

## 📱 Overview

This guide shows how to integrate the PrivyBlock smart contract with the React frontend application. The frontend communicates with the contract to store and manage user consents on the Algorand blockchain.

---

## 🔧 Setup Steps

### Step 1: Deploy Smart Contract

First, ensure the contract is deployed to your target network.

```bash
# Navigate to contracts folder
cd projects/PrivyBlock-contracts

# Build contracts
npm run build

# Deploy to LocalNet (development)
npm run deploy:localnet

# Or deploy to TestNet (testing)
npm run deploy:testnet
```

**Save the App ID from deployment output** - you'll need it in Step 2.

---

### Step 2: Update Contract Configuration

Update [contractConfig.ts](src/contracts/contractConfig.ts) with your deployed App ID:

```typescript
// For LocalNet
localnet: {
  appId: 1002,  // ← Replace with your App ID
  appAddress: 'REPLACE_WITH_APP_ADDRESS',
  creator: 'REPLACE_WITH_CREATOR_ADDRESS',
  // ...
}
```

**Where to find these values after deployment:**

- **App ID**: In deployment output `App ID: 1002`
- **App Address**: `App Account: 7Z5PWO2C6LFN...`
- **Creator**: Same as your deployer address

---

### Step 3: Set Environment Variables

Create `.env.local` in the frontend folder:

```env
# Network selection
VITE_NETWORK=localnet  # or testnet, mainnet

# Algorand configuration
VITE_ALGOD_SERVER=http://localhost
VITE_ALGOD_PORT=4001
VITE_ALGOD_TOKEN=a

# For TestNet:
# VITE_ALGOD_SERVER=https://testnet-api.algonode.cloud
# VITE_ALGOD_PORT=443
# VITE_ALGOD_TOKEN=
```

---

## 🎯 Using Contract Client in Components

### Initialize Client (after wallet connection)

```typescript
import { consentContractClient } from '../utils/contractClient'

// In your component, after user connects wallet:
const handleWalletConnected = async (userAddress: string) => {
  try {
    // Initialize contract client with user's address
    await consentContractClient.initialize(userAddress)
    console.log('✓ Contract client ready')
  } catch (error) {
    console.error('Failed to initialize contract:', error)
  }
}
```

### Example 1: Request Data Access (Organization)

```typescript
import { consentContractClient } from '../utils/contractClient'

// User fills form: user address, data types, duration
const handleRequestAccess = async () => {
  try {
    const requestId = await consentContractClient.requestAccess(
      userAddress: 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAY5HVY',
      organizationAddress: 'BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBY5HVZ',
      dataTypes: 'email,phone,address',
      durationDays: 30
    )

    console.log(`Request created with ID: ${requestId}`)
    enqueueSnackbar('Access request sent!', { variant: 'success' })
  } catch (error) {
    enqueueSnackbar('Failed to request access', { variant: 'error' })
  }
}
```

**Integration in [OrganizationDashboard.tsx](../../src/pages/Dashboard/OrganizationDashboard.tsx):**

```typescript
const handleSendRequest = async () => {
  if (!organizationAddress || !recipientAddress || !selectedDataTypes.length || !duration) {
    enqueueSnackbar('Please fill in all fields', { variant: 'warning' })
    return
  }

  setLoading(true)
  try {
    const requestId = await consentContractClient.requestAccess(
      recipientAddress,
      organizationAddress,
      selectedDataTypes.join(','),
      duration,
    )

    // Store requst in local state
    setRequests([
      ...requests,
      {
        id: requestId,
        status: 'PENDING',
        dataTypes: selectedDataTypes,
      },
    ])

    enqueueSnackbar('Request sent to blockchain!', { variant: 'success' })
  } catch (error) {
    enqueueSnackbar(error.message, { variant: 'error' })
  } finally {
    setLoading(false)
  }
}
```

---

### Example 2: Approve Consent Request (User)

```typescript
import { consentContractClient } from '../utils/contractClient'

const handleApproveRequest = async (requestId: number, organizationAddress: string) => {
  try {
    await consentContractClient.approveConsent(requestId, userAddress, organizationAddress)

    // Update local state
    setConsentRequests((requests) => requests.map((req) => (req.id === requestId ? { ...req, status: 'APPROVED' } : req)))

    enqueueSnackbar('✓ Consent approved on blockchain!', { variant: 'success' })
  } catch (error) {
    enqueueSnackbar(error.message, { variant: 'error' })
  }
}
```

**Integration in [ConsentRequests.tsx](../../src/pages/Dashboard/ConsentRequests.tsx):**

```typescript
const handleApprove = async (request: ConsentRequest) => {
  if (!userAddress) return

  setProcessing(request.id)
  try {
    await consentContractClient.approveConsent(request.id, userAddress, request.organizationAddress)

    // Update request status
    updateRequestStatus(request.id, 'APPROVED')
    enqueueSnackbar('Consent approved!', { variant: 'success' })
  } catch (error) {
    enqueueSnackbar('Failed to approve', { variant: 'error' })
  } finally {
    setProcessing(null)
  }
}
```

---

### Example 3: Revoke Permission (User)

```typescript
import { consentContractClient } from '../utils/contractClient'

const handleRevokePermission = async (requestId: number, organizationAddress: string) => {
  try {
    await consentContractClient.revokeConsent(requestId, userAddress, organizationAddress)

    // Remove from permissions list
    setPermissions((permissions) => permissions.filter((p) => p.id !== requestId))

    enqueueSnackbar('✓ Permission revoked!', { variant: 'success' })
  } catch (error) {
    enqueueSnackbar(error.message, { variant: 'error' })
  }
}
```

**Integration in [ActivePermissions.tsx](../../src/pages/Dashboard/ActivePermissions.tsx):**

```typescript
const handleRevoke = async (permission: Permission) => {
  const confirmed = window.confirm(`Revoke access for ${permission.organizationName}?`)
  if (!confirmed) return

  setProcessing(permission.id)
  try {
    await consentContractClient.revokeConsent(permission.id, userAddress, permission.organizationAddress)

    // Remove from list
    setPermissions((p) => p.filter((perm) => perm.id !== permission.id))
    enqueueSnackbar('Permission revoked on blockchain!', { variant: 'success' })
  } catch (error) {
    enqueueSnackbar('Failed to revoke', { variant: 'error' })
  } finally {
    setProcessing(null)
  }
}
```

---

### Example 4: Revoke All Permissions (User)

```typescript
import { consentContractClient } from '../utils/contractClient'

const handleRevokeAll = async () => {
  const confirmed = window.confirm('This will revoke ALL active permissions. Are you sure?')
  if (!confirmed) return

  try {
    await consentContractClient.revokeAll(userAddress)

    // Clear all permissions
    setPermissions([])

    enqueueSnackbar('✓ All permissions revoked!', { variant: 'success' })
  } catch (error) {
    enqueueSnackbar(error.message, { variant: 'error' })
  }
}
```

---

### Example 5: Get Consent Request Details

```typescript
import { consentContractClient } from '../utils/contractClient'

const handleGetDetails = async (requestId: number, userAddress: string, orgAddress: string) => {
  try {
    const consentData = await consentContractClient.getConsentRequest(requestId, userAddress, orgAddress)

    if (consentData) {
      console.log('Consent Status:', consentData.status)
      console.log('Expires:', new Date(consentData.expiryTime * 1000))
      console.log('Data Types:', consentData.dataTypes)
    }
  } catch (error) {
    console.error('Failed to fetch consent:', error)
  }
}
```

---

### Example 6: Get Active Consent Count

```typescript
import { consentContractClient } from '../utils/contractClient'

// View-only call - no transaction cost
const loadActiveConsentCount = async (userAddress: string) => {
  try {
    const count = await consentContractClient.getActiveConsentCount(userAddress)
    console.log(`Active consents: ${count}`)
    setActiveConsentCount(count)
  } catch (error) {
    console.error('Failed to fetch count:', error)
  }
}
```

---

## 🔄 Integration with Zustand Store

Update `src/store/index.ts` to include blockchain operations:

```typescript
import { consentContractClient } from '../utils/contractClient'

// In AppStore interface, add:
blockchainInitialized: boolean
blockchainError: string | null
isBlockchainLoading: boolean

// In create() function, add actions:

initBlockchain: async (userAddress: string) => {
  set({ isBlockchainLoading: true })
  try {
    await consentContractClient.initialize(userAddress)
    set({ blockchainInitialized: true, blockchainError: null })
  } catch (error) {
    const message = (error as Error).message
    set({ blockchainInitialized: false, blockchainError: message })
  } finally {
    set({ isBlockchainLoading: false })
  }
},

requestDataAccessOnChain: async (
  userAddress: string,
  organizationAddress: string,
  dataTypes: string,
  durationDays: number
) => {
  set({ isBlockchainLoading: true })
  try {
    const requestId = await consentContractClient.requestAccess(
      userAddress,
      organizationAddress,
      dataTypes,
      durationDays
    )
    set({ blockchainError: null })
    return requestId
  } catch (error) {
    const message = (error as Error).message
    set({ blockchainError: message })
    throw error
  } finally {
    set({ isBlockchainLoading: false })
  }
},

approveConsentOnChain: async (
  requestId: number,
  userAddress: string,
  organizationAddress: string
) => {
  set({ isBlockchainLoading: true })
  try {
    await consentContractClient.approveConsent(
      requestId,
      userAddress,
      organizationAddress
    )
    set({ blockchainError: null })
  } catch (error) {
    const message = (error as Error).message
    set({ blockchainError: message })
    throw error
  } finally {
    set({ isBlockchainLoading: false })
  }
},

revokeConsentOnChain: async (
  requestId: number,
  userAddress: string,
  organizationAddress: string
) => {
  set({ isBlockchainLoading: true })
  try {
    await consentContractClient.revokeConsent(
      requestId,
      userAddress,
      organizationAddress
    )
    set({ blockchainError: null })
  } catch (error) {
    const message = (error as Error).message
    set({ blockchainError: message })
    throw error
  } finally {
    set({ isBlockchainLoading: false })
  }
},

revokeAllOnChain: async (userAddress: string) => {
  set({ isBlockchainLoading: true })
  try {
    await consentContractClient.revokeAll(userAddress)
    set({ blockchainError: null })
  } catch (error) {
    const message = (error as Error).message
    set({ blockchainError: message })
    throw error
  } finally {
    set({ isBlockchainLoading: false })
  }
},
```

---

## 📊 Update UI Components

### In App.tsx - Initialize on wallet connection:

```typescript
import { consentContractClient } from './utils/contractClient'

export const App = () => {
  const { setAuthenticated, setUserAddress, initBlockchain } = useAppStore()
  const wallet = useWallet()

  useEffect(() => {
    if (wallet?.connectedAccounts?.length) {
      const userAddress = wallet.connectedAccounts[0]
      setUserAddress(userAddress)
      setAuthenticated(true)

      // Initialize blockchain client
      initBlockchain(userAddress).catch(error =>
        console.error('Blockchain init failed:', error)
      )
    }
  }, [wallet?.connectedAccounts])

  return (
    // ... rest of component
  )
}
```

### Show blockchain status in Navbar:

```typescript
export const Navbar = () => {
  const { blockchainInitialized, blockchainError } = useAppStore()

  return (
    <div className="navbar">
      {/* ... existing navbar content ... */}

      {blockchainError && (
        <div className="error-badge">
          ⚠️ Blockchain: {blockchainError}
        </div>
      )}

      {blockchainInitialized && (
        <div className="success-badge">
          ✓ Connected to blockchain
        </div>
      )}
    </div>
  )
}
```

---

## ✅ Testing Checklist

- [ ] Contract deployed to LocalNet
- [ ] App ID updated in contractConfig.ts
- [ ] .env.local configured
- [ ] Contract client initializes after wallet connection
- [ ] requestAccess creates requests successfully
- [ ] approveConsent updates request status
- [ ] rejectConsent works correctly
- [ ] revokeConsent removes permissions
- [ ] revokeAll clears all permissions
- [ ] getConsentRequest retrieves correct data
- [ ] getActiveConsentCount returns accurate count
- [ ] Error handling displays user-friendly messages
- [ ] All components render without errors
- [ ] Blockchain transactions appear in AlgoExplorer

---

## 🐛 Troubleshooting

### Error: "Contract client not initialized"

**Cause:** `initialize()` not called before using client methods
**Fix:** Ensure `await consentContractClient.initialize(userAddress)` is called after wallet connection

### Error: "Only user can approve"

**Cause:** Transaction caller is not the user
**Fix:** Verify `userAddress` parameter matches the wallet that signed the transaction

### Error: "Request not found"

**Cause:** Invalid requestId, userAddress, or organizationAddress
**Fix:** Double-check all parameters match those used in `requestAccess()`

### Error: "Request expired"

**Cause:** Current time > request expiry time
**Fix:** Check expiry calculation: `expiryTime = createdTime + (durationDays * 86400)`

---

## 🔍 Viewing Transactions

### LocalNet (Local)

- **Algodexplorer:** http://localhost:8980
- View all transactions created locally

### TestNet

- **AlgoExplorer:** https://testnet.algoexplorer.io
- Search for your address or transaction ID

### MainNet

- **AlgoExplorer:** https://algoexplorer.io
- Production transaction viewing

### Helper Functions

```typescript
import { getApplicationExplorerUrl, getTransactionExplorerUrl, getAccountExplorerUrl } from '../contracts/contractConfig'

// Get app URL
const appUrl = getApplicationExplorerUrl()
console.log(appUrl) // https://testnet.algoexplorer.io/application/1002

// Get transaction URL
const txUrl = getTransactionExplorerUrl(txId)
console.log(txUrl) // https://testnet.algoexplorer.io/tx/TXID

// Get account URL
const accountUrl = getAccountExplorerUrl(userAddress)
console.log(accountUrl) // https://testnet.algoexplorer.io/address/AAAAA...
```

---

## 📚 Quick Reference

### Initialize

```typescript
await consentContractClient.initialize(userAddress)
```

### Request Access

```typescript
const requestId = await consentContractClient.requestAccess(userAddress, orgAddress, 'email,phone', 30)
```

### Approve

```typescript
await consentContractClient.approveConsent(requestId, userAddress, orgAddress)
```

### Revoke

```typescript
await consentContractClient.revokeConsent(requestId, userAddress, orgAddress)
```

### Revoke All

```typescript
await consentContractClient.revokeAll(userAddress)
```

### Get Details

```typescript
const data = await consentContractClient.getConsentRequest(requestId, userAddress, orgAddress)
```

### Get Count

```typescript
const count = await consentContractClient.getActiveConsentCount(userAddress)
```

---

## 🎓 Component Integration Checklist

- [ ] ConsentRequests.tsx - ✓ approveConsent, rejectConsent, getConsentRequest
- [ ] ActivePermissions.tsx - ✓ revokeConsent, revokeAll, getActiveConsentCount
- [ ] OrganizationDashboard.tsx - ✓ requestAccess
- [ ] UserDashboard.tsx - ✓ display activeConsents count
- [ ] App.tsx - ✓ initialize client on wallet connection
- [ ] Navbar.tsx - ✓ show blockchain connection status
- [ ] Transparency.tsx - ✓ display contract app ID and address

---

**Ready to build on Algorand blockchain! 🚀**

Next: Deploy to TestNet and test with real users.
