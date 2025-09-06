export default function BookCard({ book, onOpen }) {
  return (
    <div className="card">
      <img className="thumb" src={book.thumbnail} alt={book.title} loading="lazy" />
      <div className="card-body">
        <div className="title" title={book.title}>{book.title}</div>
        <div className="row">
          <div className="price">£{book.price?.toFixed(2)}</div>
          <div className="badge">{book.rating}★</div>
        </div>
        <div className="row">
          <div className="small">{book.inStock ? "In stock" : "Out of stock"}</div>
          <button onClick={() => onOpen(book)} className="badge">Details</button>
        </div>
      </div>
    </div>
  );
}
