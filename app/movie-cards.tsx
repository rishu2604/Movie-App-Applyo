import { MovieSearchResult } from "@/interfaces/movie";
import Image from "next/image";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

interface MovieCardsProps {
  title: string;
  year?: number;
  type?: string;
  handleMovieClick: (id: string) => void;
}

export default function MovieCards({
  title,
  year,
  type,
  handleMovieClick,
}: MovieCardsProps) {
  const [movies, setMovies] = useState<MovieSearchResult[]>([]);
  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);

  const handleChange = (newPage: number) => {
    setPage(newPage);
  };

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);

      const defaultMovieTitles = ["Avengers", "Star Wars", "Harry Potter"];
      const movieToSearch =
        title?.trim() ||
        defaultMovieTitles[
          Math.floor(Math.random() * defaultMovieTitles.length)
        ];

      try {
        const params = new URLSearchParams({
          s: movieToSearch,
          page: page.toString(),
        });
        if (year) params.append("y", year.toString());
        if (type) params.append("type", type);

        const response = await fetch(
          `https://www.omdbapi.com/?apikey=b26a5dfb&${params.toString()}`
        );

        const data = await response.json();
        console.log("🚀 ~ fetchMovies ~ data:", data);
        if (data.Response === "True" && data.Search) {
          setMovies(data.Search);
          setTotalPages(Math.ceil(Number(data.totalResults) / 10));
        } else {
          setMovies([]);
          setTotalPages(0);
        }
      } catch (error) {
        toast.error("Failed to fetch movies. Please try again later.", {
          theme: "colored",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [title, year, type, page]);

  return (
    <div className="flex flex-col items-center w-full my-8">
      {loading ? (
        <div className="flex justify-center items-center w-full h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#2051AC] border-t-transparent"></div>
        </div>
      ) : (
        <>
          <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 w-full max-w-screen-xl px-4">
            {movies.map((movie) => {
              const posterSrc =
                movie.Poster && movie.Poster !== "N/A"
                  ? movie.Poster
                  : "/image-not-avialable.png";

              return (
                <li
                  key={movie.imdbID}
                  className="flex flex-col items-center cursor-pointer"
                  onClick={() => handleMovieClick(movie.imdbID)}
                >
                  <div className="w-full aspect-[2/3] relative overflow-hidden rounded-xl shadow hover:scale-105 transition-transform duration-300">
                    <Image
                      src={posterSrc}
                      alt={movie.Title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-2 font-medium text-center">{movie.Title}</p>
                  <p className="text-sm text-gray-500">{movie.Year}</p>
                </li>
              );
            })}
          </ul>

          {totalPages > 1 && (
            <div className="flex items-center gap-2 mt-6">
              <button
                disabled={page === 1}
                onClick={() => handleChange(page - 1)}
                className="px-3 py-1 rounded-lg border border-gray-300 bg-white disabled:opacity-50"
              >
                &lt;
              </button>
              {Array.from(
                { length: Math.min(totalPages, 5) },
                (_, i) => i + 1
              ).map((p) => (
                <button
                  key={p}
                  onClick={() => handleChange(p)}
                  className={`px-3 py-1 rounded-lg border ${
                    p === page
                      ? "bg-[#2051AC] text-white"
                      : "bg-white border-gray-300"
                  }`}
                >
                  {p}
                </button>
              ))}
              <button
                disabled={page === totalPages}
                onClick={() => handleChange(page + 1)}
                className="px-3 py-1 rounded-lg border border-gray-300 bg-white disabled:opacity-50"
              >
                &gt;
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
