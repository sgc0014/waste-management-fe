import {
  GET_ALL_VEHICLES,
  GET_ALL_VEHICLE_TYPES,
  GET_ALL_VEHICLE_GROUPS,
  GET_SINGLE_VEHICLE,
  GET_SUCCESS_SINGLE_VEHICLE_UPDATE,
  DELETE_SINGLE_VEHICLES,
  DELETE_MULTIPLE_VEHICLES,
  GET_ADDED_VEHICLE_GROUP_SUCCESS,
  GET_SINGLE_VEHICLE_GROUP,
  GET_SUCCESS_SINGLE_VEHICLE_GROUP,
  DELETE_SINGLE_VEHICLE_GROUPS,
  DELETE_MULTIPLE_VEHICLE_GROUPS,
  ADD_NEW_VEHICLE_REQUEST,
  ADD_NEW_VEHICLE_ERROR,
  ADD_NEW_VEHICLE_SUCCESS,
  UPDATE_VEHICLE_ERROR,
  UPDATE_VEHICLE_REQUEST,
  GET_ALL_CREATEDBY_OF_VEHICLE_START,
  GET_ALL_CREATEDBY_OF_VEHICLE_ERROR,
  GET_ALL_CREATEDBY_OF_VEHICLE_SUCCESS,
  GET_ALL_CREATEDBY_OF_VEHICLE_GROUP_START,
  GET_ALL_CREATEDBY_OF_VEHICLE_GROUP_ERROR,
  GET_ALL_CREATEDBY_OF_VEHICLE_GROUP_SUCCESS,
  GET_ALL_VEHICLE_REQUEST_FAIL,
  GET_VEHICLE_SCHEDULE,
  ALL_VEHICLE,
  ADD_ALL_VEHICLE,
  UPDATE_ALL_VEHICLE,
  REMOVE_ALL_VEHICLE,
  SET_DRIVER_PASSWORD,
  GET_ALL_VEHICLE_BY_CUSTOMER_SUCCESS,
  ALL_VEHICLE_GROUP_LIMITED,
  GET_LINKED_VEHICLE
} from '../Action/types.js';

const initialState = {
  allVehicle: {},
  Vehicles: [],
  allVehicleByCustomer: [],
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
  vehicleSchedule: [],
  getVehicleListRequestFail: false,
  DriverPassword: {},
  allVehicleGroupsLimited:[],
  linkedVehicle:null,
};

const fleetReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_ALL_VEHICLES:
      return {
        ...state,
        allVehicle: action.payload,
        currentAction: action.type
      };

    case GET_ALL_VEHICLE_BY_CUSTOMER_SUCCESS:
      return {
        ...state,
        allVehicleByCustomer: action.payload,
        loading: false
      };

    case GET_ALL_VEHICLE_REQUEST_FAIL:
      return {
        ...state,
        getVehicleListRequestFail: action.payload,
        currentAction: action.type
      };

    case GET_ALL_VEHICLE_TYPES:
      return {
        ...state,
        allVehicleType: action.payload,
        currentAction: action.type
      };

    case ADD_NEW_VEHICLE_REQUEST: {
      return {
        ...state,
        loading: true,
        addNewVehicleLoading: true,
        currentAction: action.type
      };
    }

    case ADD_NEW_VEHICLE_ERROR: {
      return {
        ...state,
        loading: false,
        addNewVehicleLoading: false,
        addNewVehicleError: action.addNewVehicleError,
        currentAction: action.type
      };
    }

    case ALL_VEHICLE_GROUP_LIMITED:{
      return {
        ...state,
        loading: false,
        allVehicleGroupsLimited:action.payload
      };
    }

    case ADD_NEW_VEHICLE_SUCCESS: {
      return {
        ...state,
        loading: false,
        addNewVehicleLoading: false,
        addNewVehicleError: null,
        addNewVehicleSucess: action.addNewVehicleSucess,
        currentAction: action.type
      };
    }

    case GET_ALL_VEHICLE_GROUPS:
      return {
        ...state,
        allVehicleGroup: action.payload,
        currentAction: action.type
      };

    case GET_SINGLE_VEHICLE:
      return {
        ...state,
        singleVehicle: action.payload,
        currentAction: action.type
      };

    case UPDATE_VEHICLE_REQUEST:
      return {
        ...state,
        updatingVehicle: true,
        currentAction: action.type
      };
    case UPDATE_VEHICLE_ERROR:
      return {
        ...state,
        updatingVehicle: false,
        updateVehicleError: action.updateVehicleError,
        currentAction: action.type
      };
    case GET_SUCCESS_SINGLE_VEHICLE_UPDATE:
      return {
        ...state,
        updatingVehicle: false,
        updateVehicleError: null,
        successUpdatedVehicle: action.payload,
        currentAction: action.type
      };

    case DELETE_SINGLE_VEHICLES:
      return {
        ...state,
        deletedSingleVehicle: action.payload,
        currentAction: action.type
      };

    case DELETE_MULTIPLE_VEHICLES:
      return {
        ...state,
        deletedSelectedVehicles: action.payload,
        currentAction: action.type
      };

    case GET_ADDED_VEHICLE_GROUP_SUCCESS:
      return {
        ...state,
        successAddedVehicleGroup: action.payload,
        currentAction: action.type
      };

    case GET_SINGLE_VEHICLE_GROUP:
      return {
        ...state,
        singleVehicleGroup: action.payload,
        currentAction: action.type
      };

    case GET_SUCCESS_SINGLE_VEHICLE_GROUP:
      return {
        ...state,
        successUpdatedVehicleGroup: action.payload,
        currentAction: action.type
      };

    case DELETE_SINGLE_VEHICLE_GROUPS:
      return {
        ...state,
        deletedSingleVehicleGroup: action.payload,
        currentAction: action.type
      };

    case DELETE_MULTIPLE_VEHICLE_GROUPS:
      return {
        ...state,
        deletedSelectedVehicleGroup: action.payload,
        currentAction: action.type
      };

    case GET_ALL_CREATEDBY_OF_VEHICLE_START:
      return {
        ...state,
        createdByVehicleLoading: true
      };

    case GET_ALL_CREATEDBY_OF_VEHICLE_ERROR:
      return {
        ...state,
        createdByVehicleLoading: false,
        allCreatedByOfVehiclesError: action.allCreatedByOfVehiclesError
      };

    case GET_ALL_CREATEDBY_OF_VEHICLE_SUCCESS:
      return {
        ...state,
        createdByVehicleLoading: false,
        allCreatedByOfVehiclesError: null,
        createdByOfVehiclesList: action.createdByOfVehiclesList
      };

    case GET_ALL_CREATEDBY_OF_VEHICLE_GROUP_START:
      return {
        ...state,
        createdByVehicleGroupLoading: true
      };

    case GET_ALL_CREATEDBY_OF_VEHICLE_GROUP_ERROR:
      return {
        ...state,
        createdByVehicleGroupLoading: false,
        allCreatedByOfVehiclesGroupsError:
          action.allCreatedByOfVehiclesGroupsError
      };

    case GET_ALL_CREATEDBY_OF_VEHICLE_GROUP_SUCCESS:
      return {
        ...state,
        createdByVehicleGroupLoading: false,
        allCreatedByOfVehiclesGroupsError: null,
        createdByOfVehiclesGroupsList: action.createdByOfVehiclesGroupsList
      };
    case GET_VEHICLE_SCHEDULE:
      return {
        ...state,
        vehicleSchedule: action.payload
      };
    case ALL_VEHICLE:
      return {
        ...state,
        Vehicles: action.payload.results
      };
    case ADD_ALL_VEHICLE:
      return {
        ...state,
        Vehicles: [
          ...state.Vehicles,
          ...[
            {
              id: action?.payload?.data?.id,
              vehicle_name: action?.payload?.data?.vehicle_name
            }
          ]
        ]
      };

    case REMOVE_ALL_VEHICLE:
      let updatedVehicleData = [];
      updatedVehicleData = state.Vehicles?.filter((item) => {
        return item?.id !== action?.payload;
      });
      return {
        ...state,
        Vehicles: updatedVehicleData
      };

    case UPDATE_ALL_VEHICLE:
      const newVehicleValue = action.payload;
      const newData = state.Vehicles?.map((item) => {
        if (item.id === newVehicleValue.id)
          return {
            id: newVehicleValue?.id,
            vehicle_name: newVehicleValue?.vehicle_name
          };
        else {
          return item;
        }
      });

      return {
        ...state,
        Vehicles: newData
      };
    case SET_DRIVER_PASSWORD:
      return {
        ...state,
        DriverPassword: action.payload
      };
    case GET_LINKED_VEHICLE:
    return {
      ...state,
      linkedVehicle:action.payload
    }
    default:
      return state;
  }
};
export default fleetReducer;
