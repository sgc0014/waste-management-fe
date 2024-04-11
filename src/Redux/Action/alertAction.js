import { toast } from "react-toastify";
import * as alertAction from "./types";
import axios from "../../axiosConfig1";
import axios3 from "../../axiosConfig3";
import { translate } from "@/helpers/common";

export const saveAlertSave =
  ( data,cb) => async (dispatch, getState) => {
    try {
      toast.info("Saving Policy");

      dispatch(saveAlertStart());

      const { selectedAlert } = getState().alertReducer;
      const authState = getState().authReducer;
      let finalBody = {...data};

      if (selectedAlert) {
        const { data } = await axios3.patch(
          `/alert/updateSingleAlert/${selectedAlert?.id}`,

          {
            ...finalBody,
          }
        );
        dispatch(saveAlertSuccess(data));
        toast.success("Policy edited");

        if (cb) {
          cb();
        }
      } else {
        const { data } = await axios3.post(`/alert/addAlert/`, finalBody);

        dispatch(saveAlertSuccess(data));
        toast.success("Alert created");

        if (cb) {
          cb();
        }
      }
    } catch (error) {
      console.log("workplan save error", error);
      if (error && error?.response && error?.response?.status === 403) {
        toast.error("You do not have permission to perform this action.");
      }
      dispatch(saveAlertFail(error));
    }
  };

export const saveAlertStart = (value) => {
  return {
    type: alertAction?.SAVE_ALERT_START,
    payload: value,
  };
};

export const saveAlertSuccess = (value, edit = false) => {
  return {
    type: alertAction?.SAVE_ALERT_SUCCESS,
    payload: value,
  };
};
export const saveAlertFail = (value) => {
  return {
    type: alertAction?.SAVE_ALERT_FAIL,
    payload: value,
  };
};
export const setSelectedAlert = (value) => {
  return {
    type: alertAction?.SET_SELECTED_ALERT,
    payload: value,
  };
};

export const fetchAlertRuleSave = (cb) => async (dispatch, getState) => {
  try {
    dispatch(fetchAlertRuleStart());

    const { data } = await axios3.get(`/alert/allAlertRules/`);

    dispatch(fetchAlertRuleSuccess(data));

    if (cb) {
      cb();
    }
  } catch (error) {
    console.log("workplan save error", error);
    if (error && error?.response && error?.response?.status === 403) {
      toast.error("You do not have permission to perform this action.");
    }
    dispatch(fetchAlertRuleFail(error));
  }
};

export const toggleAlert = ({id,is_active}) => async (dispatch, getState) => {
  try {
   
    const { data } = await axios3.post(`/alert/setOnOffAlert/${id}`,{
      "is_active": is_active

    });

    dispatch(fetchAlertRuleSuccess(data));

  } catch (error) {
    console.log("workplan save error", error);
    if (error && error?.response && error?.response?.status === 403) {
      toast.error("You do not have permission to perform this action.");
    }
   
  }
};

export const fetchAlertRuleStart = (value) => {
  return {
    type: alertAction?.FETCH_ALERT_RULE_START,
  };
};

export const fetchAlertRuleSuccess = (value, edit = false) => {
  return {
    type: alertAction?.FETCH_ALERT_RULE_SUCCESS,
    payload: value,
  };
};
export const fetchAlertRuleFail = (value) => {
  return {
    type: alertAction?.FETCH_ALERT_RULE_FAIL,
    payload: value,
  };
};
export const fetchAlertSave = (cb) => async (dispatch, getState) => {
  try {
    dispatch(fetchAlertStart());

    const { data } = await axios3.get(`/alert/allAlerts/`);

    dispatch(fetchAlertSuccess(data));

    if (cb) {
      cb();
    }
  } catch (error) {
    console.log("workplan save error", error);
    if (error && error?.response && error?.response?.status === 403) {
      toast.error("You do not have permission to perform this action.");
    }
    dispatch(fetchAlertFail(error));
  }
};

export const fetchAlertStart = (value) => {
  return {
    type: alertAction?.FETCH_ALERT_START,
  };
};

export const fetchAlertSuccess = (value, edit = false) => {
  return {
    type: alertAction?.FETCH_ALERT_SUCCESS,
    payload: value,
  };
};
export const fetchAlertFail = (value) => {
  return {
    type: alertAction?.FETCH_ALERT_FAIL,
    payload: value,
  };
};
export const fetchSingleAlertSave =
  (selected, cb) => async (dispatch, getState) => {
    try {
      dispatch(fetchSingleAlertStart());

      const { data } = await axios3.get(
        `/alert/accessSingleAlert/${selected?.id}`
      );

      dispatch(fetchSingleAlertSuccess(data));

      if (cb) {
        cb();
      }
    } catch (error) {
      console.log("workplan save error", error);
      if (error && error?.response && error?.response?.status === 403) {
        toast.error("You do not have permission to perform this action.");
      }
      dispatch(fetchSingleAlertFail(error));
    }
  };

export const fetchSingleAlertStart = (value) => {
  return {
    type: alertAction?.FETCH_SINGLE_ALERT_START,
  };
};

export const fetchSingleAlertSuccess = (value, edit = false) => {
  return {
    type: alertAction?.FETCH_SINGLE_ALERT_SUCCESS,
    payload: value,
  };
};
export const fetchSingleAlertFail = (value) => {
  return {
    type: alertAction?.FETCH_SINGLE_ALERT_FAIL,
    payload: value,
  };
};
export const deleteAlertSave = (policy, cb) => async (dispatch, getState) => {
  try {
    dispatch(deleteAlertStart());
    const workplanState = getState().workplanReducer;

    const { data } = await axios3.delete(`/alert/deleteSingleAlert/${policy?.id}`);

    dispatch(deleteAlertSuccess(policy));
    toast.success("Alert Deleted");

    if (cb) {
      cb();
    }
  } catch (error) {
    console.log("workplan save error", error);
    if (error && error?.response && error?.response?.status === 403) {
      toast.error("You do not have permission to perform this action.");
    }
    toast.error(translate("Something went wrong"));

    dispatch(deleteAlertFail(error));
  }
};

export const deleteAlertStart = (value) => {
  return {
    type: alertAction?.DELETE_ALERT_START,
  };
};

export const deleteAlertSuccess = (value, edit = false) => {
  return {
    type: alertAction?.DELETE_ALERT_SUCCESS,
    payload: { ...value, edit },
  };
};
export const deleteAlertFail = (value) => {
  return {
    type: alertAction?.DELETE_ALERT_FAIL,
    payload: value,
  };
};
