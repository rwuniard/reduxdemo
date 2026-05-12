import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface Song {
  id: number;
  title: string;
  artist: string;
  album: string;
  year: number;
  duration: string;
  genre: string;
  description: string;
}

interface SongsState {
  list: Song[];
  selectedId: number | null;
}

const initialState: SongsState = {
  selectedId: null,
  list: [
    {
      id: 1,
      title: "Bohemian Rhapsody",
      artist: "Queen",
      album: "A Night at the Opera",
      year: 1975,
      duration: "5:55",
      genre: "Rock",
      description:
        "A six-minute suite, consisting of several sections without a repeating chorus: an intro, a ballad segment, an operatic passage, a hard rock part and a reflective coda.",
    },
    {
      id: 2,
      title: "Hotel California",
      artist: "Eagles",
      album: "Hotel California",
      year: 1977,
      duration: "6:30",
      genre: "Rock",
      description:
        "The lyrics describe the experience of a weary traveller who discovers a luxurious and mysterious hotel. The guitar solo is considered one of the greatest of all time.",
    },
    {
      id: 3,
      title: "Billie Jean",
      artist: "Michael Jackson",
      album: "Thriller",
      year: 1983,
      duration: "4:54",
      genre: "Pop",
      description:
        "A narrative about a woman who claims the narrator is the father of her child. It was the first video by a Black artist to air in heavy rotation on MTV.",
    },
    {
      id: 4,
      title: "Smells Like Teen Spirit",
      artist: "Nirvana",
      album: "Nevermind",
      year: 1991,
      duration: "5:01",
      genre: "Grunge",
      description:
        "Often considered the anthem of Generation X and one of the most influential songs in rock history. Kurt Cobain reportedly wrote the main riff in about thirty seconds.",
    },
    {
      id: 5,
      title: "Shape of You",
      artist: "Ed Sheeran",
      album: "÷ (Divide)",
      year: 2017,
      duration: "3:54",
      genre: "Pop",
      description:
        "One of the best-selling singles of all time. Sheeran originally wrote the song for Rihanna but decided to keep it himself. It topped charts in 34 countries.",
    },
    {
      id: 6,
      title: "Blinding Lights",
      artist: "The Weeknd",
      album: "After Hours",
      year: 2019,
      duration: "3:20",
      genre: "Synth-pop",
      description:
        "Inspired by 1980s synth-pop, the song became a global phenomenon and broke several Billboard Hot 100 records, spending more weeks on the chart than any other song in history.",
    },
  ],
};

const songsSlice = createSlice({
  name: "songs",
  initialState,
  reducers: {
    selectSong(state, action: PayloadAction<number>) {
      state.selectedId = action.payload;
    },
    clearSelection(state) {
      state.selectedId = null;
    },
  },
});

export const { selectSong, clearSelection } = songsSlice.actions;
export default songsSlice.reducer;
