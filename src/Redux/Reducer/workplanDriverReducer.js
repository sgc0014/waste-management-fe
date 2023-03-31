import {
  FETCH_DRIVER_CONTAINER,
  FETCH_DRIVER_CONTAINER_FAIL, FETCH_DRIVER_CONTAINER_SUCCESS,
  FETCH_DRIVER_LIST_SUCCESS,
  UPDATE_DRIVER_FILTER
} from '../Action/types.js';

const initialState = {
  navigate: false,
  containerList: [],
  plate_id: ['65963701'],
  loading: false,
  selectedContainer:null

};

const workplanDriverReducer = (state = initialState, action) => {
  switch (action.type) {
    case UPDATE_DRIVER_FILTER:
      return {
        ...state,
        ...action.payload
      };

    case FETCH_DRIVER_CONTAINER:
      return {
        ...state,
        loading: true,
      };
    case FETCH_DRIVER_CONTAINER_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload
      };


    case FETCH_DRIVER_LIST_SUCCESS:
      return {
        ...state,
        driverList:
          action.payload,

      }
    case FETCH_DRIVER_CONTAINER_SUCCESS:
      return {
        ...state,
        containerList:
          action.payload,

      }
    default:
      return state;
  }
};
export default workplanDriverReducer;
