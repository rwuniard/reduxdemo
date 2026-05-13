import { useAppSelector } from "../../store/hooks";

export function MovieDetail() {
  const movies = useAppSelector((state) => state.movies.list);
  const selectedId = useAppSelector((state) => state.movies.selectedId);
  const movie = movies.find((m) => m.id === selectedId);

  if (!movie) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center px-8">
        <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center mb-4">
          <svg
            className="w-8 h-8 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z"
            />
          </svg>
        </div>
        <p className="text-gray-500 dark:text-gray-400 font-medium">
          No movie selected
        </p>
        <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
          Click "Select me" on any movie to see its details here
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="px-8 py-5 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Movie Detail
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto px-8 py-6">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-rose-500 to-orange-500 flex items-center justify-center shrink-0">
            <svg
              className="w-8 h-8 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              {movie.title}
            </h1>
            <p className="text-gray-500 dark:text-gray-400">{movie.director}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-8">
          {[
            { label: "Genre", value: movie.genre },
            { label: "Year", value: movie.year },
            { label: "Duration", value: movie.duration },
            { label: "IMDb Rating", value: `★ ${movie.rating}` },
          ].map(({ label, value }) => (
            <div
              key={label}
              className="bg-gray-50 dark:bg-gray-700/40 rounded-xl px-4 py-3"
            >
              <p className="text-xs font-medium text-gray-400 dark:text-gray-500 uppercase tracking-wide mb-1">
                {label}
              </p>
              <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                {value}
              </p>
            </div>
          ))}
        </div>

        <div>
          <p className="text-xs font-medium text-gray-400 dark:text-gray-500 uppercase tracking-wide mb-2">
            About
          </p>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-sm">
            {movie.description}
          </p>
        </div>
      </div>
    </div>
  );
}
