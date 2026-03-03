const Search = ({ searchQuery, setSearchQuery }) => {
  return (
    <div className="search">
      <div>
        <img src="./search.svg" alt="Search icon" />
        <input
          type="text"
          placeholder="Search through thousands of movies"
          value={searchQuery}
          // listening any key press in the input
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
    </div>
  );
};

export default Search;
