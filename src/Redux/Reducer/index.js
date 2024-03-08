import { combineReducers } from "redux";
import locationReducer from "./locationReducer.js";
import uiReducer from "./uiReducer.js";
import zoneReducer from "./zoneReducer.js";
import fleetReducer from "./fleetReducer.js";
import userReducer from "./userReducer.js";
import authReducer from "./authReducer.js";
import cityReducer from "./cityReducer.js";
import objectReducer from "./objectReducer.js";
import driverReducer from "./driverReducer";
import contractReducer from "./contractReducer";
import filterReducer from "./filterReducer";
import mapReducer from "./mapReducer";
import siteReducer from "./siteReducer";
import regionReducer from "./regionReducer.js";
import workplanReducer from "./workplanReducer";
import workplanDriverReducer from "./workplanDriverReducer";
import containerReducer from "./ContainerReducer.js";
import interactiveMapReducer from "./interactiveMapReducer.js";
import newWorkplanReducer from "./newWorkplanReducer.js";
import fleetTypeReducer from "./fleetTypeReducer.js";
import storage from "redux-persist/lib/storage";
import { persistReducer } from "redux-persist";
import { LOGOUT } from "../Action/types.js";
import alertReducer from "./alertReducer.js";

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["authReducer", "uiReducer"],
};

const reducers = combineReducers({
  uiReducer,
  authReducer,
  locationReducer,
  zoneReducer,
  fleetReducer,
  userReducer,
  cityReducer,
  objectReducer,
  driverReducer,
  contractReducer,
  filterReducer,
  mapReducer,
  containerReducer,
  workplanReducer,
  workplanDriverReducer,
  interactiveMapReducer,
  newWorkplanReducer,
  siteReducer,
  regionReducer,
  fleetTypeReducer,
  alertReducer
});

const rootReducer = (state, action) => {
  if (action.type === LOGOUT) {
    return reducers(undefined, action);
  }
  return reducers(state, action);
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export default persistedReducer;
