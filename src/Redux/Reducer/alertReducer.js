import * as alertType from "../Action/types.js";

const initialState = {
  alertLoading: false,
  alertsList: [],
  ruleList: [],
  selectedAlert:null
};

const alertReducer = (state = initialState, action) => {
  switch (action.type) {
    case alertType?.SET_SELECTED_ALERT:
      return {
        ...state,
        ...action.payload
      };
    case alertType?.SAVE_ALERT_START:
      return {
        ...state,
        alertLoading: true,
      };

    case alertType?.SAVE_ALERT_SUCCESS:
      let policyIndex = state.alertsList?.findIndex(
        (d) => d?.id === action.payload?.id
      );
      let oldPolicy = state.alertsList;
      if (policyIndex !== -1) {
        oldPolicy[policyIndex] = action?.payload;
      }
      console.log("policyIndex", policyIndex, action.payload, oldPolicy);

      return {
        ...state,
        alertLoading: false,
        alertsList:
          policyIndex !== -1
            ? [...oldPolicy]
            : [action.payload, ...state.alertsList],
      };
    case alertType?.SAVE_ALERT_FAIL:
      return {
        ...state,
        alertLoading: false,
        error: action.payload,
      };

    case alertType?.FETCH_ALERT_RULE_START:
      return {
        ...state,
        // alertLoading: true,
      };

    case alertType?.FETCH_ALERT_RULE_SUCCESS:
      return {
        ...state,
        alertLoading: false,
        ruleList: action.payload?.results,
      };
    case alertType?.FETCH_ALERT_RULE_FAIL:
      return {
        ...state,
        alertLoading: false,
        error: action.payload,
      };
    case alertType?.FETCH_ALERT_START:
      return {
        ...state,
        alertLoading: true,
      };

    case alertType?.FETCH_ALERT_SUCCESS:
      return {
        ...state,
        alertLoading: false,
        alertsList: action.payload?.results,
      };
    case alertType?.FETCH_ALERT_FAIL:
      return {
        ...state,
        alertLoading: false,
        error: action.payload,
      };
    case alertType?.FETCH_SINGLE_ALERT_START:
      return {
        ...state,
        alertLoading: true,
      };

    case alertType?.FETCH_SINGLE_ALERT_SUCCESS:
      return {
        ...state,
        alertLoading: false,
        selectedAlert: action.payload,
      };
    case alertType?.FETCH_SINGLE_ALERT_FAIL:
      return {
        ...state,
        alertLoading: false,
        error: action.payload,
      };

    case alertType?.DELETE_ALERT_START:
      return {
        ...state,
        alertLoading: true,
      };

    case alertType?.DELETE_ALERT_SUCCESS:
      return {
        ...state,
        alertLoading: false,
        alertsList: state.alertsList.filter(
          (el) => el?.id !== action?.payload?.id
        ),
      };
    case alertType?.DELETE_ALERT_FAIL:
      return {
        ...state,
        alertLoading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};
export default alertReducer;
