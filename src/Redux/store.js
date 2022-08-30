import { applyMiddleware, compose, createStore } from "redux";
import thunk from "redux-thunk";
import rootReducer from "./Reducer/index.js";

const store = createStore(rootReducer, applyMiddleware(thunk));
export default store;    
