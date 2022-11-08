import {
  GET_ALL_CITIES,
  GET_ADDED_CITIES_RESPONSE,
  GET_DELETED_CITY_RESPONSE,
  GET_CITY_DETAILS,
  GET_CITY_CONTACTS,
  GET_CITY_CUSTOMERS,
  GET_CITY_VEHICLE,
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

    case GET_ADDED_CITIES_RESPONSE:
      return {
        ...state,
        successAddedCities: action.payload,
      };

    case GET_DELETED_CITY_RESPONSE:
      return {
        ...state,
        successDeletedCity: action.payload,
      };

    case GET_CITY_DETAILS:
      return {
        ...state,
        selectedCityDetails: action.payload
      }
    case GET_CITY_CONTACTS:
      return {
        ...state,
        selectedCityContacts: action.payload
      }
    // case GET_CITY_CUSTOMERS:
    //   return {
    //     ...state,
    //     selectedCityCustomers: action.payload
    //   }
    case GET_CITY_VEHICLE:
      return {
        ...state,
        selectedCityVehicles: action.payload
      }
    default:
      return state;
  }
};
export default cityReducer;
