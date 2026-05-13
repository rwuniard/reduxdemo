import { MovieDetail } from "../features/movies/MovieDetail";
import { MovieList } from "../features/movies/MovieList";

export function meta() {
  return [{ title: "Movies" }];
}

export default function MoviesPage() {
  return (
    <div className="flex h-screen bg-white dark:bg-gray-950">
      <aside className="w-80 shrink-0 border-r border-gray-200 dark:border-gray-700 flex flex-col overflow-hidden">
        <MovieList />
      </aside>
      <main className="flex-1 overflow-hidden">
        <MovieDetail />
      </main>
    </div>
  );
}
