import axios from '../../axiosConfig';

export const getLinkedContainersGroups = async (
  customerIds,
  city,
  zone,
  region,
  siteIds,
  AuthData
) => {
 
  const response = await axios.get(
    `container/allContainerGroupByPlaces/`,{
      params:{
        city_id: city && !!city.length ? city.join(","):null,
        zone_id: zone && !!zone.length ? zone.join(","):null,
        site_id: siteIds ? siteIds.join(","):null,
        region_id: region ? region.join(","):null,
        customer_id: customerIds && !!customerIds.length ? customerIds.join(",") :
         AuthData?.userDetails?.customer_id? AuthData?.userDetails?.customer_id: undefined,

      }
    }
  );
  return response;
};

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
  queryString = "", searchString = "",
  filterData
) => {
 
  const pageNo = (page - 1) * pageSize;
  let baseurl =
    `/container/allContainerGroupLimited/?` +
    (searchString ? `&search=${searchString}` : ``) +
    (filterData?.container ? `&container_id=${filterData?.container}` : ``) +
    (filterData?.createdBy ? `&created_by=${filterData?.createdBy}` : ``) +
    (filterData?.customer_id ? `&customer=${filterData?.customer_id}` : ``) +
    (filterData?.siteIds && filterData?.siteIds?.length > 0 ? `site_id=${filterData?.siteIds}&` : ``) +
    (filterData?.city && filterData?.city?.length > 0 ? `&city_id=${filterData?.city}` : ``) +
    (filterData?.zone && filterData?.zone?.length > 0 ? `&zone_id=${filterData?.zone}` : ``) +
    (filterData?.region && filterData?.region?.length > 0 ? `&region_id=${filterData?.region}` : ``) +
    (filterData?.site_type && filterData?.site_type?.length > 0 ? `&type=${filterData?.site_type}` : ``)+
    (page || pageSize ? `&page=${pageNo}&page_size=${pageSize}` : ``);

  const response = await axios.get(
    page && pageSize ? baseurl : `container/allContainersGroup/`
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
  return await axios.put(`container/updateSingleContainerGroup/${id}/`, data);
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
