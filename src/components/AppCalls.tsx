import { useWallet } from '@txnlab/use-wallet-react'
import { useSnackbar } from 'notistack'
import { useState } from 'react'

interface AppCallsInterface {
  openModal: boolean
  setModalState: (value: boolean) => void
}

const AppCalls = ({ openModal, setModalState }: AppCallsInterface) => {
  const [loading, setLoading] = useState<boolean>(false)
  const { activeAddress } = useWallet()
  const { enqueueSnackbar } = useSnackbar()

  const sendAppCall = async () => {
    setLoading(true)
    try {
      // Smart contract integration will be completed after deploying contracts
      enqueueSnackbar('Smart contract call placeholder - deploying contracts...', { variant: 'info' })
    } catch (error) {
      enqueueSnackbar(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`, { variant: 'error' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 50,
        opacity: openModal ? 1 : 0,
        pointerEvents: openModal ? 'auto' : 'none',
        transition: 'opacity 0.3s ease',
      }}
    >
      <div
        style={{
          backgroundColor: 'white',
          borderRadius: '0.5rem',
          padding: '2rem',
          maxWidth: '500px',
          width: '90%',
        }}
      >
        <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '1rem' }}>Smart Contract Integration</h3>
        <p style={{ marginBottom: '1rem', color: '#666' }}>
          Contract deployment and app calls will be configured after smart contracts are deployed on Algorand.
        </p>
        <button
          onClick={() => setModalState(!openModal)}
          style={{
            padding: '0.5rem 1rem',
            backgroundColor: '#8b5cf6',
            color: 'white',
            border: 'none',
            borderRadius: '0.5rem',
            cursor: 'pointer',
          }}
        >
          Close
        </button>
      </div>
    </div>
  )
}

export default AppCalls
