function BookCard({ book, onSeeMore }) {
  const { title, authors, imageLinks, infoLink } = book.volumeInfo;
  const thumbnail =
    imageLinks?.thumbnail || "https://placehold.co/150x200?text=No+Image";

  return (
    <div className="card m-2" style={{ width: "18rem" }}>
      <img src={thumbnail} className="card-img-top" alt={title} />
      <div className="card-body">
        <h5 className="card-title">{title}</h5>
        <p className="card-text">{authors?.join(", ") || "Unknown Author"}</p>
        <button
          onClick={() => onSeeMore(book)}
          className="btn btn-secondary mb-2"
        >
          Show Title
        </button>
        <a
          href={infoLink || "#"}
          className="btn btn-primary ms-2"
          target="_blank"
          rel="noopener noreferrer"
        >
          See More
        </a>
      </div>
    </div>
  );
}

export default BookCard;
