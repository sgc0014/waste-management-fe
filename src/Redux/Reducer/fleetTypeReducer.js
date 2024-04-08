import {
  GET_ALL_VEHICLES_TYPES,
  GET_ALL_VEHICLE_TYPES,
  GET_ALL_VEHICLE_GROUPS,
  GET_SINGLE_VEHICLE,
  GET_SINGLE_VEHICLE_TYPE,
  GET_SUCCESS_SINGLE_VEHICLE_UPDATE_TYPE,
  DELETE_SINGLE_VEHICLES_TYPE,
  DELETE_MULTIPLE_VEHICLES_TYPE,
  GET_ADDED_VEHICLE_GROUP_SUCCESS,
  GET_SINGLE_VEHICLE_GROUP,
  GET_SUCCESS_SINGLE_VEHICLE_GROUP,
  DELETE_SINGLE_VEHICLE_GROUPS,
  DELETE_MULTIPLE_VEHICLE_GROUPS,
  ADD_NEW_VEHICLE_REQUEST,
  ADD_NEW_VEHICLE_ERROR,
  ADD_NEW_VEHICLE_TYPE_SUCCESS,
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
  ADD_ALL_VEHICLE_TYPE,
  UPDATE_ALL_VEHICLE_TYPE,
  REMOVE_ALL_VEHICLE_TYPE,
  SET_DRIVER_PASSWORD,
  GET_ALL_VEHICLE_BY_CUSTOMER_SUCCESS,
  GET_ALL_VEHICLE_MANUFACTURER,
  ALL_DISPOSAL_TYPE
} from '../Action/types.js';

const initialState = {
  allVehicleType: {},
  Vehicles: [],
  allVehicleByCustomer: [],
  successAddedVehicle: {},
  addNewVehicleTypeSucess: {},
  allVehicleGroup: {},
  singleVehicle: {},
  singleVehicleType: {},
  successUpdatedVehicleType: {},
  deletedSingleVehicleType: {},
  deletedSelectedVehicles: {},
  successAddedVehicleGroup: {},
  singleVehicleGroup: {},
  successUpdatedVehicleGroup: {},
  deletedSingleVehicleGroup: {},
  deletedSelectedVehicleGroup: {},
  vehicleSchedule: [],
  getVehicleListRequestFail: false,
  DriverPassword: {},
  allVehicleManufacturer: [],
  allDisposalType: [],
};

const fleetReducer = (state = initialState, action) => {
  switch (action.type) {
    case ALL_DISPOSAL_TYPE:
      return {
        ...state,
        allDisposalType: action.payload,
      };
    case GET_ALL_VEHICLES_TYPES:
      return {
        ...state,
        allVehicleType: action.payload,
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

    case ADD_NEW_VEHICLE_TYPE_SUCCESS: {
      return {
        ...state,
        loading: false,
        addNewVehicleLoading: false,
        addNewVehicleError: null,
        addNewVehicleTypeSucess: action.addNewVehicleTypeSucess,
        currentAction: action.type
      };
    }

    case GET_ALL_VEHICLE_GROUPS:
      return {
        ...state,
        allVehicleGroup: action.payload,
        currentAction: action.type
      };

    case GET_SINGLE_VEHICLE_TYPE:
      return {
        ...state,
        singleVehicleType: action.payload,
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
    case GET_SUCCESS_SINGLE_VEHICLE_UPDATE_TYPE:
      return {
        ...state,
        updatingVehicle: false,
        updateVehicleError: null,
        successUpdatedVehicleType: action.payload,
        currentAction: action.type
      };

    case DELETE_SINGLE_VEHICLES_TYPE:
      return {
        ...state,
        deletedSingleVehicleType: action.payload,
        currentAction: action.type
      };

    case DELETE_MULTIPLE_VEHICLES_TYPE:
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

    case GET_ALL_VEHICLE_MANUFACTURER:
      return {
        ...state,
        allVehicleManufacturer: action.payload
      }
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
    case ADD_ALL_VEHICLE_TYPE:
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

    case REMOVE_ALL_VEHICLE_TYPE:
      let updatedVehicleData = [];
      updatedVehicleData = state.Vehicles?.filter((item) => {
        return item?.id !== action?.payload;
      });
      return {
        ...state,
        Vehicles: updatedVehicleData
      };

    case UPDATE_ALL_VEHICLE_TYPE:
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

    default:
      return state;
  }
};
export default fleetReducer;
