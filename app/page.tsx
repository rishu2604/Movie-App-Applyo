"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "./header";
import MovieCards from "./movie-cards";
import SearchBar from "./searchbar";
import { Movie } from "@/interfaces/movie";
import { toast } from "react-toastify";

export default function Home() {
  const [selectedYear, setSelectedYear] = useState<number>();
  const [title, setTitle] = useState<string>("");
  const [type, setType] = useState<string>("");

  const [hasSearched, setHasSearched] = useState(false);

  const [selectedMovie, setSelectedMovie] = useState<any>(null);
  const [selectedMovieId, setSelectedMovieId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const handleYearSelect = (year: number) => {
    setSelectedYear(year);
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(event.target.value);
  };

  const handleTypeChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setType(event.target.value);
  };

  const handleMovieClick = (id: string) => {
    setSelectedMovieId(id);
  };

  const handleSearch = () => {
    if (title.trim()) {
      setHasSearched(true);
    }
  };

  useEffect(() => {
    if (!selectedMovieId) return;

    const fetchMovieDetails = async () => {
      try {
        const response = await fetch(
          `https://www.omdbapi.com/?apikey=b26a5dfb&i=${selectedMovieId}&plot=full`
        );
        const data: Movie = await response.json();
        setSelectedMovie(data);
        dialogRef.current?.showModal();
      } catch (error) {
        toast.error("Failed to fetch movie details. Please try again later.", {
          theme: "colored",
        });
      }
    };

    fetchMovieDetails();
  }, [selectedMovieId]);

  const handleCloseDialog = () => {
    dialogRef.current?.close();
    setSelectedMovie(null);
  };

  return (
    <div className="w-full min-h-screen flex flex-col">
      <Header />

      <motion.div
        animate={{
          y: hasSearched ? 0 : 0,
          scale: hasSearched ? 0.85 : 1,
        }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
        className={`flex flex-col items-center px-4 transition-all ${
          hasSearched ? "mt-8" : "flex-1 justify-center"
        }`}
      >
        <SearchBar
          title={title}
          selectedYear={selectedYear}
          type={type}
          handleYearSelect={handleYearSelect}
          handleInputChange={handleInputChange}
          handleTypeChange={handleTypeChange}
          hasSearched={hasSearched}
        />
        <button
          onClick={handleSearch}
          className="mt-4 px-6 py-2 bg-[#2051AC] text-white rounded-lg hover:bg-blue-700"
        >
          Search
        </button>
      </motion.div>

      <AnimatePresence>
        {hasSearched && title.trim() && (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.5 }}
            className="mt-8 flex-1"
          >
            <MovieCards
              title={title}
              year={selectedYear}
              type={type}
              handleMovieClick={handleMovieClick}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <dialog
        ref={dialogRef}
        className="max-w-5xl w-full p-8 rounded-2xl shadow-2xl bg-white text-gray-800 border border-gray-200"
      >
        {selectedMovie && (
          <div className="space-y-6">
            <div className="flex flex-col items-center text-center">
              <h2 className="text-3xl font-extrabold text-[#2051AC]">
                {selectedMovie.Title}
              </h2>
              <p className="text-sm text-gray-500">{selectedMovie.Year}</p>
              <img
                src={selectedMovie.Poster}
                alt={selectedMovie.Title}
                className="rounded-xl mt-4 shadow-md max-h-96 object-cover"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <p>
                <span className="font-semibold text-gray-700">Released:</span>{" "}
                {selectedMovie.Released}
              </p>
              <p>
                <span className="font-semibold text-gray-700">Runtime:</span>{" "}
                {selectedMovie.Runtime}
              </p>
              <p>
                <span className="font-semibold text-gray-700">Genre:</span>{" "}
                {selectedMovie.Genre}
              </p>
              <p>
                <span className="font-semibold text-gray-700">Director:</span>{" "}
                {selectedMovie.Director}
              </p>
              <p>
                <span className="font-semibold text-gray-700">Writer:</span>{" "}
                {selectedMovie.Writer}
              </p>
              <p>
                <span className="font-semibold text-gray-700">Actors:</span>{" "}
                {selectedMovie.Actors}
              </p>
              <p>
                <span className="font-semibold text-gray-700">Language:</span>{" "}
                {selectedMovie.Language}
              </p>
              <p>
                <span className="font-semibold text-gray-700">Country:</span>{" "}
                {selectedMovie.Country}
              </p>
              <p>
                <span className="font-semibold text-gray-700">Awards:</span>{" "}
                {selectedMovie.Awards}
              </p>
              <p>
                <span className="font-semibold text-gray-700">
                  IMDB Rating:
                </span>{" "}
                {selectedMovie.imdbRating} ({selectedMovie.imdbVotes} votes)
              </p>
              <p>
                <span className="font-semibold text-gray-700">Box Office:</span>{" "}
                {selectedMovie.BoxOffice}
              </p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <h3 className="font-semibold text-gray-800 mb-2">Plot</h3>
              <p className="text-gray-600 leading-relaxed">
                {selectedMovie.Plot}
              </p>
            </div>

            <div className="flex justify-end">
              <button
                onClick={handleCloseDialog}
                className="px-5 py-2 rounded-lg bg-[#2051AC] text-white font-semibold hover:bg-blue-700 transition"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
