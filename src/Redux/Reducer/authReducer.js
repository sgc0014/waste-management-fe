import { LOGIN, LOGOUT, LOGIN_FAIL } from "../Action/types.js";

const initialState = {
  isLoggedIn: false,
};

const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case LOGIN:
      return {
        ...state,
        AuthData: action.payload,
        isLoggedIn: true,
        currentAction: action.type,
      };

    case LOGIN_FAIL:
      return {
        ...state,
        LoginError: action.payload,
        isLoggedIn: false, //
        currentAction: action.type,
      };

    case LOGOUT:
      return {
        ...state,
        isLoggedIn: false,
        AuthData: {},
        currentAction: action.type,
      };

    default:
      return state;
  }
};
export default authReducer;
