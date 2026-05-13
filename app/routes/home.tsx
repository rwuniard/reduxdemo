import type { Route } from "./+types/home";
import { Link } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [{ title: "React Demo" }];
}

export default function Home() {
  return (
    <div className="flex items-center justify-center h-screen">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          React Router Demo
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          A demo app built with React Router v7 and Redux.
        </p>
        <Link
          to="/songs"
          className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-2.5 rounded-lg transition-colors"
        >
          Go to Songs
        </Link>
        <br />
        <br />
        <Link
          to="/movies"
          className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-2.5 rounded-lg transition-colors"
        >
          Go to Movies
        </Link>
      </div>
    </div>
  );
}
