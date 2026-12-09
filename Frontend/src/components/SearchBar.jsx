function SearchBar({ search, setSearch }) {

    return (
        <input
            type="text"
            placeholder="Search your tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-bar"
        />
    );
}

export default SearchBar;