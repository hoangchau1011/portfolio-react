
export default function TagFilter({
    tags = [],
    activeTag,
    onChange
}) {
    return (
        <div
            className="filter-list"
            role="group"
            aria-label="Lọc theo lĩnh vực"
        >
            {['all', ...tags].map(tag => (
                <button
                    key={tag}
                    type="button"
                    className={`filter-button ${activeTag === tag ? 'active' : ''
                        }`}
                    aria-pressed={activeTag === tag}
                    onClick={() => onChange(tag)}
                >
                    {tag === 'all' ? 'Tất cả' : tag}
                </button>
            ))}
        </div>
    );
}
