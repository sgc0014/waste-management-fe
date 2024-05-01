import {
  GET_ALL_DRIVER,
  UPDATE_DRIVER,
  GET_SINGLE_DRIVER,
  DELETE_DRIVER,
  DELETE_SELECTED_DRIVER,
  ADD_DRIVER_REQUEST,
  ADD_DRIVER_ERROR,
  ADD_DRIVER_SUCCESS,
  GET_ALL_CREATEDBY_OF_DRIVER_START,
  GET_ALL_CREATEDBY_OF_DRIVER_ERROR,
  GET_ALL_CREATEDBY_OF_DRIVER_SUCCESS,
  GET_ALL_DRIVER_REQUEST_FAIL,
  ALL_DRIVER,
  ADD_ALL_DRIVER,
  REMOVE_ALL_DRIVER,
  UPDATE_ALL_DRIVER,
  RESET_CURRUNT_ACTION_DRIVER,
  INVITE_DRIVER,
  GET_LINKED_DRIVER
} from "../Action/types.js";

const initialState = {
  AddedDriver: {},
  allDrivers: {},
  Drivers: [],
  singleDriver: {},
  deletedDriver: {},
  updatedDriver: {},
  SuccessDeleteDriver: {},
  getDriversListRequestFail: false,
  currentAction: "",
  InviteDriver: {},
  linkedDriver:[]
};

const driverReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_LINKED_DRIVER:
      return {
        ...state,
       linkedDriver: action.payload,
      };
    case ADD_DRIVER_REQUEST:
      return {
        ...state,
        loading: true,
        addDriverLoading: true,
        currentAction: action.type,
      };

    case ADD_DRIVER_ERROR:
      return {
        ...state,
        loading: false,
        addDriverLoading: false,
        addNewDriverError: action.addNewDriverError,
        currentAction: action.type,
      };

    case ADD_DRIVER_SUCCESS:
      return {
        ...state,
        loading: false,
        addDriverLoading: false,
        addNewDriverError: null,
        addNewVehicleSucess: action.addNewVehicleSucess,
        currentAction: action.type,
      };

    case GET_ALL_DRIVER:
      return {
        ...state,
        allDrivers: action.payload,
        currentAction: action.type,
      };

    case GET_ALL_DRIVER_REQUEST_FAIL:
      return {
        ...state,
        getDriversListRequestFail: action.payload,
        currentAction: action.type,
      };

    case GET_SINGLE_DRIVER:
      return {
        ...state,
        singleDriver: action.payload,
        currentAction: action.type,
      };

    case DELETE_DRIVER:
      return {
        ...state,
        deletedDriver: action.payload,
        currentAction: action.type,
      };

    case UPDATE_DRIVER:
      return {
        ...state,
        updatedDriver: action.payload,
        currentAction: action.type,
      };

    case DELETE_SELECTED_DRIVER:
      return {
        ...state,
        SuccessDeleteDriver: action.payload,
        currentAction: action.type,
      };

    case GET_ALL_CREATEDBY_OF_DRIVER_START:
      return {
        ...state,
        createdByDriverLoading: true,
      };

    case GET_ALL_CREATEDBY_OF_DRIVER_ERROR:
      return {
        ...state,
        createdByDriverLoading: false,
        allCreatedByOfDriverError: action.allCreatedByOfDriverError,
      };

    case GET_ALL_CREATEDBY_OF_DRIVER_SUCCESS:
      return {
        ...state,
        createdByDriverLoading: false,
        allCreatedByOfDriverError: null,
        createdByOfDriverList: action.createdByOfDriverList,
      };

    case ALL_DRIVER: {
      return {
        ...state,
        Drivers: action.payload?.results,
      };
    }

    case ADD_ALL_DRIVER:
      return {
        ...state,
        Drivers: [
          ...state.Drivers,
          ...[
            {
              id: action?.payload?.data?.id,
              first_name: action?.payload?.data?.first_name,
              last_name: action?.payload?.data?.last_name,
            },
          ],
        ],
      };

    case REMOVE_ALL_DRIVER:
      let updatedDriverData = [];
      updatedDriverData = state.Drivers?.filter((item) => {
        return item?.id !== action?.payload;
      });
      return {
        ...state,
        Drivers: updatedDriverData,
      };

    case UPDATE_ALL_DRIVER:
      const newDriverValue = action.payload;
      const newData = state.Drivers?.map((item) => {
        if (item.id === newDriverValue.id)
          return {
            id: newDriverValue?.id,
            first_name: newDriverValue?.first_name,
            last_name: newDriverValue?.last_name,
          };
        else {
          return item;
        }
      });
      return {
        ...state,
        Drivers: newData,
      };

    case RESET_CURRUNT_ACTION_DRIVER : 
      return {
        ...state,
        currentAction : ''
      } 
      
    case INVITE_DRIVER:
      return {
        ...state,
        InviteDriver: action.payload,
      };



    default:
      return state;
  }
};
export default driverReducer;
