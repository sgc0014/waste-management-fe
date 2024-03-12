import axios from "../../axiosConfig";
import dashboardAxios from "../../axiosConfig1";

export const getAllContainers = async (
  page,
  pageSize,
  customerIds,
  selectedContainerType,
  createdBy,
  search,
  locationIds,
  siteIds,
  region,
  city,
  zone,

) => {
  const pageNo = (page - 1) * pageSize;
  let url = `container/allContainers/?page=${pageNo}&page_size=${pageSize}`;
  if (customerIds) url += `&customer_id=${customerIds}`;
  if (locationIds) url += `&location=${locationIds}`;

  if (siteIds && siteIds?.length > 0) url += `&site_id=${siteIds}`;
  if (city && city?.length > 0) url += `&city_id=${city}`;
  if (zone && zone?.length > 0) url += `&zone_id=${zone}`;
  if (region && region?.length > 0) url += `&region_id=${region}`;

  if (selectedContainerType) url += `&container_type_id=${selectedContainerType}`;
  if (createdBy) url += `&created_by=${createdBy}`;
  if (search) url += `&search=${search}`;
  const response = await axios.get(
    page && pageSize ? url : `container/allContainers/`
  );
  return response;
};
export const getAllContainersLimited = async (
  page,
  pageSize,
  customerIds,
  selectedContainerType,
  createdBy,
  search,
  locationIds,
  siteIds,
  region,
  city,
  zone,

) => {
  const pageNo = (page - 1) * pageSize;
  let url = `container/allContainersLimited/?page=${pageNo}&page_size=${pageSize}`;
  if (customerIds) url += `&customer_id=${customerIds}`;
  if (locationIds) url += `&location=${locationIds}`;

  if (siteIds && siteIds?.length > 0) url += `&site_id=${siteIds}`;
  if (city && city?.length > 0) url += `&city_id=${city}`;
  if (zone && zone?.length > 0) url += `&zone_id=${zone}`;
  if (region && region?.length > 0) url += `&region_id=${region}`;

  if (selectedContainerType) url += `&container_type_id=${selectedContainerType}`;
  if (createdBy) url += `&created_by=${createdBy}`;
  if (search) url += `&name=${search}`;
  const response = await axios.get(
    page && pageSize ? url : `container/allContainersLimited/`
  );
  return response;
};
export const getAllContainersCount = async (
  { site, region, group, container }
) => {
  let url = `/container/total_container_count/?`;

  if (site && site?.length > 0) url += `&site=${site}`;
  if (region && region?.length > 0) url += `&region=${region}`;
  if (container && container?.length > 0) url += `&container=${container}`;
  if (group) url += `&container_group=${group}`;
  const response = await axios.get(
    url
  );
  return response;
};
export const getContainerDetails = async (containerList) => {
  const finalContainer =
    containerList.map(elem => elem?.container_id).reduce((f, s) => `${f}','${s}`)
  return dashboardAxios.post(`/api/container/latest_container_details`, {
    imei: finalContainer ? "'" + finalContainer + "'" : undefined
  })

}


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
  const response = await axios.post(`container/addContainer/`, data);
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
export const updateContainerLatLng = async (containerIds) => {
  return await axios.post(`container/updateAllContainerLatLon/`,{
    container_id:containerIds.length ? containerIds : []
  });
};

export const getCustomer = async () => {
  return await axios.get(`contract/getCustomersForFilter`);
};

export const getAllContainerUser = async () => {
  return await axios.get(`container/allUserOfContainer`);
};

export const getContainerLimited = async () => {
  return await axios.get(`container/allContainers/`);
};

export const getContainerSiteIds = async (id) => {
  return await axios.get(`site_area/allSitesByUser/${id}`);
}

export const getContainerLocations = async (page, pageSize) => {
  return await axios.get(`location/allLocationsLimited`);
}