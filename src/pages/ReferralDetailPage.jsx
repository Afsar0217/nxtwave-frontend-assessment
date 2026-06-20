import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { fetchReferralById } from '../services/api'
import { formatDate, formatProfit } from '../utils/formatters'

export default function ReferralDetailPage() {
  const { id } = useParams()
  const [referral, setReferral] = useState(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false

    async function load() {
      setLoading(true)
      setError('')
      setNotFound(false)

      try {
        const row = await fetchReferralById(id)
        if (cancelled) return

        if (!row) {
          setNotFound(true)
          setReferral(null)
        } else {
          setReferral(row)
        }
      } catch (err) {
        if (cancelled) return
        const statusPart = err.status ? ` (${err.status})` : ''
        setError(`${err.message}${statusPart}`)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [id])

  return (
    <div className="page-layout">
      <Navbar />
      <main className="main-content">
        <Link to="/" className="back-link" aria-label="Back to dashboard">
          ← Back to dashboard
        </Link>

        {loading && <p className="loading-text">Loading...</p>}

        {error && (
          <p className="error-alert" role="alert">
            {error}
          </p>
        )}

        {notFound && !loading && (
          <div className="detail-not-found">
            <h1>Referral not found</h1>
          </div>
        )}

        {!loading && !error && referral && (
          <>
            <header className="page-header">
              <h1>Referral Details</h1>
              <p>Full information for this referral partner.</p>
            </header>

            <section className="card detail-card">
              <div className="detail-card-header">
                <h2>{referral.name}</h2>
                <span className="service-badge">{referral.serviceName}</span>
              </div>
              <dl className="detail-list">
                <div className="detail-row">
                  <dt>Referral ID</dt>
                  <dd>{referral.id}</dd>
                </div>
                <div className="detail-row">
                  <dt>Name</dt>
                  <dd>{referral.name}</dd>
                </div>
                <div className="detail-row">
                  <dt>Service Name</dt>
                  <dd>{referral.serviceName}</dd>
                </div>
                <div className="detail-row">
                  <dt>Date</dt>
                  <dd>{formatDate(referral.date)}</dd>
                </div>
                <div className="detail-row">
                  <dt>Profit</dt>
                  <dd className="profit-cell">{formatProfit(referral.profit)}</dd>
                </div>
              </dl>
            </section>
          </>
        )}
      </main>
      <Footer />
    </div>
  )
}
