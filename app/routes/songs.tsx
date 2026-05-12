import { SongDetail } from "../features/songs/SongDetail";
import { SongList } from "../features/songs/SongList";

export function meta() {
  return [{ title: "Songs" }];
}

export default function SongsPage() {
  return (
    <div className="flex h-screen bg-white dark:bg-gray-950">
      <aside className="w-80 shrink-0 border-r border-gray-200 dark:border-gray-700 flex flex-col overflow-hidden">
        <SongList />
      </aside>
      <main className="flex-1 overflow-hidden">
        <SongDetail />
      </main>
    </div>
  );
}
