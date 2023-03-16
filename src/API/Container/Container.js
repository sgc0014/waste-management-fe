import axios from "../../axiosConfig";

export const getAllContainers = async (page, pageSize) => {
  const pageNo = (page - 1) * pageSize;
  const response = await axios.get(
    page && pageSize
      ? `container/allContainers/?page=${pageNo}&page_size=${pageSize}`
      : `container/allContainers/`
  );
  return response;
};

export const getAllWasteFractions = async () => {
  const response = await axios.get(`container/getWasteFractions/`);
  return response;
};


export const getAllOerationalStatus = async () => {
  const response = await axios.get(`container/getOperationalStatus/`);
  return response;
};

export const getAllWorkPlan = async () => {
  const response = await axios.get(`container/getWorkPlans/`);
  return response;
};

export const addContainer = async (data) => {
  const response = await axios.post(`container/addContainer/`,data);
  return response;
};

export const DeleteSingleContainer = async (id) => {
  const response = axios.delete(`container/deleteSingleContainer/${id}/`);
  return response;
};

export const DeleteSelectedContainer = async (ids) => {
  const response = await axios.delete(
    `container/deleteSelectedContainer/${ids}/`
  );
  return response;
};


export const updateSingleContainer = async (id, data) => {
  return await axios.patch(`container/updateSingleContainer/${id}/`, data);
};