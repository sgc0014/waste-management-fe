import { toast } from 'react-toastify';
import { CheckIsItAccessible } from '../Helper';
export const accountInfoValidation = (accountInfoProps) => {
  const {
    ContractName,
    ContractType,
    ContractStartDate,
    ContractEndDate,
    NumberOfCities,
    NumberOfZones,
    NumberOfVehicles,
    Services
  } = accountInfoProps;

  if (ContractName === '') {
    toast.error('Please enter contract name');
    return false;
  }
  if (ContractType === '') {
    toast.error('Please select contract type');
    return false;
  }
  if (ContractStartDate === '') {
    toast.error('Please enter contract start date');
    return false;
  }
  if (ContractEndDate === '') {
    toast.error('Please enter contract end date');
    return false;
  }
  if (NumberOfCities === '') {
    toast.error('Please enter number of cities');
    return false;
  }
  if (NumberOfZones === '') {
    toast.error('Please enter number of zones');
    return false;
  }
  if (NumberOfVehicles === '') {
    toast.error('Please enter number of vehicles');
    return false;
  }
  if (Services.length === 0) {
    toast.error('Please select any services');
    return false;
  }
  return true;
};

export const contactMemberValidation = (contactMemberProps) => {
  const { ContractCustomerInvitation, contractActionType } = contactMemberProps;
  if (!ContractCustomerInvitation?.email && contractActionType === 'add') {
    toast.error('Please invite contract owner');
    return false;
  }
  return true;
};

export const generalSettingValidation = (generalSettingProps) => {
  const { Currency, Volume, Weight, Distance, HourFormat, TimeZone } =
    generalSettingProps;
  if (Currency === '') {
    toast.error('Please select currency');
    return false;
  }
  if (Volume === '') {
    toast.error('Please select volume');
    return false;
  }
  if (Weight === '') {
    toast.error('Please select weight');
    return false;
  }
  if (Distance === '') {
    toast.error('Please select distance');
    return false;
  }
  if (HourFormat === '') {
    toast.error('Please select hour format');
    return false;
  }
  if (TimeZone === '') {
    toast.error('Please select time zone');
    return false;
  }
  return true;
};

export const contractMapCoverageValidation = (contractMapCoverageProps) => {
  const { Address, CityRegion, geofenceRadius } = contractMapCoverageProps;
  if (Address === '') {
    toast.error('Please enter address');
    return false;
  }
  if (CityRegion === '') {
    toast.error('Please enter cities and zone coverage');
    return false;
  }
  if (geofenceRadius === '') {
    toast.error('Please select radius');
    return false;
  }
  return true;
};

export const validateLocationDetails = (locationDetailsProps = {}) => {
  const { locationName, address, locationType, cities, customerIds } =
    locationDetailsProps;

  if (locationName === '') {
    toast.error('Please enter name');
    return false;
  }
  if (locationType === '') {
    toast.error('Please select location type');
    return false;
  }
  if (address === '') {
    toast.error('Please enter address');
    return false;
  }
  if (cities && cities.length === 0) {
    toast.error('Please select atleast one city');
    return false;
  }
  if (
    CheckIsItAccessible('assignCustomer', 'customer') &&
    customerIds.length === 0
  ) {
    toast.error('Please select customer');
    return false;
  }

  return true;
};
export const validateAlertDetails = (locationDetailsProps = {}) => {
  const {
    name,
    cities,
    zones,
    region,
    customerGroups,
    status,
    site,
    locations,
    Rule
  } = locationDetailsProps;

 

  if (name === '') {
    toast.error('Please enter name');
    return false;
  }
  if (status === '') {
    toast.error('Please select alert status');
    return false;
  }

  if (Rule.length === 0) {
    toast.error('Please select atleast one rule');
    return false;
  }
  if (cities.length === 0 && zones.length === 0 && region.length === 0 && site.length === 0 && locations.length) {
    toast.error('Please select atleast one city or zone or region or site');
    return false;
  }

 
  if (
    CheckIsItAccessible('assignCustomer', 'customer') &&
    customerGroups.length === 0
  ) {
    toast.error('Please select customer');
    return false;
  }

  return true;
};
export const validateSiteDetails = (locationDetailsProps = {}) => {
  const {
    name,
    locationType,
    cities,
    zones,
    region,
    entrance_point,
    exit_point,
    customerGroups
  } = locationDetailsProps;

  if (name === '') {
    toast.error('Please enter name');
    return false;
  }
  if (locationType === '') {
    toast.error('Please select site type');
    return false;
  }

  if (cities.length === 0 && zones.length === 0 && region.length === 0) {
    toast.error('Please select atleast one city or zone or region');
    return false;
  }

 
  if (
    CheckIsItAccessible('assignCustomer', 'customer') &&
    customerGroups.length === 0
  ) {
    toast.error('Please select customer');
    return false;
  }

  return true;
};

export const validateLocationTypeDetails = (locationTypeDetailsProps = {}) => {
  const { locationTypeName, locationTypeAttribute, customerGroups } =
    locationTypeDetailsProps;

  if (locationTypeName === '') {
    toast.error('Please Enter Name.');
    return false;
  }

  if (
    CheckIsItAccessible('assignCustomer', 'customer') &&
    customerGroups.length === 0
  ) {
    toast.error('Please select customer');
    return false;
  }
  return true;
};

export const validateCityDetails = (cityProps) => {
  const { CityName, PolygonCoordinates, tempCustomers } = cityProps;
  if (CityName === '') {
    toast.error('Please enter city name');
    return false;
  }
  if (PolygonCoordinates.length === 0) {
    toast.error('Please enter valid city name');
    return false;
  }
  if (
    CheckIsItAccessible('assignCustomer', 'customer') &&
    tempCustomers.length === 0
  ) {
    toast.error('Please select customer');
    return false;
  }
  return true;
};

export const validateContainerTypeDetails = (containerTypeProps) => {
  const {
    name,
    // position,
    // capacity,
    // container_manufacturer,
    container_height,
    collection_cost,
    currency
    // container_volume,
    // container_weight,
  } = containerTypeProps;
  if (name === '') {
    toast.error('Please enter container type name');
    return false;
  }
  if (collection_cost && !currency) {
    toast.error('Please select currency');
    return false;
  }
  // if (!position || position.length === 0) {
  //   toast.error("Please enter container position");
  //   return false;
  // }

  // if (!container_manufacturer || container_manufacturer.length === 0) {
  //   toast.error("Please enter container manufactuter");
  //   return false;
  // }

  // if (capacity === "") {
  //   toast.error("Please enter container capacity");
  //   return false;
  // }
  if (container_height === '') {
    toast.error('Please enter container height');
    return false;
  }
  // if (container_volume === "") {
  //   toast.error("Please enter container volumn");
  //   return false;
  // }
  // if (container_weight === "") {
  //   toast.error("Please enter container weight");
  //   return false;
  // }

  return true;
};

export const validateContainerDetails = (containerProps) => {
  const {
    container_name,
    container_id,
    sensor_id,
    container_type,
    collection_cost,
    currency,
    full_alarm,
    empty_alarm,
    latitude,
    longitude,
    description,
    // city,
    // zone,
    // location,
    // waste_fraction,
    address,
    cities,
    zones,
    region,
    site,
    locations,
    sensor_gps,
    customer,
    // collection_day,
  } = containerProps;

  if (!container_name) {
    toast.error('Please enter container name');
    return false;
  }
  if (!container_id) {
    toast.error('Please enter container ID');
    return false;
  }
  if (!container_type) {
    toast.error('Please select container type');
    return false;
  }
  if (!sensor_id) {
    toast.error('Please enter container sensor ID');
    return false;
  }

  if (collection_cost && !currency) {
    toast.error('Please select currency');
    return false;
  }
  if (!full_alarm) {
    toast.error('Please enter full alarm');
    return false;
  }
  if (!empty_alarm) {
    toast.error('Please enter empty alarm');
    return false;
  }
  if (  CheckIsItAccessible('assignCustomer', 'customer') && !customer) {
    toast.error('Please select customer');
    return false;
  }

  if (parseInt(full_alarm) < 20 || parseInt(full_alarm) > 100) {
    toast.error('Please enter valid value from (20-100) for full alarm');
    return false;
  }
  if (parseInt(empty_alarm) < 0 || parseInt(empty_alarm) > 50) {
    toast.error('Please enter valid value from (0-50) for empty alarm');
    return false;
  }

  if (parseInt(empty_alarm) > parseInt(full_alarm)) {
    toast.error('Empty alarm cannot be greater than full alarm.');
    return false;
  }

  // if (!waste_fraction) {
  //   toast.error("Please select waste fraction");
  //   return false;
  // }
  // if (!city && !zone) {
  //   toast.error("Please select any one from city or zone");
  //   return false;
  // }
  if (!sensor_gps) {
    if (!latitude) {
      toast.error('Please enter Latitude');
      return false;
    }
    if (!longitude) {
      toast.error('Please enter Longitude');
      return false;
    }
    if (!address) {
      toast.error('Please select Address location');
      return false;
    }
  }

  if (
    cities.length === 0 &&
    zones.length === 0 &&
    region.length === 0 &&
    site.length === 0 &&
    locations.length === 0
  ) {
    toast.error('Please select atleast one city or zone or region or site');
    return false;
  }

  // if (!description) {
  //   toast.error("Please enter container description.");
  //   return false;
  // }

  // if (collection_day.length === 0) {
  //   toast.error("Please select container collection day");
  //   return false;
  // }

  // if(!location){
  //   toast.error("Please select container location");
  //   return false;
  // }

  return true;
};

export const validateContainerGroupDetails = (containerGroupProps) => {
  const {
    name,
    work_plan,
    collection_cost,
    currency,
    full_alarm,
    empty_alarm,
    customer,
    containers
  } = containerGroupProps;

  if (name === '') {
    toast.error('Please enter container group name');
    return false;
  }

  if (collection_cost && !currency) {
    toast.error('Please select currency');
    return false;
  }

  if (!full_alarm) {
    toast.error('Please enter full alarm');
    return false;
  }

  if (!empty_alarm) {
    toast.error('Please enter empty alarm');
    return false;
  }
  if (  CheckIsItAccessible('assignCustomer', 'customer') && !customer) {
    toast.error('Please select customer');
    return false;
  }

  if (parseInt(full_alarm) < 0 || parseInt(full_alarm) > 100) {
    toast.error('Please enter valid value from (0-100)');
    return false;
  }
  if (containers.length === 0) {
    toast.error('Please select atleast one containers.');
    return false;
  }

  // if (work_plan.length === 0) {
  //   toast.error("Please select work plan");
  //   return false;
  // }

  return true;
};
