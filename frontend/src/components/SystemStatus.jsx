
import { useQuery } from '@tanstack/react-query'
import { getBackendHealth } from '../services/api'

export default function SystemStatus({
  compact = false,
}) {
  const {
    data,
    isPending,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ['backend-health'],
    queryFn: getBackendHealth,
    refetchInterval: 30000,
    retry: 1,
  })

  const connected =
    !isError && data?.status === 'UP'

  const status = isPending
    ? 'checking'
    : connected
      ? 'online'
      : 'offline'

  const label = isPending
    ? 'Connecting'
    : connected
      ? 'Backend connected'
      : 'Backend unavailable'

  return (
    <button
      type="button"
      className={`nexora-system-status ${status}`}
      onClick={() => refetch()}
      disabled={isFetching}
      title={`${label}. Click to refresh.`}
      aria-label={`${label}. Refresh status.`}
    >
      <span className="nexora-status-dot" />

      {!compact && (
        <span className="nexora-status-content">
          <span className="nexora-status-label">
            {label}
          </span>

          <span className="nexora-status-version">
            {connected
              ? `API v${data.version || '0.0.1'}`
              : 'Connection monitor'}
          </span>
        </span>
      )}
    </button>
  )
}
