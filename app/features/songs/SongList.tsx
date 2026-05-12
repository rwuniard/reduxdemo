import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { selectSong } from "./songsSlice";

export function SongList() {
  const dispatch = useAppDispatch();
  const songs = useAppSelector((state) => state.songs.list);
  const selectedId = useAppSelector((state) => state.songs.selectedId);

  return (
    <div className="flex flex-col h-full">
      <div className="px-6 py-5 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Songs
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
          {songs.length} tracks
        </p>
      </div>

      <ul className="flex-1 overflow-y-auto divide-y divide-gray-100 dark:divide-gray-700/50">
        {songs.map((song) => {
          const isSelected = song.id === selectedId;
          return (
            <li
              key={song.id}
              className={`px-6 py-4 transition-colors ${
                isSelected
                  ? "bg-indigo-50 dark:bg-indigo-900/20"
                  : "hover:bg-gray-50 dark:hover:bg-gray-700/30"
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p
                    className={`font-medium truncate ${
                      isSelected
                        ? "text-indigo-700 dark:text-indigo-300"
                        : "text-gray-900 dark:text-white"
                    }`}
                  >
                    {song.title}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
                    {song.artist} · {song.album}
                  </p>
                </div>
                <button
                  onClick={() => dispatch(selectSong(song.id))}
                  className={`shrink-0 text-sm font-medium px-3 py-1.5 rounded-full transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-indigo-600 text-white"
                      : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/40 hover:text-indigo-700 dark:hover:text-indigo-300"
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
