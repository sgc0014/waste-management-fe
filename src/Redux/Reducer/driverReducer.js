import {
  ADD_DRIVER,
  GET_ALL_DRIVER,
  UPDATE_DRIVER,
  GET_SINGLE_DRIVER,
  DELETE_DRIVER,
  DELETE_SELECTED_DRIVER,
} from "../Action/types.js";

const initialState = {
  AddedDriver: {},
  allDrivers: {},
  singleDriver: {},
  deletedDriver: {},
  updatedDriver: {},
  SuccessDeleteDriver: {},
};

const driverReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_DRIVER:
      return { ...state, AddedDriver: action.payload };
      break;

    case GET_ALL_DRIVER:
      return { ...state, allDrivers: action.payload };
      break;

    case GET_SINGLE_DRIVER:
      return { ...state, singleDriver: action.payload };
      break;

    case DELETE_DRIVER:
      return { ...state, deletedDriver: action.payload };
      break;

    case UPDATE_DRIVER:
      return { ...state, updatedDriver: action.payload };
      break;

    case DELETE_SELECTED_DRIVER:
      return { ...state, SuccessDeleteDriver: action.payload };
      break;
    default:
      return state;
  }
};
export default driverReducer;
