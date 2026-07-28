import { useState } from "react";

function SearchBar({ onSearch }) {
  const [search, setSearch] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;
    setSearch(value);

    if (onSearch) {
      onSearch(value);
    }
  };

  return (
    <div className="mb-8">

      <input
        type="text"
        placeholder="🔍 Search movies..."
        value={search}
        onChange={handleChange}
        className="w-full bg-gray-900 text-white p-4 rounded-xl border border-gray-700 focus:border-red-600 outline-none"
      />

    </div>
  );
}

export default SearchBar;