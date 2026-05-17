import { useState } from 'react'

export default function PromptCard({ prompt }) {
  const [copied, setCopied] = useState(false)
  const [expanded, setExpanded] = useState(false)

  function copyPrompt() {
    navigator.clipboard.writeText(prompt.prompt)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  const isLong = prompt.prompt.length > 200

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h3 className="card-title">{prompt.title}</h3>
          <span className="card-category">{prompt.category}</span>
        </div>
        <button className="copy-btn" onClick={copyPrompt}>
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>

      <p className="card-prompt">
        {isLong && !expanded
          ? prompt.prompt.slice(0, 200) + '…'
          : prompt.prompt}
      </p>

      {isLong && (
        <button className="expand-btn" onClick={() => setExpanded(e => !e)}>
          {expanded ? 'Show less' : 'Show more'}
        </button>
      )}

      {prompt.notes && <p className="card-notes">{prompt.notes}</p>}

      {prompt.tags.length > 0 && (
        <div className="card-tags">
          {prompt.tags.map(tag => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>
      )}
    </div>
  )
}
