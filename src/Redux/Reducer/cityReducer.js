import {
  GET_ALL_CITIES,
  GET_ADDED_CITIES_RESPONSE,
  GET_DELETED_CITY_RESPONSE,
} from "../Action/types.js";

const initialState = {
  allCity: {},
  successAddedCities: {},
  successDeletedCity: {},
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
    case GET_DELETED_CITY_RESPONSE:
      return {
        ...state,
        successDeletedCity: action.payload,
      };
      break;
    default:
      return state;
  }
};
export default cityReducer;
