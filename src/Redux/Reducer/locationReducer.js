
import { GET_ALL_LOCATION_DETAIL } from '../Action/types.js';

const initialState = {
  allLocation: {},
};

const locationReducer = (state = initialState, action) => {
  console.log('action', action);
  switch (action.type) {
    case GET_ALL_LOCATION_DETAIL:
      console.log('action.payload');
      return {
        ...state,
        allLocation: action.payload,
      };
      break;


    default:
      return state;
  }
};
export default locationReducer;
