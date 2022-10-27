import { combineReducers } from "redux";
import locationReducer from "./locationReducer.js";
import zoneReducer from "./zoneReducer.js";
import fleetReducer from "./fleetReducer.js";
import userReducer from "./userReducer.js";
import cityReducer from "./cityReducer.js";
import objectReducer from "./objectReducer.js";
import driverReducer from "./driverReducer"
import contractReducer from "./contractReducer"

export default combineReducers({
  locationReducer,
  zoneReducer,
  fleetReducer,
  userReducer,
  cityReducer,
  objectReducer,
  driverReducer,
  contractReducer
});
