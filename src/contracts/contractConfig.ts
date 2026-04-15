/**
 * PrivyBlock Smart Contract Configuration
 *
 * Update these values after deploying the smart contract to each network
 */

export const PRIVYBLOCK_CONTRACT_CONFIG = {
  // LocalNet - Local development
  // Deploy command: npm run deploy:localnet
  localnet: {
    appId: 1002, // Update with your deployed App ID
    appAddress: 'REPLACE_WITH_APP_ADDRESS', // e.g., 7Z5PWO2C6LFNQFGHWKSK5H47IQP5AJN4M56YFBQ6AV4OEDNVJUOY3MFRQ
    creator: 'REPLACE_WITH_CREATOR_ADDRESS',
    algodServer: 'http://localhost',
    algodPort: 4001,
    algodToken: 'a',
    explorerUrl: 'http://localhost:8980',
  },

  // TestNet - Public testing network
  // Deploy command: npm run deploy:testnet
  testnet: {
    appId: 0, // Update after deployment to TestNet
    appAddress: 'REPLACE_WITH_APP_ADDRESS',
    creator: 'REPLACE_WITH_CREATOR_ADDRESS',
    algodServer: 'https://testnet-api.algonode.cloud',
    algodPort: 443,
    algodToken: '',
    explorerUrl: 'https://testnet.algoexplorer.io',
  },

  // MainNet - Production network
  // Deploy command: npm run deploy:mainnet (CAUTION: USES REAL ALGO)
  mainnet: {
    appId: 0, // Update after deployment to MainNet
    appAddress: 'REPLACE_WITH_APP_ADDRESS',
    creator: 'REPLACE_WITH_CREATOR_ADDRESS',
    algodServer: 'https://mainnet-api.algonode.cloud',
    algodPort: 443,
    algodToken: '',
    explorerUrl: 'https://algoexplorer.io',
  },
}

/**
 * Get contract configuration for current environment
 *
 * Network is determined by VITE_NETWORK environment variable
 * Default: 'localnet' for development
 *
 * @returns Contract configuration object
 */
export const getContractConfig = () => {
  const network = (process.env.VITE_NETWORK || 'localnet') as keyof typeof PRIVYBLOCK_CONTRACT_CONFIG

  if (!PRIVYBLOCK_CONTRACT_CONFIG[network]) {
    throw new Error(`Unknown network: ${network}`)
  }

  const config = PRIVYBLOCK_CONTRACT_CONFIG[network]

  // Validate configuration
  if (config.appId === 0 || config.appId.toString().includes('UPDATE')) {
    if (import.meta.env.DEV) {
      // eslint-disable-next-line no-console
      console.warn(`⚠️  Contract not deployed for network: ${network}`)
      // eslint-disable-next-line no-console
      console.warn(`Please deploy first: npm run deploy:${network}`)
    }
  }

  return config
}

/**
 * Get transaction explorer URL
 *
 * @param txId - Transaction ID
 * @returns Full URL to transaction on explorer
 */
export const getTransactionExplorerUrl = (txId: string): string => {
  const config = getContractConfig()
  const baseUrl = config.explorerUrl || 'https://testnet.algoexplorer.io'
  return `${baseUrl}/tx/${txId}`
}

/**
 * Get application explorer URL
 *
 * @returns Full URL to app on explorer
 */
export const getApplicationExplorerUrl = (): string => {
  const config = getContractConfig()
  const baseUrl = config.explorerUrl || 'https://testnet.algoexplorer.io'
  return `${baseUrl}/application/${config.appId}`
}

/**
 * Get account explorer URL
 *
 * @param address - Account address
 * @returns Full URL to account on explorer
 */
export const getAccountExplorerUrl = (address: string): string => {
  const config = getContractConfig()
  const baseUrl = config.explorerUrl || 'https://testnet.algoexplorer.io'
  return `${baseUrl}/address/${address}`
}

export default PRIVYBLOCK_CONTRACT_CONFIG
