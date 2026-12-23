const FILTER_OPTIONS = ['All', 'Food', 'Travel', 'Bills', 'Other'];

function FilterBar({ selectedCategory, onSelectCategory, count }) {
  return (
    <div className="filter-bar">
      <div className="filter-buttons" role="group" aria-label="Filter by category">
        {FILTER_OPTIONS.map((category) => (
          <button
            key={category}
            type="button"
            className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => onSelectCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <span className="record-count">
        Showing {count} {count === 1 ? 'record' : 'records'}
      </span>
    </div>
  );
}

export default FilterBar;
