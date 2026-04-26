import { useState } from "react";
import { statusArray } from "../mockData/filter";
function Header({ handleFilter, handleSearch }) {
  const [searchValue, setSearchValue] = useState("");
  const [status, setStatus] = useState("all");

  const handleSearchInput = (e) => {
    setSearchValue(e.target.value);
    handleSearch(e.target.value);
  };

  const handleFilterChange = (e) => {
    setStatus(e.target.value);
    handleFilter(e.target.value);
  };

  return (
    <header className="header">
      <div className="header-content">
        <input
          type="text"
          className="search-input"
          placeholder="Search..."
          value={searchValue}
          onChange={handleSearchInput}
        />

        <select
          title="statusDropdown"
          onChange={handleFilterChange}
          value={status}
          className="status-dropdown"
        >
          {statusArray.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>
    </header>
  );
}

export default Header;
