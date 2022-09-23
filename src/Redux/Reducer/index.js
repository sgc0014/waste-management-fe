import { combineReducers } from "redux";
import locationReducer from "./locationReducer.js";
import zoneReducer from "./zoneReducer.js";
import fleetReducer from "./fleetReducer.js";
import userReducer from "./userReducer.js";

export default combineReducers({
  locationReducer,
  zoneReducer,
  fleetReducer,
  userReducer,
});
