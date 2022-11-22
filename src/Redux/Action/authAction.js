import axios1 from "axios";
import { LOGIN, LOGIN_FAIL, LOGOUT } from "./types";
import { Buffer } from "buffer";
// login action
export const login = (data) => (dispatch) => {
  axios1
    .post(`https://api.genio.co.il/api/user/login/`, data)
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
    let base64Url = res.data.token.access.split(".")[1]; // token you get
    let base64 = base64Url.replace("-", "+").replace("_", "/");
    let decodedData = JSON.parse(
      Buffer.from(base64, "base64").toString("binary")
    );
    const user_id = decodedData?.user_id;

    var role = "customer";
    if (res.data.is_admin) {
      role = "admin";
    } else if (res.data.is_customer_admin) {
      role = "customerAdmin";
    } else if (res.data.is_service_provider) {
      role = "serviceProvider";
    }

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
  console.log("getLoginErrorResponse res => ", res);
  return {
    type: LOGIN_FAIL,
    payload: res,
  };
};

export const logout = () => {
  localStorage.clear();
  return { type: LOGOUT, payload: 200 };
};
