function BookDetail({ book, onClose }) {
  if (!book || !book.volumeInfo) {
    return null; // Return nothing if book is null or volumeInfo is missing
  }

  const {
    title = "No Title Available",
    authors = ["Unknown Authors"],
    imageLinks = {},
    description = "No description available",
  } = book.volumeInfo;

  return (
    <div className="modal">
      <div className="modal-content">
        <span className="close" onClick={onClose}>
          &times;
        </span>
        <h2>{title}</h2>
        <p>Authors: {authors.join(", ")}</p>
        <img
          src={
            imageLinks.thumbnail || "https://placehold.co/150x200?text=No+Image"
          }
          alt={title}
        />
        <p>{description}</p>
      </div>
    </div>
  );
}

export default BookDetail;
