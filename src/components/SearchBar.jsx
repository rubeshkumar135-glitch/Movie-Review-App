

function SearchBar({ search, setSearch }) {
  return (
        <input
            type="text"
            placeholder="Search movies..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-80 md:w-150  mx-auto flex rounded-2xl px-3 bg-gray-800 text-white py-1 border  mb-5"
        />
  );
}

export default SearchBar;