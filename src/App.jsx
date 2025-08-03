import { useEffect, useState } from "react";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./components/NavBar";
import Footer from "./components/Footer";
import BookList from "./components/BookList";
import BookCard from "./components/BookCard";
import fetchBooks from "./services/api-client";
import useBooks from "./services/useBooks";
import BookDetail from "./components/BookDetail";

function App() {
  const [selectedBook, setSelectedBook] = useState(null);
  const { books, loading, setSearchTerm } = useBooks("fiction");

  function handleSearch(query) {
    setSearchTerm(query);
  }
  function handleSeeMore(book) {
    setSelectedBook(book);
  }
  function handleCloseModal() {
    setSelectedBook(null);
  }
  return (
    <>
      <Navbar onSearch={handleSearch} />

      {loading ? (
        <p className="placeholder-glow display-6 text-body-secondary">
          <span className="placeholder col-12">Loading</span>
        </p>
      ) : (
        <BookList books={books} onSeeMore={handleSeeMore}/>
      )}

      {selectedBook && <p>{selectedBook.volumeInfo.title}</p>}

      <Footer />
      <BookDetail book={selectedBook} onClose={handleCloseModal}/>
    </>
  ) 
}

export default App;
