export default function Pagination({ page, onNext, onPrev }) {
  return (
    <div className="pagination">
      <button disabled={page === 1} onClick={onPrev}>
        Previous
      </button>
      <span>Page {page}</span>
      <button onClick={onNext}>Next</button>
    </div>
  );
}
