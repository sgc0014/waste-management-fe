import {
  GET_ALL_CITIES,
  GET_ADDED_CITIES_RESPONSE,
  GET_DELETED_CITY_RESPONSE,
  GET_CITY_DETAILS,
  GET_CITY_CONTACTS,
  GET_CITY_VEHICLE,
  POST_ADD_CITY_CONTACT,
  PUT_UPDATE_CITY_CONTACT,
  DELETE_CITY_CONTACT,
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
        currentAction: action.type
      };

    case GET_ADDED_CITIES_RESPONSE:
      return {
        ...state,
        successAddedCities: action.payload,
        currentAction: action.type
      };

    case GET_DELETED_CITY_RESPONSE:
      return {
        ...state,
        successDeletedCity: action.payload,
        currentAction: action.type
      };

    case GET_CITY_DETAILS:
      return {
        ...state,
        selectedCityDetails: action.payload,
        currentAction: action.type
      }

    case GET_CITY_CONTACTS:
      return {
        ...state,
        selectedCityContacts: action.payload,
        currentAction: action.type
      }
    // case GET_CITY_CUSTOMERS:
    //   return {
    //     ...state,
    //     selectedCityCustomers: action.payload
    //   }
    case GET_CITY_VEHICLE:
      return {
        ...state,
        selectedCityVehicles: action.payload,
        currentAction: action.type
      }

    case POST_ADD_CITY_CONTACT:
      return {
        ...state,
        addedContactResponse: action.payload,
        currentAction: action.type
      }

    case PUT_UPDATE_CITY_CONTACT:
      return {
        ...state,
        updatedContactResponse: action.payload,
        currentAction: action.type
      }

    case DELETE_CITY_CONTACT:
      return {
        ...state,
        deletedContactResponse: action.payload,
        currentAction: action.type
      }
      
    default:
      return state;
  }
};
export default cityReducer;
