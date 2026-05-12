import { useAppSelector } from "../../store/hooks";

export function SongDetail() {
  const songs = useAppSelector((state) => state.songs.list);
  const selectedId = useAppSelector((state) => state.songs.selectedId);
  const song = songs.find((s) => s.id === selectedId);

  if (!song) {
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
              d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"
            />
          </svg>
        </div>
        <p className="text-gray-500 dark:text-gray-400 font-medium">
          No song selected
        </p>
        <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
          Click "Select me" on any song to see its details here
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="px-8 py-5 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Song Detail
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto px-8 py-6">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shrink-0">
            <svg
              className="w-8 h-8 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              {song.title}
            </h1>
            <p className="text-gray-500 dark:text-gray-400">{song.artist}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-8">
          {[
            { label: "Album", value: song.album },
            { label: "Year", value: song.year },
            { label: "Genre", value: song.genre },
            { label: "Duration", value: song.duration },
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
            {song.description}
          </p>
        </div>
      </div>
    </div>
  );
}
