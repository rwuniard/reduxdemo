# Redux Demo — React Router + Redux Toolkit

A demo project exploring how to integrate **Redux Toolkit** with **React Router v7** for scalable client-side state management.

## Tech Stack

- [React Router v7](https://reactrouter.com/) — file-based routing with SSR support
- [Redux Toolkit](https://redux-toolkit.js.org/) — modern Redux with `createSlice` and `configureStore`
- [React Redux](https://react-redux.js.org/) — `useSelector` / `useDispatch` hooks
- [TypeScript](https://www.typescriptlang.org/) — fully typed throughout
- [Tailwind CSS v4](https://tailwindcss.com/) — utility-first styling
- [Vite](https://vite.dev/) — fast dev server with HMR

---

## Project Structure

```
app/
├── root.tsx                        # App root — mounts Redux <Provider>
├── routes.ts                       # Main route config (framework entry point)
│
├── store/
│   ├── index.ts                    # configureStore — registers all reducers
│   └── hooks.ts                    # Typed useAppSelector / useAppDispatch
│
├── features/
│   ├── songs/
│   │   ├── songsSlice.ts           # Redux slice: state, actions, reducer
│   │   ├── SongList.tsx            # Sidebar — dispatches selectSong
│   │   └── SongDetail.tsx          # Detail panel — reads selected song
│   │
│   └── movies/
│       ├── moviesSlice.ts          # Redux slice: state, actions, reducer
│       ├── MovieList.tsx           # Sidebar — dispatches selectMovie
│       └── MovieDetail.tsx         # Detail panel — reads selected movie
│
└── routes/
    ├── home.tsx                    # / — home page
    ├── songs.tsx                   # /songs — composes SongList + SongDetail
    ├── movies.tsx                  # /movies — composes MovieList + MovieDetail
    └── movies.routes.ts            # Isolated route config for the movies feature
```

---

## How Redux Is Wired Up

### 1. Store (`app/store/index.ts`)

All feature reducers are registered here using `configureStore`. Adding a new feature means adding one line:

```ts
export const store = configureStore({
  reducer: {
    songs: songsReducer,
    movies: moviesReducer,
  },
});
```

### 2. Provider (`app/root.tsx`)

The Redux `<Provider>` wraps the entire app at the root level, making the store available to every route and component:

```tsx
export default function App() {
  return (
    <Provider store={store}>
      <Outlet />
    </Provider>
  );
}
```

### 3. Typed Hooks (`app/store/hooks.ts`)

Pre-typed wrappers around `useSelector` and `useDispatch` give full autocompletion and eliminate manual type annotations in components:

```ts
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
```

### 4. Feature Slices

Each feature owns its own slice — state shape, actions, and reducer logic all in one file:

```ts
const songsSlice = createSlice({
  name: "songs",
  initialState,
  reducers: {
    selectSong(state, action: PayloadAction<number>) {
      state.selectedId = action.payload;   // Immer handles immutability
    },
    clearSelection(state) {
      state.selectedId = null;
    },
  },
});
```

### 5. Route Config (`app/routes.ts`)

The main route file stays thin — it imports and spreads feature route arrays:

```ts
export default [
  index("routes/home.tsx"),
  route("songs", "routes/songs.tsx"),
  ...moviesRoutes,
] satisfies RouteConfig;
```

Each feature can define its own `*.routes.ts` file and export its route array to keep things isolated.

---

## Getting Started

### Installation

```bash
pnpm install
```

### Development

Start the development server with HMR:

```bash
pnpm dev
```

The app will be available at `http://localhost:5173`.

### Type Checking

```bash
pnpm typecheck
```

### Production Build

```bash
pnpm build
pnpm start
```

---

## Pages

| Route | Description |
|---|---|
| `/` | Home page |
| `/songs` | Browse songs, select one to see its details |
| `/movies` | Browse movies, select one to see its details |

---

## Adding a New Feature

Follow this pattern to add a new feature (e.g. `/books`):

1. **Create the slice** — `app/features/books/booksSlice.ts`
2. **Create the components** — `BookList.tsx`, `BookDetail.tsx`
3. **Create the page route** — `app/routes/books.tsx`
4. **Create the route config** — `app/routes/books.routes.ts`
5. **Register the reducer** — add `books: booksReducer` in `app/store/index.ts`
6. **Spread the routes** — add `...booksRoutes` in `app/routes.ts`
