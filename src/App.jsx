import { useState, useMemo } from 'react'
import { usePrompts } from './hooks/usePrompts'
import PromptCard from './components/PromptCard'
import FilterBar from './components/FilterBar'
import './App.css'

const FORM_URL = 'https://forms.gle/2DNrK5KRk4PwR7PM9'

export default function App() {
  const { prompts, loading, error } = usePrompts()
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState(null)
  const [activeTags, setActiveTags] = useState([])

  const categories = useMemo(() =>
    [...new Set(prompts.map(p => p.category))].sort(), [prompts])

  const tags = useMemo(() =>
    [...new Set(prompts.flatMap(p => p.tags))].sort(), [prompts])

  function toggleTag(tag) {
    setActiveTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag])
  }

  function handleCategory(cat) {
    setActiveCategory(cat)
    setActiveTags([])
  }

  const filtered = useMemo(() => {
    return prompts.filter(p => {
      const matchesSearch = !search ||
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.prompt.toLowerCase().includes(search.toLowerCase()) ||
        p.notes.toLowerCase().includes(search.toLowerCase())

      const matchesCategory = !activeCategory || p.category === activeCategory

      const matchesTags = activeTags.length === 0 ||
        activeTags.every(tag => p.tags.includes(tag))

      return matchesSearch && matchesCategory && matchesTags
    })
  }, [prompts, search, activeCategory, activeTags])

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div>
            <h1 className="header-title">Prompt Library</h1>
            <p className="header-sub">{prompts.length} prompts</p>
          </div>
          <a href={FORM_URL} target="_blank" rel="noopener noreferrer" className="submit-btn">
            + Submit a Prompt
          </a>
        </div>
      </header>

      <main className="main">
        <input
          className="search"
          type="text"
          placeholder="Search prompts..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <FilterBar
          categories={categories}
          tags={tags}
          activeCategory={activeCategory}
          activeTags={activeTags}
          onCategory={handleCategory}
          onTag={toggleTag}
        />

        {loading && <p className="state-msg">Loading prompts...</p>}
        {error && <p className="state-msg error">Error: {error}</p>}

        {!loading && !error && (
          <>
            <p className="results-count">
              {filtered.length} result{filtered.length !== 1 ? 's' : ''}
              {(search || activeCategory || activeTags.length > 0) ? ' (filtered)' : ''}
            </p>
            {filtered.length === 0
              ? <p className="state-msg">No prompts match your filters.</p>
              : (
                <div className="grid">
                  {filtered.map((p, i) => <PromptCard key={i} prompt={p} />)}
                </div>
              )
            }
          </>
        )}
      </main>
    </div>
  )
}
