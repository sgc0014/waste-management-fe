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
import containerReducer from "../../API/Container/Reducer.js";

import storage from "redux-persist/lib/storage";
import { persistReducer } from "redux-persist";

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
});

const persistedReducer = persistReducer(persistConfig, reducers);

export default persistedReducer;
