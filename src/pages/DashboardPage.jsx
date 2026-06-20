import { useEffect, useRef, useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import OverviewMetrics from '../components/OverviewMetrics'
import ServiceSummary from '../components/ServiceSummary'
import ShareReferral from '../components/ShareReferral'
import ReferralsTable from '../components/ReferralsTable'
import { fetchReferrals } from '../services/api'

function useDebouncedValue(value, delay = 300) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])

  return debounced
}

export default function DashboardPage() {
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('desc')
  const [dashboardData, setDashboardData] = useState(null)
  const [referrals, setReferrals] = useState([])
  const [initialLoading, setInitialLoading] = useState(true)
  const [tableLoading, setTableLoading] = useState(false)
  const [error, setError] = useState('')
  const [tableError, setTableError] = useState('')

  const debouncedSearch = useDebouncedValue(search)
  const hasLoadedOnce = useRef(false)

  useEffect(() => {
    let cancelled = false
    const isTableUpdate = hasLoadedOnce.current

    async function load() {
      if (isTableUpdate) {
        setTableLoading(true)
        setTableError('')
      } else {
        setInitialLoading(true)
        setError('')
      }

      try {
        const result = await fetchReferrals({ search: debouncedSearch, sort })
        if (cancelled) return

        setDashboardData({
          metrics: result.metrics,
          serviceSummary: result.serviceSummary,
          referral: result.referral,
        })
        setReferrals(result.referrals ?? [])
        hasLoadedOnce.current = true
      } catch (err) {
        if (cancelled) return
        const message = `${err.message}${err.status ? ` (${err.status})` : ''}`

        if (isTableUpdate) {
          setTableError(message)
        } else {
          setError(message)
          setDashboardData(null)
        }
      } finally {
        if (!cancelled) {
          setInitialLoading(false)
          setTableLoading(false)
        }
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [debouncedSearch, sort])

  return (
    <div className="page-layout">
      <Navbar />
      <main className="main-content">
        <header className="page-header">
          <h1>Referral Dashboard</h1>
          <p>Track your referrals, earnings, and partner activity in one place.</p>
        </header>

        {initialLoading && <p className="loading-text">Loading...</p>}

        {error && (
          <p className="error-alert" role="alert">
            {error}
          </p>
        )}

        {!initialLoading && !error && dashboardData && (
          <>
            <OverviewMetrics metrics={dashboardData.metrics} />
            <ServiceSummary serviceSummary={dashboardData.serviceSummary} />
            <ShareReferral referral={dashboardData.referral} />
            <ReferralsTable
              referrals={referrals}
              search={search}
              sort={sort}
              loading={tableLoading}
              error={tableError}
              onSearchChange={setSearch}
              onSortChange={setSort}
            />
          </>
        )}
      </main>
      <Footer />
    </div>
  )
}
