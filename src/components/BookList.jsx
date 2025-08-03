import BookCard from "./BookCard"

function BookList({ books, onSeeMore }) {
  if (!Array.isArray(books)) return null
  return (
    <div className="d-flex flex-wrap justify-content-center">
      {books
        .filter(book => book.volumeInfo) 
        .map(book => (
          <BookCard key={book.id} book={book} onSeeMore={onSeeMore}/>
        ))}
    </div>
  );
}
            
export default BookList 