import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface Movie {
  id: number;
  title: string;
  director: string;
  genre: string;
  year: number;
  duration: string;
  rating: string;
  description: string;
}

interface MoviesState {
  list: Movie[];
  selectedId: number | null;
}

const initialState: MoviesState = {
  selectedId: null,
  list: [
    {
      id: 1,
      title: "The Shawshank Redemption",
      director: "Frank Darabont",
      genre: "Drama",
      year: 1994,
      duration: "2h 22m",
      rating: "9.3",
      description:
        "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
    },
    {
      id: 2,
      title: "The Godfather",
      director: "Francis Ford Coppola",
      genre: "Crime",
      year: 1972,
      duration: "2h 55m",
      rating: "9.2",
      description:
        "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
    },
    {
      id: 3,
      title: "The Dark Knight",
      director: "Christopher Nolan",
      genre: "Action",
      year: 2008,
      duration: "2h 32m",
      rating: "9.0",
      description:
        "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    },
    {
      id: 4,
      title: "Pulp Fiction",
      director: "Quentin Tarantino",
      genre: "Crime",
      year: 1994,
      duration: "2h 34m",
      rating: "8.9",
      description:
        "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.",
    },
    {
      id: 5,
      title: "Inception",
      director: "Christopher Nolan",
      genre: "Sci-Fi",
      year: 2010,
      duration: "2h 28m",
      rating: "8.8",
      description:
        "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    },
    {
      id: 6,
      title: "Interstellar",
      director: "Christopher Nolan",
      genre: "Sci-Fi",
      year: 2014,
      duration: "2h 49m",
      rating: "8.7",
      description:
        "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    },
  ],
};

const moviesSlice = createSlice({
  name: "movies",
  initialState,
  reducers: {
    selectMovie(state, action: PayloadAction<number>) {
      state.selectedId = action.payload;
    },
    clearSelection(state) {
      state.selectedId = null;
    },
  },
});

export const { selectMovie, clearSelection } = moviesSlice.actions;
export default moviesSlice.reducer;
