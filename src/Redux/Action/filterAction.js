import { SET_FILTER } from "./types";

export const setFilter = (data) => ({
  type: SET_FILTER,
  payload: data,
});
