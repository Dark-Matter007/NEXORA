import { useQuery } from '@tanstack/react-query'
import { getBackendHealth } from './services/api'

export default function App() {
  const {
    data,
    isPending,
    isError,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: ['backend-health'],
    queryFn: getBackendHealth,
    refetchInterval: 30000,
  })

  const connected = data?.status === 'UP'

  return (
    <main className="min-h-screen bg-[#09090b] flex items-center justify-center p-6">
      <section className="w-full max-w-xl rounded-3xl border border-zinc-800 bg-[#111114] p-10 text-center">

        <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#dc143c] text-4xl font-black text-white">
          N
        </div>

        <h1 className="text-5xl font-black tracking-[0.2em]">
          NEXORA
        </h1>

        <p className="mt-4 text-zinc-400">
          Your entire digital world. One platform.
        </p>

        <div className="mt-10 rounded-xl border border-zinc-800 bg-black/30 p-6">

          <p className="mb-3 text-sm text-zinc-400">
            SYSTEM CONNECTION
          </p>

          <div
            className={`text-xl font-semibold ${
              connected
                ? 'text-green-500'
                : isError
                  ? 'text-red-500'
                  : 'text-yellow-500'
            }`}
          >
            {isPending
              ? 'Connecting to backend...'
              : connected
                ? 'Backend Connected'
                : 'Backend Unavailable'}
          </div>

          {connected && (
            <div className="mt-4 space-y-2 text-sm text-zinc-400">
              <p>{data.message}</p>
              <p>API Version: {data.version}</p>
              <p>System Status: {data.status}</p>
            </div>
          )}

          <button
            onClick={() => refetch()}
            disabled={isFetching}
            className="mt-6 rounded-lg bg-[#dc143c] px-6 py-3 font-semibold text-white hover:bg-red-700 disabled:opacity-50"
          >
            {isFetching ? 'Checking...' : 'Check Connection'}
          </button>

        </div>

        <p className="mt-8 text-xs tracking-widest text-zinc-500">
          NEXORA FOUNDATION · V0.0.1
        </p>

      </section>
    </main>
  )
}