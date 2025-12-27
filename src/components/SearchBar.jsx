import { debounce } from "lodash";

const SearchBar = ({ setSearch }) => {
  const handleSearch = debounce((value) => {
    setSearch(value);
  }, 500);

  return (
    <input
      type="text"
      placeholder="Search product..."
      onChange={(e) => handleSearch(e.target.value)}
    />
  );
};

export default SearchBar;
