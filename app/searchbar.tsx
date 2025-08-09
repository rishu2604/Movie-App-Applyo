import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import { useState } from "react";

interface SearchBarProps {
  title: string;
  selectedYear?: number;
  type: string;
  handleYearSelect: (year: number) => void;
  handleInputChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  handleTypeChange: (event: React.ChangeEvent<HTMLSelectElement>) => void;
  hasSearched: boolean;
}
export default function SearchBar({
  title,
  selectedYear,
  type,
  handleYearSelect,
  handleInputChange,
  handleTypeChange,
  hasSearched,
}: SearchBarProps) {
  const [yearClicked, setYearClicked] = useState<boolean>(false);

  const thisYear = new Date().getFullYear();
  const maxDate = new Date(thisYear, 11, 31);

  const years = Array.from({ length: 30 }, (_, i) => thisYear - i);

  return (
    <div className="flex flex-col items-center justify-center gap-8 max-w-4xl w-full mx-auto text-center px-4">
      {!hasSearched && (
        <>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-gray-800">
            Search for your favourite{" "}
            <span className="text-[#2051AC]">Movies</span> and{" "}
            <span className="text-[#2051AC]">Series</span>
          </h1>

          <p className="text-gray-500 max-w-2xl text-lg">
            Discover details, ratings, and more for any movie or TV show
            instantly.
          </p>
        </>
      )}

      <div className="flex items-center w-full max-w-2xl bg-white border border-gray-200 px-5 py-3 rounded-full shadow-md hover:shadow-lg focus-within:shadow-lg transition-all duration-300">
        <SearchOutlinedIcon className="text-gray-400" />
        <input
          className="flex-1 outline-none bg-transparent ml-3 text-lg placeholder-gray-400"
          type="text"
          placeholder="Search movies or series..."
          value={title}
          onChange={handleInputChange}
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-4 w-full max-w-2xl">
        <select
          value={type}
          onChange={handleTypeChange}
          className="px-4 py-3 rounded-full border border-gray-200 bg-white shadow-sm hover:shadow-md focus:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-200 flex-1"
        >
          <option value="" disabled>
            Movie Type
          </option>
          <option value="movie">Movie</option>
          <option value="series">Series</option>
          <option value="episode">Episode</option>
        </select>

        <select
          value={selectedYear || ""}
          onChange={(e) => handleYearSelect(Number(e.target.value))}
          className="px-4 py-3 rounded-full border border-gray-200 bg-white shadow-sm hover:shadow-md focus:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-200 flex-1"
        >
          <option value="">Year</option>
          {years.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
