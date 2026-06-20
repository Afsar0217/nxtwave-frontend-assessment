import { useState } from 'react'

export default function ShareReferral({ referral }) {
  const [copiedField, setCopiedField] = useState(null)

  if (!referral) return null

  async function handleCopy(value, field) {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedField(field)
      setTimeout(() => setCopiedField(null), 2000)
    } catch {
      // clipboard unavailable
    }
  }

  return (
    <section className="card share-referral" aria-label="Share referral">
      <h2 className="section-title">Refer friends and earn more</h2>
      <div className="share-field">
        <label htmlFor="referral-link">Your Referral Link</label>
        <div className="share-input-row">
          <input id="referral-link" type="text" readOnly value={referral.link} />
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => handleCopy(referral.link, 'link')}
          >
            Copy
          </button>
        </div>
        {copiedField === 'link' && <span className="copy-feedback">Copied!</span>}
      </div>
      <div className="share-field">
        <label htmlFor="referral-code">Your Referral Code</label>
        <div className="share-input-row">
          <input id="referral-code" type="text" readOnly value={referral.code} />
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => handleCopy(referral.code, 'code')}
          >
            Copy
          </button>
        </div>
        {copiedField === 'code' && <span className="copy-feedback">Copied!</span>}
      </div>
    </section>
  )
}
