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

    case GET_ALL_DRIVER:
      return { ...state, allDrivers: action.payload };

    case GET_SINGLE_DRIVER:
      return { ...state, singleDriver: action.payload };

    case DELETE_DRIVER:
      return { ...state, deletedDriver: action.payload };

    case UPDATE_DRIVER:
      return { ...state, updatedDriver: action.payload };

    case DELETE_SELECTED_DRIVER:
      return { ...state, SuccessDeleteDriver: action.payload };
    default:
      return state;
  }
};
export default driverReducer;
