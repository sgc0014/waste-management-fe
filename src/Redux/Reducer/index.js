import { combineReducers } from "redux";
import locationReducer from "./locationReducer.js";
import zoneReducer from "./zoneReducer.js";
export default combineReducers({
  locationReducer,
  zoneReducer,
});
