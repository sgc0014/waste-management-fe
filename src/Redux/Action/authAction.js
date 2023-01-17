import axios1 from "axios";
import axios from "../../axiosConfig.js";
import { GET_PROFILE_DETAILS, GET_USER_SESSION_DETAIL_FAILURE, GET_USER_SESSION_DETAIL_START, GET_USER_SESSION_DETAIL_SUCCESS, LOGIN, LOGIN_FAIL, LOGOUT, POST_UPDATE_PROFILE_DETAILS, UPDATE_PROFILE_PICTURE } from "./types";
import { Buffer } from "buffer";

export const fetchUserSession = () => (dispatch) => {
  dispatch(fetchUserSessionStart())
  axios
    .get(process.env.REACT_APP_BASE_API_URL + `user/user_live_data/`)
    .then((response) => {
      dispatch(fetchUserSessionSuccess(response.data))

    })
    .catch((e) => dispatch(fetchUserSessionFail(e.response)));

};
export const fetchUserSessionStart = () => {
  return { type: GET_USER_SESSION_DETAIL_START };
};
export const fetchUserSessionSuccess = (data) => {
  return { type: GET_USER_SESSION_DETAIL_SUCCESS, payload: data };
};
export const fetchUserSessionFail = (data) => {
  return { type: GET_USER_SESSION_DETAIL_FAILURE, payload: data };
};
// login action
export const login = (data) => (dispatch) => {
  axios1
    .post(process.env.REACT_APP_BASE_API_URL + `user/login/`, data)
    .then((response) => dispatch(getLoginResponse(response)))
    .catch((e) => dispatch(getLoginErrorResponse(e.response)));
};

const getLoginResponse = (res) => {
  if (res.status === 200) {
    localStorage.setItem("first_name", res.data.first_name);
    localStorage.setItem("last_name", res.data.last_name);
    localStorage.setItem("email", res.data.email);
    localStorage.setItem("token", res.data.token.access);
    localStorage.setItem("profileImage", res.data.profile_image);
    localStorage.setItem("licence_plate", JSON.stringify(res.data.liscense_plate));
    localStorage.setItem("city_output", JSON.stringify(res.data.city_output));
    localStorage.setItem("zone_output", JSON.stringify(res.data.zone_output));

    let base64Url = res.data.token.access.split(".")[1]; // token you get
    let base64 = base64Url.replace("-", "+").replace("_", "/");
    let decodedData = JSON.parse(
      Buffer.from(base64, "base64").toString("binary")
    );
    const user_id = decodedData?.user_id;
    var role = "customerUser";
    if (res.data.is_admin) {
      role = "admin";
    } else if (res.data.is_customer) {
      role = "customer";
    } else if (res.data.is_customer_admin) {
      role = "customerAdmin";
    } else if (res.data.is_service_provider) {
      role = "serviceProvider";
    } else if (res.data.is_service_provider_admin) {
      role = "serviceProviderAdmin";
    } else if (res.data.is_service_provider_administrator_user) {
      role = "serviceProviderAdminUser";
    }
    localStorage.setItem("showCustomer", res.data.is_city_customer);
    localStorage.setItem("role", role);
    localStorage.setItem("userrole", res.data.role);
    localStorage.setItem("permissions", JSON.stringify(res.data.permissions));
    return {
      type: LOGIN,
      payload: { ...res.data, user_id, role },
    };
  } else {
    return {
      type: LOGIN,
      payload: res.data,
    };
  }
};

const getLoginErrorResponse = (res) => {
  return {
    type: LOGIN_FAIL,
    payload: res?.data,
  };
};

export const logout = () => {
  localStorage.clear();
  return { type: LOGOUT, payload: 200 };
};

// Get profile detials
export const getProfileDetails = (id) => (dispatch) =>
  axios
    .get(`user/getProfile/${id}/`)
    .then((response) => dispatch(getProfileDetailsResponse(response.data)));

export const getProfileDetailsResponse = (profile) => {
  return { type: GET_PROFILE_DETAILS, payload: profile };
};

// Post update profile detials
export const postUpdateProfileDetails = (data) => (dispatch) =>
  axios
    .post(`user/updateProfile/`, data)
    .then((response) => dispatch(postUpdateProfileDetailsResponse(response)));

export const postUpdateProfileDetailsResponse = (profile) => {
  return { type: POST_UPDATE_PROFILE_DETAILS, payload: { profile: profile?.data, status: profile?.status } };
};


// Post update profile picture detials
export const postUpdateProfilePicture = (data) => (dispatch) =>
  axios
    .post(`user/updateProfileImage/`, data)
    .then((response) => dispatch(postUpdateProfilePictureResponse(response)))

export const postUpdateProfilePictureResponse = (response) => {
  return { type: UPDATE_PROFILE_PICTURE, payload: response };
};