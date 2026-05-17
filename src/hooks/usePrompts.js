import { useState, useEffect } from 'react'

const SHEET_ID = '1wMYIn9kxH3WAr_NK6KCUQznD7X_znwFiBD-Q_OeqYIY'
const RANGE = 'Form Responses 1!A:F'

function parseRow(row) {
  return {
    timestamp: row[0] || '',
    title: row[1] || '',
    prompt: row[2] || '',
    tags: row[3] ? row[3].split(',').map(t => t.trim()).filter(Boolean) : [],
    category: row[4] || 'Uncategorized',
    notes: row[5] || '',
  }
}

export function usePrompts() {
  const [prompts, setPrompts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const apiKey = import.meta.env.VITE_SHEETS_API_KEY
    if (!apiKey) {
      setError('Missing VITE_SHEETS_API_KEY in .env')
      setLoading(false)
      return
    }

    const url = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${RANGE}?key=${apiKey}`

    fetch(url)
      .then(res => {
        if (!res.ok) throw new Error(`Sheets API error: ${res.status}`)
        return res.json()
      })
      .then(data => {
        const rows = data.values || []
        const [_header, ...dataRows] = rows
        setPrompts(dataRows.map(parseRow).filter(p => p.title))
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  return { prompts, loading, error }
}
