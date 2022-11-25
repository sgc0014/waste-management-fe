import { HANDLE_SIDEBAR } from "../Action/types";

export const handleChangeSidebar = (payload) => ({
  type: HANDLE_SIDEBAR,
  payload: payload,
});
