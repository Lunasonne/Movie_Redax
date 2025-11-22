
import { uid } from "uid";
import type Movie from "../types/Movie";
import type { Action } from "../types/Action";

const initialState: Movie[] = [
  {
    id: uid(),
    title: "Avatar",
    genre: "fantasy",
    country: "USA, Great Britain",
    releaseDate: "2009"
  }
];
export function moviesReducer(state: Movie[] = initialState, action: Action): Movie[] {
  switch (action.type) {
    case "movies/add":
      return [...state, { ...action.payload, id: uid() }];

    case "movies/delete":
      return state.filter((movie) => movie.id !== action.payload.id);

    case "movies/editTitle":
      const { id, newTitle } = action.payload;

      return state.map(movie => movie.id === id ? { ...movie, title: newTitle } : movie);
    default:
      return state;
  }
}
