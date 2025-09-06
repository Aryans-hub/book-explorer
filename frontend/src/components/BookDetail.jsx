export default function BookDetail({ book, onClose }) {
  if (!book) return null;
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{book.title}</h3>
          <button className="close" onClick={onClose}>Close</button>
        </div>
        <hr />
        <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: 16 }}>
          <img src={book.thumbnail} alt={book.title} style={{ width: "100%", borderRadius: 12 }} />
          <div>
            <p><b>Price:</b> £{book.price?.toFixed(2)}</p>
            <p><b>Rating:</b> {book.rating}★</p>
            <p><b>Availability:</b> {book.stockText}</p>
            <p className="small"><a href={book.url} target="_blank" rel="noreferrer">View source page ↗</a></p>
          </div>
        </div>
      </div>
    </div>
  );
}
