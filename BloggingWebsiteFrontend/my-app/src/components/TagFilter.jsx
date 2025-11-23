export default function TagFilter({ tags, onSelect }) {
  return (
    <div className="tag-container">
      {tags.map((tag) => (
        <button key={tag} className="tag-btn" onClick={() => onSelect(tag)}>
          {tag}
        </button>
      ))}
    </div>
  );
}
