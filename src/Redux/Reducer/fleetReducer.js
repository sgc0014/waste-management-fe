import {
  GET_ALL_VEHICLES,
  GET_ALL_VEHICLE_TYPES,
  GET_SUCCESS_ADDED_VEHICLE,
  GET_ALL_VEHICLE_GROUPS,
  GET_SINGLE_VEHICLE,
  GET_SUCCESS_SINGLE_VEHICLE_UPDATE,
  DELETE_SINGLE_VEHICLES,
  DELETE_MULTIPLE_VEHICLES,
} from "../Action/types.js";

const initialState = {
  allVehicle: {},
  allVehicleType: {},
  successAddedVehicle: {},
  allVehicleGroup: {},
  singleVehicle: {},
  successUpdatedVehicle: {},
  deletedSingleVehicle: {},
  deletedSelectedVehicles: {},
};

const fleetReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_ALL_VEHICLES:
      return { ...state, allVehicle: action.payload };

    case GET_ALL_VEHICLE_TYPES:
      return { ...state, allVehicleType: action.payload };

    case GET_SUCCESS_ADDED_VEHICLE:
      return { ...state, successAddedVehicle: action.payload };

    case GET_ALL_VEHICLE_GROUPS:
      return { ...state, allVehicleGroup: action.payload };

    case GET_SINGLE_VEHICLE:
      return { ...state, singleVehicle: action.payload };

    case GET_SUCCESS_SINGLE_VEHICLE_UPDATE:
      return { ...state, successUpdatedVehicle: action.payload };

    case DELETE_SINGLE_VEHICLES:
      return { ...state, deletedSingleVehicle: action.payload };

    case DELETE_MULTIPLE_VEHICLES:
      return { ...state, deletedSelectedVehicles: action.payload };

    default:
      return state;
  }
};
export default fleetReducer;
