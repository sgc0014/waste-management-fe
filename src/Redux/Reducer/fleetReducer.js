import {
  GET_ALL_VEHICLES,
  GET_ALL_VEHICLE_TYPES,
  GET_SUCCESS_ADDED_VEHICLE,
  GET_ALL_VEHICLE_GROUPS,
  GET_SINGLE_VEHICLE,
  GET_SUCCESS_SINGLE_VEHICLE_UPDATE,
  DELETE_SINGLE_VEHICLES,
  DELETE_MULTIPLE_VEHICLES,
  GET_ADDED_VEHICLE_GROUP_SUCCESS,
  GET_SINGLE_VEHICLE_GROUP,
  GET_SUCCESS_SINGLE_VEHICLE_GROUP,
  DELETE_SINGLE_VEHICLE_GROUPS,
  DELETE_MULTIPLE_VEHICLE_GROUPS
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
  successAddedVehicleGroup: {},
  singleVehicleGroup: {},
  successUpdatedVehicleGroup: {},
  deletedSingleVehicleGroup: {},
  deletedSelectedVehicleGroup: {},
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

    case GET_ADDED_VEHICLE_GROUP_SUCCESS:
      return { ...state, successAddedVehicleGroup: action.payload };
    
    case GET_SINGLE_VEHICLE_GROUP:
      return { ...state, singleVehicleGroup: action.payload };
    
    case GET_SUCCESS_SINGLE_VEHICLE_GROUP:
      return { ...state, successUpdatedVehicleGroup: action.payload };  

    case DELETE_SINGLE_VEHICLE_GROUPS:
      return { ...state, deletedSingleVehicleGroup: action.payload };  

    case DELETE_MULTIPLE_VEHICLE_GROUPS:
      return { ...state, deletedSelectedVehicleGroup: action.payload };  

    default:
      return state;
  }
};
export default fleetReducer;
