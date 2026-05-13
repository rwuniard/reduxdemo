import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { selectMovie } from "./moviesSlice";

export function MovieList() {
  const dispatch = useAppDispatch();
  const movies = useAppSelector((state) => state.movies.list);
  const selectedId = useAppSelector((state) => state.movies.selectedId);

  return (
    <div className="flex flex-col h-full">
      <div className="px-6 py-5 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Movies
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
          {movies.length} films
        </p>
      </div>

      <ul className="flex-1 overflow-y-auto divide-y divide-gray-100 dark:divide-gray-700/50">
        {movies.map((movie) => {
          const isSelected = movie.id === selectedId;
          return (
            <li
              key={movie.id}
              className={`px-6 py-4 transition-colors ${
                isSelected
                  ? "bg-rose-50 dark:bg-rose-900/20"
                  : "hover:bg-gray-50 dark:hover:bg-gray-700/30"
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p
                    className={`font-medium truncate ${
                      isSelected
                        ? "text-rose-700 dark:text-rose-300"
                        : "text-gray-900 dark:text-white"
                    }`}
                  >
                    {movie.title}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
                    {movie.director} · {movie.year}
                  </p>
                </div>
                <button
                  onClick={() => dispatch(selectMovie(movie.id))}
                  className={`shrink-0 text-sm font-medium px-3 py-1.5 rounded-full transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-rose-600 text-white"
                      : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-rose-100 dark:hover:bg-rose-900/40 hover:text-rose-700 dark:hover:text-rose-300"
                  }`}
                >
                  {isSelected ? "Selected" : "Select me"}
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
