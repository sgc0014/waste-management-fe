import axios from '../../axiosConfig';

export const getAllContainerGroup = async (
  page,
  pageSize,
  customer,
  createdBy,
  container,
  search
) => {
  const pageNo = (page - 1) * pageSize;
  let url = `container/allContainersGroup/?page=${pageNo}&page_size=${pageSize}`;
  if (customer) url += `&customer=${customer}`;
  if (createdBy) url += `&created_by=${createdBy}`;
  if (container) url += `&container_id=${container}`;
  if (search) url += `&search=${search}`;
  const response = await axios.get(
    page && pageSize ? url : `container/allContainersGroup/`
  );
  return response;
};
export const getAllContainerGroupLimited = async (
  page,
  pageSize,
  customer,
  createdBy,
  container,
  search
) => {
  const pageNo = (page - 1) * pageSize;
  let url = `/container/allContainerGroupLimited/?page=${pageNo}&page_size=${pageSize}`;
  if (customer) url += `&customer=${customer}`;
  if (createdBy) url += `&created_by=${createdBy}`;
  if (container) url += `&container_id=${container}`;
  if (search) url += `&search=${search}`;
  const response = await axios.get(
    page && pageSize ? url : `container/allContainersGroup/`
  );
  return response;
};

export const addContainerGroup = async (data) => {
  const response = await axios.post(`container/addContainerGroup/`, data);
  return response;
};

export const DeleteSingleContainerGroup = async (id) => {
  const response = axios.delete(`container/deleteSingleContainerGroup/${id}/`);
  return response;
};

export const DeleteSelectedContainerGroup = async (ids) => {
  const response = await axios.delete(
    `container/deleteSelectedContainerGroup/${ids}/`
  );
  return response;
};

export const updateSingleContainerGroup = async (id, data) => {
  return await axios.patch(`container/updateSingleContainerGroup/${id}/`, data);
};
export const getSingleContainerGroupDetail = async (id) => {
  return await axios.get(`container/accessSingleContainerGroup/${id}/`);
};
export const getAllContainerGroupUser = async () => {
  return await axios.get(`container/allUserOfContainerGroup/`);
};

export const allContainersByCustomer = async (customerIds = []) => {
  return await axios.get(
    `container/allContainersByCustomer/${customerIds.join(',')}`
  );
};
