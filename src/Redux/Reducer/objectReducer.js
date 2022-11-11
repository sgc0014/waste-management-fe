import {
  GET_ALL_OBJECTS,
} from "../Action/types.js";

const initialState = {
  allObject: {},
  //   successAddedCities: {},
  //   successDeletedCity: {},
};

const objectReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_ALL_OBJECTS:
      return {
        ...state,
        allObject: action.payload,
      };
    // case GET_ADDED_CITIES_RESPONSE:
    //   return {
    //     ...state,
    //     successAddedCities: action.payload,
    //   };
    //   break;
    // case GET_DELETED_CITY_RESPONSE:
    //   return {
    //     ...state,
    //     successDeletedCity: action.payload,
    //   };
    //   break;
    default:
      return state;
  }
};
export default objectReducer;
