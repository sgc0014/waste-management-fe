import {
  GET_ALL_VEHICLES,
  GET_ALL_VEHICLE_TYPES,
  GET_SUCCESS_ADDED_VEHICLE,
  GET_ALL_VEHICLE_GROUPS,
  GET_SINGLE_VEHICLE,
  GET_SUCCESS_SINGLE_VEHICLE_UPDATE,
} from "../Action/types.js";

const initialState = {
  allVehicle: {},
  allVehicleType: {},
  successAddedVehicle: {},
  allVehicleGroup: {},
  singleVehicle: {},
  successUpdatedVehicle: {},
};

const fleetReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_ALL_VEHICLES:
      return {
        ...state,
        allVehicle: action.payload,
      };
      break;
    case GET_ALL_VEHICLE_TYPES:
      return {
        ...state,
        allVehicleType: action.payload,
      };
      break;
    case GET_SUCCESS_ADDED_VEHICLE:
      return {
        ...state,
        successAddedVehicle: action.payload,
      };
      break;
    case GET_ALL_VEHICLE_GROUPS:
      return {
        ...state,
        allVehicleGroup: action.payload,
      };
      break;
    case GET_SINGLE_VEHICLE:
      return {
        ...state,
        singleVehicle: action.payload,
      };
      break;
    case GET_SUCCESS_SINGLE_VEHICLE_UPDATE:
      return {
        ...state,
        successUpdatedVehicle: action.payload,
      };
      break;
    default:
      return state;
  }
};
export default fleetReducer;
