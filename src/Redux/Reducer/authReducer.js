import {
  LOGIN,
  LOGOUT,
  LOGIN_FAIL,
  POST_UPDATE_PROFILE_DETAILS,
  GET_PROFILE_DETAILS,
  UPDATE_PROFILE_PICTURE,
  GET_USER_SESSION_DETAIL_SUCCESS,
  GET_USER_SESSION_DETAIL_FAILURE,
  GET_USER_SESSION_DETAIL_START,
} from "../Action/types.js";

const initialState = {
  isLoggedIn: false,
  loading: true,
  userFilterData: null,
  LoginError: {},
};

const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_USER_SESSION_DETAIL_START:
      return {
        ...state,
        loading: true
      }
    case GET_USER_SESSION_DETAIL_SUCCESS:
      return {
        ...state,
        userFilterData: action.payload,
        currentAction: action.type,
        loading: false
      };

    case GET_USER_SESSION_DETAIL_FAILURE:
      return {
        ...state,
        userFilterData: null,
        currentAction: action.type,
        loading: false

      };
    case LOGIN:
      return {
        ...state,
        userProfile: {},
        LoginError: null,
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
        LoginError: null,
        AuthData: {},
        userProfile: {},
        currentAction: action.type,
      };

    case GET_PROFILE_DETAILS:
      return {
        ...state,
        userProfile: action.payload,
        currentAction: action.type,
        successUpdateProfile: {},
      };

    case POST_UPDATE_PROFILE_DETAILS:
      return {
        ...state,
        userProfile: action.payload.profile,
        successUpdateProfile: action.payload.status,
        currentAction: action.type,
      };

    case UPDATE_PROFILE_PICTURE:
      return {
        ...state,
        profileImageUpdateStatus: action.payload?.status,
        userProfile: {
          ...state.userProfile,
          profile_image: action.payload?.data?.profile_image,
        },
        currentAction: action.type,
      };

    default:
      return state;
  }
};
export default authReducer;
