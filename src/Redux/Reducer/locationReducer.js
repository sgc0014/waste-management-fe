import {
  GET_ALL_LOCATION_DETAIL,
  GET_ALL_LOCATION_GROUP_DETAIL,
  SUCCESS_ADD_LOCATION_GROUP,
  GET_ALL_LOCATION_TYPE_DETAIL,
  SUCCESS_ADD_LOCATION_TYPE,
  SUCCESS_ADD_LOCATION_TO_GROUP,
  DELETE_LOCATION_BY_ID,
  DELETE_LOCATION_TYPE,
  DELETE_LOCATION_GROUP,
  GET_SINGLE_LOCATION_GROUP_DETAIL,
  UPDATE_SINGLE_LOCATION_GROUP,
  DELETE_SELECTED_LOCATION,
  DELETE_SELECTED_LOCATION_TYPE,
  DELETE_SELECTED_LOCATION_GROUP,
  SUCCESS_ADD_LOCATION_DETAIL,
} from "../Action/types.js";

const initialState = {
  allLocation: {},
  allLocationGroup: {},
  allLocationType: {},
  successAddLocationGroup: {},
  successAddLocationType: {},
  successAddLocationToGroup: {},
  deleteLocationById: {},
  suceessDeleteLocationType: {},
  suceessDeleteLocationGroup: {},
  singleLocationGroup: {},
  successUpdatedSingleLocationGroup: {},
  successSelectedDeleteLocation: {},
  successSelectedDeleteLocationType: {},
  successSelectedDeleteLocationGroup: {},
  successAddLocation: {},
};

const locationReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_ALL_LOCATION_DETAIL:
      return {
        ...state,
        allLocation: action.payload,
      };
      
    case GET_ALL_LOCATION_GROUP_DETAIL:
      return {
        ...state,
        allLocationGroup: action.payload,
      };
      
    case GET_ALL_LOCATION_TYPE_DETAIL:
      return {
        ...state,
        allLocationType: action.payload,
      };
      
    case SUCCESS_ADD_LOCATION_GROUP:
      return {
        ...state,
        successAddLocationGroup: action.payload,
      };
      
    case SUCCESS_ADD_LOCATION_TYPE:
      return {
        ...state,
        successAddLocationType: action.payload,
      };
      
    case SUCCESS_ADD_LOCATION_TO_GROUP:
      return {
        ...state,
        successAddLocationToGroup: action.payload,
      };
      
    case DELETE_LOCATION_BY_ID:
      return {
        ...state,
        deleteLocationById: action.payload,
      };
      
    case DELETE_LOCATION_TYPE:
      return {
        ...state,
        suceessDeleteLocationType: action.payload,
      };
      
    case DELETE_LOCATION_GROUP:
      return {
        ...state,
        suceessDeleteLocationGroup: action.payload,
      };
      
    case GET_SINGLE_LOCATION_GROUP_DETAIL:
      return {
        ...state,
        singleLocationGroup: action.payload,
      };
      
    case UPDATE_SINGLE_LOCATION_GROUP:
      return {
        ...state,
        successUpdatedSingleLocationGroup: action.payload,
      };
      
    case DELETE_SELECTED_LOCATION:
      return {
        ...state,
        successSelectedDeleteLocation: action.payload,
      };
      
    case DELETE_SELECTED_LOCATION_TYPE:
      return {
        ...state,
        successSelectedDeleteLocationType: action.payload,
      };
      
    case DELETE_SELECTED_LOCATION_GROUP:
      return {
        ...state,
        successSelectedDeleteLocationGroup: action.payload,
      };
      
    case SUCCESS_ADD_LOCATION_DETAIL:
      return {
        ...state,
        successAddLocation: action.payload,
      };
      
    default:
      return state;
  }
};
export default locationReducer;
