import axios1 from "axios";
import { Buffer } from "buffer";
import axios from "../../axiosConfig.js";
import {
  CHECK_TOKEN_VALIDITY,
  GET_PROFILE_DETAILS,
  LOGIN,
  LOGIN_FAIL,
  LOGOUT,
  POST_UPDATE_PROFILE_DETAILS,
  UPDATE_PROFILE_PICTURE,
} from "./types";
import { removeFilterData, reset } from "./filterAction.js";
import { resetWorkplanFilter, setWorkplanAllFilter } from "./workplanAction.js";
import axiosToken from "../../axiosConfig1";

// login action
export const login = (data) => (dispatch) => {
  axios1
    .post(process.env.REACT_APP_BASE_API_URL + `user/login/`, data)
    .then(async (response) => {
      let userDetails;
      try {
        const { data: resData } = await axios1.get(
          process.env.REACT_APP_BASE_API_URL + `user/user_details/`,

          {
            headers: {
              Authorization: "Bearer " + response.data.token.access,
            },
          }
        );
        userDetails = resData;
      } catch (error) {
        console.log("error", error);
      }
      dispatch(getLoginResponse(response, userDetails));
    })
    .catch((e) => {
      console.log("error==>", e);
      dispatch(getLoginErrorResponse(e.response));
    });
};

export const setAsMemberAsync =
  (id, role = "Administrator", navigate,cb) =>
  (dispatch, getState) => {
    const { AuthData } = getState().authReducer;

    axiosToken
      .post(process.env.REACT_APP_BASE_API_URL + `user/SetViewByCustomer/`, {
        customer_id: id,
        role: role,
      })
      .then(async (response) => {
        let userDetails;
        localStorage.setItem(
          "permissions",
          JSON.stringify(response.data.permissions)
        );

        dispatch({
          type: LOGIN,
          payload: { ...AuthData, permissions: response.data.permissions },
        });
        dispatch(
          getProfileDetails(AuthData.user_id, () => {
            navigate("/dashboard");
if(cb){cb()}
          })
        );
      })
      .catch((e) => {
        console.log("error==>", e);
      });
  };

const getLoginResponse = (res, userDetails) => {
  if (res.status === 200) {
    localStorage.setItem("first_name", res.data.first_name);
    localStorage.setItem("last_name", res.data.last_name);
    localStorage.setItem("email", res.data.email);
    localStorage.setItem("token", res.data.token.access);
    localStorage.setItem("profileImage", res.data.profile_image);
    localStorage.setItem(
      "licence_plate",
      JSON.stringify(res.data.liscense_plate)
    );
    localStorage.setItem("city_output", JSON.stringify(res.data.city_output));
    localStorage.setItem("zone_output", JSON.stringify(res.data.zone_output));
    localStorage.setItem("is_admin", res.data.is_admin);
    localStorage.setItem(
      "can_assgin_city_to_operator",
      Boolean(res.data.can_assgin_city_to_operator)
    );
    localStorage.setItem(
      "can_acces_config",
      Boolean(res.data.can_acces_config)
    );
    localStorage.setItem("is_expired", Boolean(res.data.is_expired));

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
    localStorage.setItem(
      "language",
      (userDetails?.default_language
        ? userDetails?.default_language === "Hebrew"
          ? "he"
          : "en"
        : "en") ?? "en"
    );
    window.location.reload();

    return {
      type: LOGIN,
      payload: { ...res.data, user_id, role, userDetails },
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

export const logout = () => (dispatch) => {
  localStorage.clear();
  dispatch(removeFilterData());
  dispatch(resetWorkplanFilter());
  dispatch(
    setWorkplanAllFilter({
      workplanList: [],
    })
  );
  dispatch(logoutAction());
};
export const logoutAction = () => {
  return { type: LOGOUT, payload: 200 };
};

// Get profile detials
export const getProfileDetails = (id, cb) => (dispatch) =>
  axios
    .get(`user/getProfile/${id}/`)
    .then((response) => {
      dispatch(getProfileDetailsResponse({ ...response.data }));
      if (cb) {
        cb();
      }
    })
    .catch((err) => {
      dispatch(logout());
    });
export const checkIfTokenExpired = (id) => (dispatch) => {
  dispatch(validityStart());
  axios
    .get("site_area/allSitesLimited/")
    .then((response) => {
      console.log("valid token");
      return {
        type: CHECK_TOKEN_VALIDITY,
      };
    })
    .catch((err) => {
      dispatch(logout());
    });
};

export const validityStart = () => {
  return {
    type: CHECK_TOKEN_VALIDITY,
  };
};
export const getProfileDetailsResponse = (profile) => {
  return { type: GET_PROFILE_DETAILS, payload: profile };
};

// Post update profile detials
export const postUpdateProfileDetails = (data) => (dispatch) =>
  axios
    .post(`user/updateProfile/`, data)
    .then((response) => dispatch(postUpdateProfileDetailsResponse(response)));
export const postLanguage = (data, cb) => (dispatch) =>
  axios.put(`user/set_default_language/`, data).then((response) => {
    if (cb) {
      cb();
    }
  });

export const postUpdateProfileDetailsResponse = (profile) => {
  return {
    type: POST_UPDATE_PROFILE_DETAILS,
    payload: { profile: profile?.data, status: profile?.status },
  };
};

// Post update profile picture detials
export const postUpdateProfilePicture = (data) => (dispatch) =>
  axios
    .post(`user/updateProfileImage/`, data)
    .then((response) => dispatch(postUpdateProfilePictureResponse(response)));

export const postUpdateProfilePictureResponse = (response) => {
  return { type: UPDATE_PROFILE_PICTURE, payload: response };
};
