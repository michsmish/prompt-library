export default function FilterBar({ categories, tags, activeCategory, activeTags, onCategory, onTag }) {
  return (
    <div className="filter-bar">
      <div className="filter-group">
        <span className="filter-label">Category</span>
        <div className="filter-chips">
          <button
            className={`chip ${activeCategory === null ? 'chip-active' : ''}`}
            onClick={() => onCategory(null)}
          >
            All
          </button>
          {categories.map(cat => (
            <button
              key={cat}
              className={`chip ${activeCategory === cat ? 'chip-active' : ''}`}
              onClick={() => onCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {tags.length > 0 && (
        <div className="filter-group">
          <span className="filter-label">Tags</span>
          <div className="filter-chips">
            {tags.map(tag => (
              <button
                key={tag}
                className={`chip ${activeTags.includes(tag) ? 'chip-active' : ''}`}
                onClick={() => onTag(tag)}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
