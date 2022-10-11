import { GET_ALL_CITIES, GET_ADDED_CITIES_RESPONSE } from "../Action/types.js";

const initialState = {
  allCity: {},
  successAddedCities: {},
};

const cityReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_ALL_CITIES:
      return {
        ...state,
        allCity: action.payload,
      };
      break;
    case GET_ADDED_CITIES_RESPONSE:
      return {
        ...state,
        successAddedCities: action.payload,
      };
      break;
    default:
      return state;
  }
};
export default cityReducer;
