import SearchBar from "./SearchBar"

function Navbar({ onSearch }) {
    return (
        <nav className="navbar navbar-expand-lg bg-body-tertiary">
            <div className="container-fluid">
                <a className="navbar-brand ms-0" href="#">
                    BookShelf
                </a>
                <SearchBar onSearch={onSearch}/>   
            </div>
        </nav>
    )
}
export default Navbar