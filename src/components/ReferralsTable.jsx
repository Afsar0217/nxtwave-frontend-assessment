import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { formatDate, formatProfit } from '../utils/formatters'

const PAGE_SIZE = 10

export default function ReferralsTable({
  referrals = [],
  search,
  sort,
  loading = false,
  error = '',
  onSearchChange,
  onSortChange,
}) {
  const navigate = useNavigate()
  const [currentPage, setCurrentPage] = useState(1)

  useEffect(() => {
    setCurrentPage(1)
  }, [search, sort, referrals])

  const totalEntries = referrals.length
  const totalPages = Math.max(1, Math.ceil(totalEntries / PAGE_SIZE))
  const safePage = Math.min(currentPage, totalPages)
  const startIndex = (safePage - 1) * PAGE_SIZE
  const pageRows = referrals.slice(startIndex, startIndex + PAGE_SIZE)
  const from = totalEntries === 0 ? 0 : startIndex + 1
  const to = Math.min(startIndex + PAGE_SIZE, totalEntries)

  function goToPage(page) {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)))
  }

  return (
    <section className="card referrals-table-section">
      <h2 className="section-title">All referrals</h2>

      <div className="table-controls">
        <div className="search-control">
          <label htmlFor="referral-search">Search</label>
          <input
            id="referral-search"
            type="text"
            placeholder="Name or service…"
            aria-label="Search referrals"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
        <div className="sort-control">
          <label htmlFor="referral-sort">
            Sort by date{' '}
            <select
              id="referral-sort"
              value={sort}
              onChange={(e) => onSortChange(e.target.value)}
            >
              <option value="desc">Newest first</option>
              <option value="asc">Oldest first</option>
            </select>
          </label>
        </div>
      </div>

      {error && (
        <p className="error-alert table-error" role="alert">
          {error}
        </p>
      )}

      <div className={`table-wrapper ${loading ? 'table-loading' : ''}`}>
        <table className="referrals-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Service</th>
              <th>Date</th>
              <th>Profit</th>
            </tr>
          </thead>
          <tbody>
            {!loading && pageRows.length === 0 ? (
              <tr>
                <td>No matching entries</td>
                <td>No matching entries</td>
                <td>No matching entries</td>
                <td>No matching entries</td>
              </tr>
            ) : (
              pageRows.map((row) => (
                <tr
                  key={row.id}
                  className="referral-row"
                  onClick={() => navigate(`/referral/${row.id}`)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      navigate(`/referral/${row.id}`)
                    }
                  }}
                  tabIndex={0}
                  role="link"
                >
                  <td>{row.name}</td>
                  <td>{row.serviceName}</td>
                  <td>{formatDate(row.date)}</td>
                  <td className="profit-cell">{formatProfit(row.profit)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {totalEntries > 0 && (
        <div className="pagination">
          <div className="pagination-buttons">
            <button
              type="button"
              className="btn btn-outline"
              disabled={safePage === 1}
              onClick={() => goToPage(safePage - 1)}
            >
              Previous
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                type="button"
                className={`btn btn-page ${page === safePage ? 'active' : ''}`}
                onClick={() => goToPage(page)}
              >
                {page}
              </button>
            ))}
            <button
              type="button"
              className="btn btn-outline"
              disabled={safePage === totalPages}
              onClick={() => goToPage(safePage + 1)}
            >
              Next
            </button>
          </div>
          <p className="pagination-summary">
            Showing {from}–{to} of {totalEntries} entries
          </p>
        </div>
      )}
    </section>
  )
}
