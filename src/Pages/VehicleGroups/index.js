import React, { useEffect, useMemo, useState } from "react";
import {
  Col,
  Row,
  Form,
  Container,
  Button,
  Nav,
  Modal,
  Table,
  Badge,
  Dropdown,
} from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import Header from "../../Components/Header";
import { CheckIsItAccessible, containsForbiddenSymbols } from "../../Helper.js";
import { MdOutlineAdd } from "react-icons/md";
import { BiSearch } from "react-icons/bi";
import { HiFilter } from "react-icons/hi";
import { FiChevronRight } from "react-icons/fi";
import { MdChevronLeft } from "react-icons/md";
import styles from "../../Components/CustomMultiSelect/CustomMultiSelect.module.css";
import closeIcon from "../../assets/images/close.svg";

import {
  getAllVehicleGroups,
  getAllVehicles,
  AddVehicleGroup,
  updateSingleVehicleGroup,
  deleteSingleVehicleGroup,
  deleteSelectedVehicleGroups,
  getAllCreatedByVehiclesGroups,
  getVehicalSchedules,
  getAllVehicleLimited,
  allVehicleByCustomer,
  getSingleVehicleGroup,
} from "../../Redux/Action/fleetAction.js";
import {
  getAllCitiesWithLimitedData,
  getCityLinked,
} from "../../Redux/Action/cityAction.js";
import { ToastContainer, toast } from "react-toastify";
import "../../Css/VehicleGroups.css";
import {
  getAllCustomers,
  // getAllCustomerTypes,
} from "../../Redux/Action/userAction.js";
import { getAllObjects } from "../../Redux/Action/objectAction.js";
import {
  getLocationTypesList,
  getAllLocationWithLimitedData,
} from "../../Redux/Action/locationAction.js";
import {
  getAllZonesWithLimitedData,
  getLinkedZone,
} from "../../Redux/Action/zoneAction.js";
import { useLocation } from "react-router-dom";
import LayoutContainer from "../../Containers/LayoutContainer";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect";
import useDebounce from "../../Components/useDebounce/useDebounce";
import CustomPagination from "../../CustomPagination";
import { allZoneByCustomer } from "./../../Redux/Action/zoneAction";
import {
  getLocationByCustomer,
  getLocationTypesListByCustomer,
} from "./../../Redux/Action/locationAction";
import { setInitialVal } from "./../../Redux/Action/userAction";
import { GET_SUCCESS_SINGLE_VEHICLE_GROUP } from "../../Redux/Action/types";
import {
  getLanguageBasedAlignmentTable,
  translate,
} from "./../../helpers/common";
import { getLimitedDriver } from "../../Redux/Action/driverAction";
import { AddDriver } from "../Drivers/AddDriver";
import { CurrencyInput } from "../../Components/Currency";
import { Divider } from "@mui/material";
import {
  allRegionByCustomer,
  getAllRegionWithLimitedData,
  getRegionLinked,
} from "@/Redux/Action/regionAction";
import {
  allSiteByCustomer,
  getAllSitesWithLimitedData,
  getSiteLinked,
} from "@/Redux/Action/siteAction";
import useSitePlaces from "@/hooks/useSitePlaces";
import useRegionPlaces from "@/hooks/useRegionPlaces";
import useZonePlaces from "@/hooks/useZonePlaces";
import useCityList from "@/hooks/useCityPlaces";
import ListTab from "@/Components/ListTab";

let PageSize = 10;

function VehicleGroups() {
  const isExpired = !!(localStorage.getItem("is_expired") === "true");
  const dispatch = useDispatch();
  const browserLocation = useLocation();
  const { allVehicleByCustomer: allVehicleByCustomerDetails } = useSelector(
    (state) => state.fleetReducer
  );
  const { Cities,  allCity} = useSelector(
    (state) => state.cityReducer
  );
  const { allCustomer } = useSelector((state) => state.userReducer);
  const { Drivers } = useSelector((state) => state.driverReducer);
  const { allObject } = useSelector((state) => state.objectReducer);
  const { Locations, allLocationType } = useSelector(
    (state) => state.locationReducer
  );
  const { Zones ,allZone} = useSelector((state) => state.zoneReducer);

  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const {
    allVehicleGroup,
    Vehicles,
    successAddedVehicleGroup,
    successUpdatedVehicleGroup,
    deletedSingleVehicleGroup,
    deletedSelectedVehicleGroup,
    createdByOfVehiclesGroupsList,
    vehicleSchedule,
    singleVehicleGroup:storeSingleVehicleGroup
  } = useSelector((state) => state.fleetReducer);

  const { allRegion, Region,  } = useSelector(
    (state) => state.regionReducer
  );
  const { allSite, Sites } = useSelector((state) => state.siteReducer);

  const { total = 0, page = 1 } = allVehicleGroup;
  const [showDeleteModal, deleteModaSetShow] = useState(false);
  // const [viewVehicleShow, setViewShow] = useState(false);
  const [singleVehicleGroup, setSingleVehicleGroup] = useState({});
  const [showText, setShowText] = useState(false);
  const [VehicleData, setVehicleData] = useState([]);
  const [SelectedVehicle, setSelectedVehicle] = useState([]);
  const [VehicleCity, setVehicleCity] = useState([]);
  const [CustomerOptions, setCustomerOptions] = useState([]);
  const [VehicleCustomer, setVehicleCustomer] = useState([]);
  const [ObjectOptions, setObjectOptions] = useState([]);
  const [VehicleLocationType, setVehicleLocationType] = useState([]);
  const [VehicleLocation, setVehicleLocation] = useState([]);
  const [VehicleZone, setVehicleZone] = useState([]);
  const [CheckedAll, setCheckedAll] = useState(false);
  const [AnySelectedVal, setAnySelectedVal] = useState(false);
  const [EditableScheduleName, setEditableScheduleName] = useState(false);
  const [ScheduleName, setScheduleName] = useState("");
  const [VehicleStatus, setVehicleStatus] = useState("");
  const [VehicleGroupName, setVehicleGroupName] = useState("");
  const [driver, setDriver] = useState("");
  const [ScheduleDataId, setScheduleDataId] = useState("");
  const [ButtonType, setButtonType] = useState("");
  const [ActionType, setActionType] = useState("");
  const [ActionId, setActionId] = useState("");
  const [CheckboxListCount, setCheckboxListCount] = useState(0);
  const [CheckboxList, setCheckboxList] = useState([]);
  const [buttonVisible, setbuttonVisible] = useState(false);
  const [ShowMultipleDeleteModal, setShowMultipleDeleteModal] = useState(false);
  const [SelectedSchedule, setSelectedSchedule] = useState("");

  const [CustomersOptions, setCustomersOptions] = useState([]);
  const [CustomersFilter, setCustomersFilter] = useState([]);
  const [FilterVehicleCity, setFilterVehicleCity] = useState([]);
  const [region, setRegion] = useState([]);
  const [site, setSite] = useState([]);
  const [FilterVehicleStatus, setFilterVehicleStatus] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [queryString, setQueryString] = useState("");
  const [searchString, setSearchString] = useState("");
  const [paginationMode, setPaginationMode] = useState("");
  const [initial, setInitial] = useState(true);
  const [hourlyCost, setHourlyCost] = useState("");
  const [currency, setCurrency] = useState("");
  const [addDriverShow, setAddDriverShow] = useState(false);

  const debouncedSearch = useDebounce(searchString, 600);
  const [active, setActive] = useState('all');


  const scheValue = {
    Sunday: { split: false, Checked: false, working_hours: [] },
    Monday: { split: false, Checked: false, working_hours: [] },
    Tuesday: { split: false, Checked: false, working_hours: [] },
    Wednesday: { split: false, Checked: false, working_hours: [] },
    Thursday: { split: false, Checked: false, working_hours: [] },
    Friday: { split: false, Checked: false, working_hours: [] },
    Saturday: { split: false, Checked: false, working_hours: [] },
  };
  const DefaultscheValue = {
    Sunday: { split: false, Checked: false, working_hours: [] },
    Monday: { split: false, Checked: false, working_hours: [] },
    Tuesday: { split: false, Checked: false, working_hours: [] },
    Wednesday: { split: false, Checked: false, working_hours: [] },
    Thursday: { split: false, Checked: false, working_hours: [] },
    Friday: { split: false, Checked: false, working_hours: [] },
    Saturday: { split: false, Checked: false, working_hours: [] },
  };
  const [AddVehicleWorkingHours, setAddVehicleWorkingHours] =
    useState(scheValue);
  const [VehicleObject, setVehicleObject] = useState([]);
  const deleteModalHandleClose = () => deleteModaSetShow(false);
  const deleteModalhandleShow = () => deleteModaSetShow(true);
  // const viewVehicleHandleClose = () => setViewShow(false);
  // const viewVehicleHandleShow = () => setViewShow(true);

  const memoizedZone = useMemo(() => VehicleZone || [], [VehicleZone]);
  const memoizedSite = useMemo(() => site || [], [site]);
  const memoizedRegion = useMemo(() => region || [], [region]);
  const memoizedCustomer = useMemo(
    () => VehicleCustomer || [],
    [VehicleCustomer]
  );

  const { linkedCity } = useCityList(
    memoizedZone,
    memoizedSite,
    memoizedRegion,
    memoizedCustomer
  );
  const { linkedZone } = useZonePlaces(
    VehicleCity,
    memoizedSite,
    memoizedRegion,
    memoizedCustomer
  );
  const { linkedRegion } = useRegionPlaces(
    VehicleCity,
    memoizedSite,
    memoizedZone,
    memoizedCustomer
  );
  const { linkedSite } = useSitePlaces(
    VehicleCity,
    memoizedRegion,
    memoizedZone,
    memoizedCustomer
  );

  const handleMultipleDeleteModalClose = () =>
    setShowMultipleDeleteModal(false);
  const schedule = (id) => {
    setShowText(!showText);
    setScheduleDataId(id);
  };

  const handleAssignRegion = (selectedZoneList = []) => {
    setRegion(selectedZoneList);
    const ZoneIds = selectedZoneList.map(
      (selectedZoneDetails) => selectedZoneDetails.id
    );
  };
  const handleAssignSite = (selectedZoneList = []) => {
    setSite(selectedZoneList);

    const ZoneIds = selectedZoneList.map(
      (selectedZoneDetails) => selectedZoneDetails.id
    );
  };

  useEffect(() => {
    dispatch(getAllVehicleGroups(1, PageSize, queryString, debouncedSearch, active));
    setPaginationMode("search");
  }, [debouncedSearch, browserLocation,active]);

  useEffect(() => {
    if (Object.keys(allVehicleGroup).includes("results") && initial) {
      dispatch(getAllCreatedByVehiclesGroups());
      Vehicles?.length === 0 && dispatch(getAllVehicleLimited());
      Cities.length === 0 && dispatch(getAllCitiesWithLimitedData());
      dispatch(getAllCustomers());
      dispatch(getLocationTypesList());
      Locations.length === 0 && dispatch(getAllLocationWithLimitedData());
      Zones.length === 0 && dispatch(getAllZonesWithLimitedData());
      Drivers.length === 0 && dispatch(getLimitedDriver());
      dispatch(getAllRegionWithLimitedData());
      dispatch(getAllSitesWithLimitedData());
      setInitial(false);
    }
  }, [allVehicleGroup]);

  useEffect(() => {
    let temp = [];
    allCustomer?.results?.forEach((data) => {
      temp.push({
        id: data.id,
        name: data.customer_name,
      });
    });
    setCustomersOptions(temp);
  }, [allCustomer]);

  const                                                                                                                                                                          hanldePageChange = (page) => {
    if (page !== currentPage) {
      setCurrentPage(page);
      if (paginationMode === "search") {
        dispatch(getAllVehicleGroups(page, PageSize, "", searchString, active));
        return;
      }
      if (paginationMode === "filter") {
        dispatch(getAllVehicleGroups(page, PageSize, queryString, "", active));
        return;
      }
      dispatch(getAllVehicleGroups(page, PageSize,null,null, active));
    }
  };

  useEffect(() => {
    setVehicleData(Vehicles);
  }, [Vehicles]);


  // const handleRemoveGroupedVehicle = (id) => {
  //   setSelectedVehicle((locationTypeGroupLocation) =>
  //     locationTypeGroupLocation.filter((locationGroupLoc) => {
  //       return locationGroupLoc.id !== id;
  //     })
  //   );
  // };

  /* start store time state */
  const handleTimeVal = (day, type, key, val) => {
    let workigHoursVal0 = { from: "", to: "" };
    if (type === "from") {
      if (AddVehicleWorkingHours[day].working_hours.length > 0) {
        if (AddVehicleWorkingHours[day].working_hours[key]) {
          AddVehicleWorkingHours[day].working_hours[key].from = val;
        } else {
          AddVehicleWorkingHours[day].working_hours.push(workigHoursVal0);
          AddVehicleWorkingHours[day].working_hours[key].from = val;
        }
      } else {
        workigHoursVal0.from = val;
        AddVehicleWorkingHours[day].working_hours[key] = workigHoursVal0;
      }
    } else if (type === "to") {
      if (AddVehicleWorkingHours[day].working_hours.length > 0) {
        if (AddVehicleWorkingHours[day].working_hours[key]) {
          AddVehicleWorkingHours[day].working_hours[key].to = val;
        } else {
          AddVehicleWorkingHours[day].working_hours.push(workigHoursVal0);
          AddVehicleWorkingHours[day].working_hours[key].to = val;
        }
        AddVehicleWorkingHours[day].working_hours[key].to = val;
      } else {
        workigHoursVal0.to = val;
        AddVehicleWorkingHours[day].working_hours[key] = workigHoursVal0;
      }
    }
    setAddVehicleWorkingHours({ ...AddVehicleWorkingHours });
  };
  /* end store time state */

  /* start working hours code */
  const handleWorkingService = (day, type) => {
    if (type === "split") {
      AddVehicleWorkingHours[day].split = true;
      setAddVehicleWorkingHours({ ...AddVehicleWorkingHours });
    } else {
      AddVehicleWorkingHours[day].split = false;
      setAddVehicleWorkingHours({ ...AddVehicleWorkingHours });
    }
  };
  /* end working hours */

  const handleAddVehicleGroup = () => {
    setActionType("add");
    dispatch(getVehicalSchedules());
    handleShow();
    setVehicleGroupName("");
    setVehicleZone([]);
    setVehicleLocation([]);
    setRegion([]);
    setSite([]);
    setVehicleLocationType([]);
    setVehicleObject([]);
    setVehicleStatus("");
    setVehicleCustomer([]);
    setVehicleCity([]);
    setScheduleName("");
    setAddVehicleWorkingHours(DefaultscheValue);
    setSelectedVehicle([]);
    setSelectedSchedule("");
    setAnySelectedVal(false);
  };

  const validateVehicleGroupDetails = (vehicleGroupProps) => {
    const {
      VehicleGroupName,
      SelectedVehicle,
      VehicleCustomer,
      hourlyCost,
      currency,
      city,
      site,
      region,
      zone,
    } = vehicleGroupProps;
    if (VehicleGroupName === "") {
      toast.error("Please enter vehicle group name");
      return false;
    }
    if (SelectedVehicle.length === 0) {
      toast.error("Please select vehicles");
      return false;
    }
    if (VehicleCustomer === "") {
      toast.error("Please select customer");
      return false;
    }
    if (hourlyCost && !currency) {
      toast.error("Please select currency");
      return false;
    }
    if (
      city && city.length === 0 &&
      zone && zone.length === 0 &&
      region && region.length === 0 &&
      site && site.length === 0
    ) {
      toast.error("Please select atleast one city or zone or region or site");
      return false;
    }
    return true;
  };
  const handleSaveVehicleGroup = (buttonType) => {
    setButtonType(buttonType);
    if (containsForbiddenSymbols(VehicleGroupName)) {
      toast.error(
        translate(
          "Forbidden symbol detected in name. Please remove it"
        )
      );
      return;
    }
    const validateStatus = validateVehicleGroupDetails({
      VehicleGroupName,
      SelectedVehicle,
      VehicleCustomer,
      currency,
      hourlyCost,
      city: VehicleCity,
      site,
      region,
      zone: VehicleZone,
    });
    // let tempCities = [];
    let tempCustomers = [];
    let tempZones = [];
    let tempLocation = [];
    let tempRegion = [];
    let tempSite = [];
    let tempLocationType = [];
    let tempObject = [];
    let tempLinkCity = [];
    // VehicleCity && VehicleCity?.map((data) => tempCities.push(data.id));

    VehicleCustomer &&
      VehicleCustomer?.forEach((data) => tempCustomers.push(data.id));
    VehicleZone && VehicleZone?.forEach((data) => tempZones.push(data.id));
    let tempVehicles = [];
    SelectedVehicle &&
      SelectedVehicle?.forEach((data) => tempVehicles.push(data.id));
    VehicleLocationType &&
      VehicleLocationType?.forEach((data) => tempLocationType.push(data.id));
    VehicleLocation &&
      VehicleLocation?.forEach((data) => tempLocation.push(data.id));
    VehicleObject && VehicleObject?.forEach((data) => tempObject.push(data.id));
    VehicleCity && VehicleCity.forEach((data) => tempLinkCity.push(data.id));
    region && region.forEach((data) => tempRegion.push(data.id));
    site && site.forEach((data) => tempSite.push(data.id));
    var scheduleData = {};
    Object.entries(AddVehicleWorkingHours).forEach(([key, val]) => {
      if (val.Checked) {
        scheduleData[key] = {
          split: val.split,
          working_hours: val.working_hours,
        };
      }
    });

    const vehicleData = {
      vehicle_group_name: VehicleGroupName,
      vehicles: tempVehicles,
      status: VehicleStatus,
      schedule_name: ScheduleName,
      selected_schedule: SelectedSchedule,
      schedule: scheduleData,
      link_city: tempLinkCity,
      customer: tempCustomers,
      inherit_schedule: false,
      link_zone: tempZones,
      link_region: tempRegion,
      link_site: tempSite,
      link_location_type: tempLocationType,
      link_object: tempObject,
      driver: driver,
      hourly_cost: hourlyCost,
      currency: currency,
    };
    validateStatus && dispatch(AddVehicleGroup(vehicleData));
  };

  useEffect(() => {
    if (successAddedVehicleGroup?.status === 201) {
      toast.success("Vehicle group created successfully");
      setCurrentPage(1);
      dispatch(getAllVehicleGroups(currentPage,10,null,null, active));
      clearAllCheckbox();
      if (ButtonType === "save") {
        handleClose();
        dispatch(setInitialVal());
      }
    } else if (successAddedVehicleGroup?.status === 409) {
      toast.error(successAddedVehicleGroup.data);
      dispatch(setInitialVal());
    } else if (successAddedVehicleGroup?.status === 403) {
      toast.error(successAddedVehicleGroup.data);
    }
    setVehicleGroupName("");
    setVehicleZone([]);
    setRegion([]);
    setSite([]);
    setVehicleLocation([]);
    setVehicleLocationType([]);
    setVehicleObject([]);
    setVehicleStatus("");
    setVehicleCustomer([]);
    setVehicleCity([]);
    // setScheduleDataId("");
    // setVehicleIdentiNumber("");
    setScheduleName("");
    setAddVehicleWorkingHours(DefaultscheValue);
    setSelectedVehicle([]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successAddedVehicleGroup]);

  const handleUpdateVehicleGroup = () => {
    if (containsForbiddenSymbols(VehicleGroupName)) {
      toast.error(
        translate(
          "Forbidden symbol detected in name. Please remove it"
        )
      );
      return;
    }
    const validateStatus = validateVehicleGroupDetails({
   
      VehicleGroupName,
      SelectedVehicle,
      VehicleCustomer,
      currency,
      hourlyCost,
      city: VehicleCity,
      site,
      region,
      zone: VehicleZone,
    });
    // let tempCities = [];
    let tempCustomers = [];
    let tempZones = [];
    let tempLocation = [];
    let tempLocationType = [];
    let tempLinkCity = [];
    let tempObject = [];
    let tempRegion = [];
    let tempSite = [];

    // VehicleCity && VehicleCity?.map((data) => tempCities.push(data.id));
    VehicleCustomer &&
      VehicleCustomer?.forEach((data) => tempCustomers.push(data.id));
    VehicleZone && VehicleZone?.forEach((data) => tempZones.push(data.id));
    let tempVehicles = [];
    SelectedVehicle &&
      SelectedVehicle?.forEach((data) => tempVehicles.push(data.id));
    VehicleLocationType &&
      VehicleLocationType?.forEach((data) => tempLocationType.push(data.id));
    VehicleLocation &&
      VehicleLocation?.forEach((data) => tempLocation.push(data.id));
    VehicleObject && VehicleObject?.forEach((data) => tempObject.push(data.id));
    VehicleCity && VehicleCity.forEach((data) => tempLinkCity.push(data.id));
    region && region.forEach((data) => tempRegion.push(data.id));
    site && site.forEach((data) => tempSite.push(data.id));

    var scheduleData = {};
    Object.entries(AddVehicleWorkingHours).forEach(([key, val]) => {
      if (val.Checked) {
        scheduleData[key] = {
          split: val.split,
          working_hours: val.working_hours,
        };
      }
    });

    const vehicleData = {
      vehicle_group_name: VehicleGroupName,
      vehicles: tempVehicles,
      status: VehicleStatus,
      schedule_name: ScheduleName,
      schedule: scheduleData,
      link_city: tempLinkCity,
      customer: tempCustomers,
      inherit_schedule: false,
      link_zone: tempZones,
      link_region: tempRegion,
      link_site: tempSite,
      link_location_type: tempLocationType,
      // link_location: tempLocation,
      link_object: tempObject,
      driver: driver,
      hourly_cost: hourlyCost,
      currency: currency,
    };
    validateStatus && dispatch(updateSingleVehicleGroup(vehicleData, ActionId));
  };

  useEffect(() => {
    if (successUpdatedVehicleGroup === 200) {
      toast.success("Vehicle group updated successfully");
      handleClose();
      dispatch({ type: GET_SUCCESS_SINGLE_VEHICLE_GROUP, payload: {} });
      dispatch(getAllVehicleGroups(currentPage,10,null,null, active));
      clearAllCheckbox();
      // dispatch(setInitialVal());
    }
    setVehicleGroupName("");
    setVehicleZone([]);
    setRegion([]);
    setSite([]);
    setVehicleLocation([]);
    setVehicleLocationType([]);
    setVehicleObject([]);
    setVehicleStatus("");
    setVehicleCustomer([]);
    setVehicleCity([]);
    setScheduleName("");
    setAddVehicleWorkingHours(DefaultscheValue);
    setSelectedVehicle([]);
    setActionId("");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successUpdatedVehicleGroup]);





  useEffect(() => {
    var tempCustomers = [];
    allCustomer?.results?.forEach((custData) => {
      tempCustomers.push({ id: custData.id, name: custData.customer_name });
    });
    setCustomerOptions([...tempCustomers]);
  }, [allCustomer]);

  useEffect(() => {
    var tempObjects = [];
    allObject?.results?.forEach((custData) => {
      tempObjects.push({ id: custData.id, name: custData.name });
    });
    setObjectOptions([...tempObjects]);
  }, [allObject]);

  /* start working hours checkbox */
  const handleWorkingHoursChange = (e, type) => {
    if (type === "all") {
      setCheckedAll(e.target.checked);
      Object.entries(AddVehicleWorkingHours).forEach(([key, val]) => {
        AddVehicleWorkingHours[key].Checked = e.target.checked;
      });
    } else {
      setCheckedAll(false);
      AddVehicleWorkingHours[type].Checked = e.target.checked;
    }
    let countChecked = 0;
    Object.entries(AddVehicleWorkingHours).forEach(([key, val]) => {
      if (val.Checked) {
        countChecked++;
      }
    });
    if (countChecked > 0) {
      setAnySelectedVal(true);
    } else {
      setAnySelectedVal(false);
    }
    setAddVehicleWorkingHours({ ...AddVehicleWorkingHours });
  };
  /* end working hours checkbox */

  useEffect(() => {
  if(storeSingleVehicleGroup){
    setSingleVehicleGroup(storeSingleVehicleGroup);

  }else{
    setSingleVehicleGroup({})
  }
  }, [storeSingleVehicleGroup])
  

  const handleEditViewAction = (type, id, data) => {
    setActionId(id);
    setActionType(type);
    handleShow();
    dispatch(getSingleVehicleGroup(id));
  };

  const handleDeleteAction = (id) => {
    setActionId(id);
    deleteModalhandleShow();
  };

  const [showFilterModal1, setShowFilterModal1] = useState(false);
  const [CreatedByFilter, setCreatedByFilter] = useState("");

  useEffect(() => {
    if (singleVehicleGroup) {
      let tempcustomer = [],
        tempCity = [],
        tempVehicles = [],
        tempzone = [],
        tempobject = [],
        tempVehicleLocationType = [],
        tempVehicleSite = [],
        tempVehicleRegion = [],
        tempVehicleLocation = [];

      singleVehicleGroup?.link_city &&
        singleVehicleGroup?.link_city.forEach((citydata) => {
          Cities.forEach(
            (data) =>
              data.id === citydata.id &&
              tempCity.push({ id: data.id, name: data.name })
          );
        });

      singleVehicleGroup?.vehicles &&
        singleVehicleGroup?.vehicles.forEach((vehicledata) => {
          Vehicles?.forEach(
            (data) => data.id === vehicledata.id && tempVehicles.push(data)
          );
        });

      singleVehicleGroup?.link_zone &&
        singleVehicleGroup?.link_zone.forEach((zonedata) => {
          Zones?.forEach(
            (data) =>
              data.id === zonedata.id &&
              tempzone.push({ id: data.id, name: data.name })
          );
        });
     

      singleVehicleGroup?.link_object &&
        singleVehicleGroup?.link_object.forEach((objectdata) => {
          allObject?.results?.forEach((data) => {
            data.id === objectdata.id &&
              tempobject.push({ id: data.id, name: data.name });
          });
        });

      singleVehicleGroup?.link_location_type &&
        singleVehicleGroup?.link_location_type.forEach((locationtype) => {
          allLocationType?.results?.forEach(
            (data) =>
              data.id === locationtype.id &&
              tempVehicleLocationType.push({ id: data.id, name: data.name })
          );
        });

      singleVehicleGroup?.link_location &&
        singleVehicleGroup?.link_location.forEach((locations) => {
          Locations?.forEach(
            (data) => data.id === locations.id && tempVehicleLocation.push(data)
          );
        });
      singleVehicleGroup?.link_region &&
        singleVehicleGroup?.link_region.forEach((locations) => {
          tempVehicleRegion.push(locations);
        });
      singleVehicleGroup?.link_site &&
        singleVehicleGroup?.link_site.forEach((locations) => {
          tempVehicleSite.push(locations);
        });

      singleVehicleGroup?.customer &&
        singleVehicleGroup?.customer.forEach((cusdata) => {
          allCustomer?.results?.forEach(
            (data) =>
              data.id === cusdata.id &&
              tempcustomer.push({ id: data.id, name: data.customer_name })
          );
        });
      setRegion(tempVehicleRegion);
      setSite(tempVehicleSite);
      setVehicleZone([...tempzone]);
      setVehicleCity([...tempCity]);
      setSelectedVehicle([...tempVehicles]);
      setVehicleGroupName(singleVehicleGroup?.vehicle_group_name);
      setVehicleObject([...tempobject]);
      setVehicleLocation([...tempVehicleLocation]);
      setVehicleLocationType([...tempVehicleLocationType]);
      setVehicleStatus(singleVehicleGroup.status);
      setVehicleCustomer([...tempcustomer]);
      setScheduleName(singleVehicleGroup.schedule_name);
      setCurrency(singleVehicleGroup?.currency);
      setHourlyCost(singleVehicleGroup?.hourly_cost);
      vehicleSchedule.forEach((item) => {
        if (item && item.id === singleVehicleGroup?.schedule_id) {
          setSelectedSchedule(item?.id);
        }
      });
      setDriver(singleVehicleGroup?.driver?.id);

      AddVehicleWorkingHours &&
        Object.entries(AddVehicleWorkingHours).forEach(([key, val]) => {
          singleVehicleGroup.schedule &&
            Object.entries(singleVehicleGroup.schedule).forEach(
              ([key1, val1]) => {
                if (key === key1) {
                  AddVehicleWorkingHours[key].Checked = true;
                  AddVehicleWorkingHours[key].split = val1.split;
                  AddVehicleWorkingHours[key].working_hours =
                    val1.working_hours;
                }
              }
            );
        });
      let countChecked = 0;
      Object.entries(AddVehicleWorkingHours).forEach(([key, val]) => {
        if (val.Checked) {
          countChecked++;
        }
      });
      if (countChecked > 0) {
        setAnySelectedVal(true);
      } else {
        setAnySelectedVal(false);
      }
      setAddVehicleWorkingHours({ ...AddVehicleWorkingHours });
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [singleVehicleGroup]);

  /* start single delete */
  const handleSingleDelete = () => {
    dispatch(deleteSingleVehicleGroup(ActionId));
  };

  useEffect(() => {
    if (deletedSingleVehicleGroup?.status === 204) {
      toast.success("Vehicle group Deleted successfully!");
      dispatch(getAllVehicleGroups(currentPage,10,null,null,active));
      // dispatch(setInitialVal());
      clearAllCheckbox();
      deleteModalHandleClose();
      handleClose();
    } else {
      toast.error(deletedSingleVehicleGroup?.data);
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deletedSingleVehicleGroup]);

  /* start checkbox */
  const handleAllChange = (e) => {
    let newDatas = [];
    allVehicleGroup?.results?.forEach((data) => {
      if (data.disable_action === false) {
        if (CheckboxList.length > 0) {
          newDatas = CheckboxList?.forEach((Checkbox) => {
            return { ...Checkbox, [data.id]: e.target.checked };
          });
        } else {
          newDatas = { ...newDatas, [data.id]: e.target.checked };
        }
      }
    });
    setCheckboxList(newDatas);
  };

  const handleSingleChecked = (e, id) => {
    setCheckboxList({ ...CheckboxList, [id]: e.target.checked });
  };

  const clearAllCheckbox = () => {
    setCheckboxList([]);
    setbuttonVisible(false);
  };

  useEffect(() => {
    if (CheckboxList) {
      let checkeduserList = 0;
      let selectedLocation = [];
      Object.keys(CheckboxList).forEach((key, i) => {
        if (CheckboxList[key]) {
          selectedLocation.push(key);
          checkeduserList++;
        }
      });
      if (checkeduserList > 0) {
        setCheckboxListCount(checkeduserList);
        setSelectedVehicle(selectedLocation);
        setbuttonVisible(true);
      } else {
        setbuttonVisible(false);
      }
    } else {
      setbuttonVisible(false);
    }
  }, [CheckboxList]);
  /* end checkbox */

  // START DELETE SELECTED  VEHICLE
  const deleteSelectedVehicle = () => {
    const Ids = SelectedVehicle.join(",");
    dispatch(deleteSelectedVehicleGroups(Ids));
  };

  useEffect(() => {
    if (deletedSelectedVehicleGroup === 204) {
      toast.success("Selected Vehicle groups Deleted Successfully!");
      dispatch(getAllVehicleGroups(currentPage,10,null,null,active));
      // dispatch(setInitialVal());
      clearAllCheckbox();
      handleMultipleDeleteModalClose();
      handleClose();
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deletedSelectedVehicleGroup]);

  //END DELETE SELECTED  VEHICLE

  const handleSelectedSchedule = (e) => {
    const schedule = DefaultscheValue;
    if (e.target.value === "Select schedule") {
      setAnySelectedVal(false);
      setSelectedSchedule(null);
      setScheduleName("");
      setAddVehicleWorkingHours(schedule);
      return;
    }
    var scheduleVal = Number.parseInt(e.target.value);
    setSelectedSchedule(scheduleVal);
    vehicleSchedule?.forEach((VehicleVal) => {
      if (VehicleVal.id === scheduleVal) {
        schedule &&
          Object.entries(schedule).forEach(([key, val]) => {
            VehicleVal.schedule &&
              Object.entries(VehicleVal.schedule).forEach(([key1, val1]) => {
                if (key === key1) {
                  schedule[key].Checked = true;
                  schedule[key].split = val1.split;
                  schedule[key].working_hours = val1.working_hours;
                }
              });
          });
        let countChecked = 0;
        Object.entries(schedule).forEach(([key, val]) => {
          if (val.Checked) {
            countChecked++;
          }
        });
        if (countChecked > 0) {
          setAnySelectedVal(true);
        } else {
          setAnySelectedVal(false);
        }
        setAddVehicleWorkingHours({ ...schedule });
        setScheduleName(VehicleVal.name);
      }
    });
  };

  const applyFilter = () => {
    setPaginationMode("filter");
    let tempCustomers = [];
    CustomersFilter &&
      CustomersFilter?.map((data) => tempCustomers.push(data.id));
    let tempCities = [];
    FilterVehicleCity &&
      FilterVehicleCity?.map((data) => tempCities.push(data.id));
    let queryString = "";
    if (FilterVehicleStatus !== "") {
      queryString += "&status=" + FilterVehicleStatus;
    }
    if (tempCities.length > 0) {
      queryString += "&link_city=" + tempCities.join(",");
    }
    if (CreatedByFilter !== "") {
      queryString += "&created_by=" + CreatedByFilter;
    }
    if (tempCustomers.length > 0) {
      queryString += "&customer=" + tempCustomers.join(",");
    }
    setQueryString(queryString);
    dispatch(getAllVehicleGroups(1, PageSize, queryString, "", active));
    setShowFilterModal1(false);
  };

  const handleSearch = (search) => {
    let value = search.toLowerCase();
    setSearchString(value);
  };

  const handleShowFilter = () => {
    if (!showFilterModal1) {
      setShowFilterModal1(true);
      dispatch(getAllCustomers());
      Cities.length === 0 && dispatch(getAllCitiesWithLimitedData());
      dispatch(getAllRegionWithLimitedData());
      dispatch(getAllSitesWithLimitedData());
    } else setShowFilterModal1(false);
  };

  useEffect(() => {
    setCurrentPage(page);
  }, [page]);

  useEffect(() => {
    if (VehicleCustomer && VehicleCustomer.length) {
      const customerIds = VehicleCustomer.map((customer) => customer.id);
      dispatch(allVehicleByCustomer(customerIds));
      dispatch(allZoneByCustomer(customerIds));
      dispatch(getLocationByCustomer(customerIds.join(",")));
      dispatch(getLocationTypesListByCustomer(customerIds.join(",")));
      dispatch(allRegionByCustomer(customerIds));
      dispatch(allSiteByCustomer(customerIds));
    }
  }, [VehicleCustomer]);

  return (
    <LayoutContainer>
      <div className="dashboard-view">
        <Container fluid>
          <Row>
            <Col lg={12}>
              <Header />
            </Col>
            <Col lg={12}>
              <Modal
                className="new-wastemgmt-model new-vehicle"
                show={show}
                onHide={handleClose}
                dir={localStorage.getItem("language") === "he" ? "rtl" : "ltr"}
              >
                <Modal.Header closeButton>
                  <Modal.Title>
                    {ActionType === "add"
                      ? translate("Add_New")
                      : ActionType === "edit"
                      ? translate("Edit")
                      : translate("View")}{" "}
                    {translate("Vehicle_Group")}
                  </Modal.Title>
                </Modal.Header>
                <Modal.Body
                  dir={
                    localStorage.getItem("language") === "he" ? "rtl" : "ltr"
                  }
                >
                  <Form>
                    <Row>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            {translate("Vehicle_Group_Name")}
                            <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Control
                            type="name"
                            placeholder={translate("Name_Here")}
                            readOnly={ActionType === "view"}
                            value={VehicleGroupName}
                            onChange={(e) =>{
                              if (containsForbiddenSymbols(e.target.value)) {
                                toast.error(
                                  translate(
                                    "Forbidden symbol detected in name. Please remove it"
                                  )
                                );
                              }
                              setVehicleGroupName(e.target.value)}
                            }
                          />
                        </Form.Group>
                      </Col>
                      <div className="">
                        <Row>
                          {CheckIsItAccessible(
                            "assignCustomer",
                            "customer"
                          ) && (
                            <>
                              <Col lg={6}>
                                <Form.Group className="mb-3" controlId="">
                                  <Form.Label>
                                    {translate("Assign_to_Customer")}
                                    <span className="require-star">*</span>
                                  </Form.Label>
                                  <CustomMultiSelect
                                    options={CustomerOptions}
                                    displayValue="name"
                                    selectedValues={VehicleCustomer}
                                    onSelect={(data) =>
                                      setVehicleCustomer(data)
                                    }
                                    onRemove={(data) =>
                                      setVehicleCustomer(data)
                                    }
                                    disable={ActionType === "view"}
                                  />
                                </Form.Group>
                              </Col>
                            </>
                          )}
                          <Row
                            style={{
                              background: "#F5F8FA",
                              padding: "16px 10px",
                              margin: "0 auto",
                              width: "96%",
                            }}
                          >
                            
                            <Col lg={6}>
                              <Form.Group
                                className="mb-3 zone-type-created add-location-field"
                                controlId=""
                              >
                                <Form.Label>
                                  {translate("Add_vehicle(s)")}
                                </Form.Label>{" "}
                                <span className="require-star">*</span>{" "}
                                <CustomMultiSelect
                                  dontShowSelected={true}
                                  options={
                                    VehicleCustomer.length === 0
                                      ? VehicleData
                                      : allVehicleByCustomerDetails
                                  }
                                  displayValue="vehicle_name"
                                  selectedValues={SelectedVehicle}
                                  placeholder={translate("Search Vehicles")}
                                  onSelect={(data) => setSelectedVehicle(data)}
                                  onRemove={(data) => setSelectedVehicle(data)}
                                  disable={ActionType === "view"}
                                />
                              </Form.Group>
                            </Col>
                            <Col lg={6}>
                              <Form.Group
                                className="mb-3 zone-type-created add-location-field"
                                controlId=""
                              >
                                <Form.Label>
                                  {translate("Groupped_Vehicles")}
                                </Form.Label>{" "}
                                <CustomMultiSelect
                                  onlyShowSelected={true}
                                  options={VehicleData}
                                  displayValue="vehicle_name"
                                  selectedValues={SelectedVehicle}
                                  onSelect={(data) => setSelectedVehicle(data)}
                                  onRemove={(data) => setSelectedVehicle(data)}
                                  disable={ActionType === "view"}
                                />
                              </Form.Group>
                            </Col>
                          </Row>
                        </Row>
                      </div>
                      <Col lg={12} className="mb-3">
                        <Divider />
                      </Col>
                      <Col lg={12}>
                        <div className="working-schedule-text mt-3">
                          <p>{translate("WORKING_AREA")}</p>
                        </div>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>{translate("Link_City")}</Form.Label>
                          <CustomMultiSelect
                            options={ VehicleZone.length !== 0 ||
                              site.length !== 0 ||
                              region.length !== 0
                                ? linkedCity?.results 
                              : VehicleCustomer.length === 0
                              ? Cities
                              : allCity?.results}
                            displayValue="name"
                            selectedValues={VehicleCity}
                            onSelect={(data) => {
                              if (CheckIsItAccessible("assignCustomer", "customer") && VehicleCustomer.length === 0) {
                                toast.error("Please select a customer.");
                                return;
                              }
                              setVehicleCity(data);

                            }}
                            onRemove={(data) => {
                              if (CheckIsItAccessible("assignCustomer", "customer") && VehicleCustomer.length === 0) {
                                toast.error("Please select a customer.");
                                return;
                              }
                              setVehicleCity(data);

                            }}
                            // disablePreSelectedValues={ActionType === "view"}
                            // disable={ActionType === "view"}
                          />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>{translate("Link Zone")}</Form.Label>
                          <CustomMultiSelect
                            options={
                             
                              VehicleCity.length !== 0 ||
                              site.length !== 0 ||
                              region.length !== 0
                                ? linkedZone?.results
                              : VehicleCustomer.length === 0
                              ? Zones
                              : allZone?.results

                            }
                            displayValue="name"
                            selectedValues={VehicleZone}
                            onSelect={(data) => {
                              if (CheckIsItAccessible("assignCustomer", "customer") && VehicleCustomer.length === 0) {
                                toast.error("Please select a customer.");
                                return;
                              }
                              setVehicleZone(data);
                            }}
                            onRemove={(data) => {
                              if (CheckIsItAccessible("assignCustomer", "customer") && VehicleCustomer.length === 0) {
                                toast.error("Please select a customer.");
                                return;
                              }
                              setVehicleZone(data);
                            }}
                            // disablePreSelectedValues={ActionType === "view"}
                            disable={ActionType === "view"}
                          />
                        </Form.Group>
                      </Col>
                      {/* <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>{translate("Status")}</Form.Label>
                          <Form.Select
                            onChange={(e) => setVehicleStatus(e.target.value)}
                            value={VehicleStatus}
                            disabled={ActionType === "view"}
                          >
                            <option>{translate("Select_Status")}</option>
                            <option value="Online">
                              {translate("Online")}
                            </option>
                            <option value="Offline">
                              {translate("Offline")}
                            </option>
                            <option value="Working">
                              {translate("Working")}
                            </option>
                          </Form.Select>
                        </Form.Group>
                      </Col> */}
                      {/* <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>{translate("Link_Object")}</Form.Label>
                          <CustomMultiSelect
                            options={ObjectOptions}
                            displayValue="name"
                            selectedValues={VehicleObject}
                            onSelect={(data) => setVehicleObject(data)}
                            onRemove={(data) => setVehicleObject(data)}
                            disable={ActionType === "view"}
                          />
                        </Form.Group>
                      </Col> */}
                      {/* <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            {translate("Link_Location_Type")}
                          </Form.Label>
                          <CustomMultiSelect
                            options={allLocationType?.results}
                            displayValue="name"
                            selectedValues={VehicleLocationType}
                            onSelect={(data) => setVehicleLocationType(data)}
                            onRemove={(data) => setVehicleLocationType(data)}
                          />
                        </Form.Group>
                      </Col> */}
                      <Col lg={6} className="my-3">
                        <Form.Label>{translate("Link Region")}</Form.Label>
                        <CustomMultiSelect
                          options={
                            VehicleCity.length !== 0 ||
                  site.length !== 0 ||
                  VehicleZone.length !== 0
                    ? linkedRegion?.results
                    : VehicleCustomer.length === 0
                    ? Region
                    : allRegion?.results
                          }
                          displayValue={"name"}
                          selectedValues={region}
                          onSelect={(data) => {
                            if (CheckIsItAccessible("assignCustomer", "customer") && VehicleCustomer.length === 0) {
                              toast.error("Please select a customer.");
                              return;
                            }
                            handleAssignRegion(data);
                          }}
                          onRemove={(data) => {
                            handleAssignRegion(data);
                          }}
                          onIt={true}
                        />
                      </Col>
                      <Col lg={6} className="my-3">
                        <Form.Label>{translate("Link Site")}</Form.Label>
                        <CustomMultiSelect
                          options={
                            VehicleCity.length !== 0 ||
                            region.length !== 0 ||
                            VehicleZone.length !== 0
                              ? linkedSite?.results
                            : VehicleCustomer.length === 0
                            ? Sites
                            : allSite?.results
                          }
                          displayValue={"name"}
                          selectedValues={site}
                          onSelect={(data) => {
                            if (CheckIsItAccessible("assignCustomer", "customer") && VehicleCustomer.length === 0) {
                              toast.error("Please select a customer.");
                              return;
                            }
                            handleAssignSite(data);
                          }}
                          onRemove={(data) => {
                            handleAssignSite(data);
                          }}
                          onIt={true}
                        />
                      </Col>
                      {/* <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>{translate("Hourly_Cost")}</Form.Label>
                          <div className="d-flex">
                            <Col lg={6}>
                              <Form.Control
                                type="number"
                                value={hourlyCost}
                                onChange={(e) => {
                                  setHourlyCost(
                                    Number.parseFloat(e.target.value)
                                  );
                                }}
                                readOnly={ActionType === "view"}
                              />
                            </Col>
                            <Col lg={1} />
                            <Col lg={5}>
                              <CurrencyInput
                                currency={currency}
                                setCurrency={(key, value) => {
                                  setCurrency(value);
                                }}
                                disabled={ActionType === "view"}
                              />
                            </Col>
                          </div>
                        </Form.Group>
                      </Col> */}
                      {/* <Row className="mb-3">
                        <Col lg={6}>
                          <div className="working-schedule-text mt-3">
                            <p>{translate("Driver_Information")}</p>
                          </div>
                          <Form.Group className="mb-3" controlId="">
                            <Form.Label>
                              {translate("Select_Driver")}
                            </Form.Label>
                            <Form.Select
                              onChange={(e) => setDriver(e.target.value)}
                            >
                              <option value=""></option>
                              {Drivers?.map((item) => {
                                return (
                                  <option
                                    value={item?.id}
                                    selected={driver === item?.id}
                                  >
                                    {item?.first_name + " " + item?.last_name}
                                  </option>
                                );
                              })}
                            </Form.Select>
                          </Form.Group>
                          {CheckIsItAccessible("add", "driver") && (
                            <Form.Text className="text-muted my-2 d-block">
                              <Nav.Link onClick={() => setAddDriverShow(true)}>
                                {translate("+_Add_New_Driver")}
                              </Nav.Link>
                            </Form.Text>
                          )}
                        </Col>
                      </Row> */}
                      {/* <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>{translate("Link Zone")}</Form.Label>
                          <CustomMultiSelect
                            options={allZone?.results}
                            displayValue="name"
                            selectedValues={VehicleZone}
                            onSelect={(data) => setVehicleZone(data)}
                            onRemove={(data) => setVehicleZone(data)}
                            // disablePreSelectedValues={ActionType === "view"}
                            disable={ActionType === "view"}
                          />
                        </Form.Group>
                      </Col> */}

                      {/* <p className="model-fields-title mt-4">Driver Information</p>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Select Driver
                            <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Select className="custom-select">
                            <option>Default select</option>
                          </Form.Select>
                          <Form.Text className="text-muted">
                            <Nav.Link>
                              <MdOutlineAdd /> add new diver
                            </Nav.Link>{" "}
                          </Form.Text>
                        </Form.Group>
                      </Col> */}
                      {/* <Row className="mb-3">
                        <Col lg={6}>
                          <div className="working-schedule-text mt-3">
                            <p>{translate("Schedule_-_Working_Days/_Hours")}</p>
                          </div>
                        </Col>
                        <Col lg={6}>
                          <Form.Group className="mb-3" controlId="">
                            <Form.Select
                              className="custom-select"
                              disabled={ActionType === "view"}
                              value={SelectedSchedule}
                              onChange={(e) => handleSelectedSchedule(e)}
                            >
                              <option>{translate("Select_schedule")}</option>
                              {vehicleSchedule.map((item) => (
                                <option value={item?.id}>{item.name}</option>
                              ))}
                            </Form.Select>
                          </Form.Group>
                        </Col>
                      </Row> */}
                      {/* <Row>
                        <Col lg={7}>
                          <Form.Group className="mb-3 inherit-schedule">
                            <Form.Check
                              reverse
                              aria-label="option 1"
                              label="Inherit Schedule from single vehicle"
                            />
                          </Form.Group>
                        </Col>
                      </Row> */}
                      {false && (
                        <Row>
                          <Col lg={12}>
                            <div className="schedule-sheet">
                              <Row>
                                <Col lg={3}>
                                  <h5 className="schedule-sheet-title">
                                    {translate("Working_Day")}
                                  </h5>
                                </Col>
                                <Col lg={9}>
                                  <h5 className="schedule-sheet-title">
                                    {translate("Working_Hours")}
                                  </h5>
                                </Col>
                              </Row>
                              {Object.entries(AddVehicleWorkingHours).map(
                                ([key, val]) => {
                                  return (
                                    <>
                                      <Row className="align-items-center my-3">
                                        <Col lg={3}>
                                          <div className="working-days-list">
                                            <Form.Check
                                              aria-label="option 1"
                                              label={key}
                                              onChange={(e) =>
                                                handleWorkingHoursChange(e, key)
                                              }
                                              checked={val.Checked}
                                              disabled={ActionType === "view"}
                                            />
                                          </div>
                                        </Col>
                                        <Col lg={9}>
                                          <div className="working-time-slot">
                                            <Form.Group controlId="">
                                              <Form.Label>
                                                {translate("From")}
                                              </Form.Label>
                                              <Form.Control
                                                type="time"
                                                placeholder=""
                                                onChange={(e) =>
                                                  handleTimeVal(
                                                    key,
                                                    "from",
                                                    0,
                                                    e.target.value
                                                  )
                                                }
                                                value={
                                                  val?.working_hours?.[0]
                                                    ?.from || ""
                                                }
                                                readOnly={ActionType === "view"}
                                              />
                                            </Form.Group>
                                            <Form.Group>
                                              <Form.Label>
                                                {translate("To")}
                                              </Form.Label>
                                              <Form.Control
                                                type="time"
                                                placeholder=""
                                                onChange={(e) =>
                                                  handleTimeVal(
                                                    key,
                                                    "to",
                                                    0,
                                                    e.target.value
                                                  )
                                                }
                                                value={
                                                  val?.working_hours?.[0]?.to ||
                                                  ""
                                                }
                                                readOnly={ActionType === "view"}
                                              />
                                            </Form.Group>
                                            {val.split ? (
                                              <>
                                                <Form.Group controlId="">
                                                  <Form.Label>
                                                    {translate("From")}
                                                  </Form.Label>
                                                  <Form.Control
                                                    type="time"
                                                    placeholder=""
                                                    onChange={(e) =>
                                                      handleTimeVal(
                                                        key,
                                                        "from",
                                                        1,
                                                        e.target.value
                                                      )
                                                    }
                                                    value={
                                                      val?.working_hours?.[1]
                                                        ?.from || ""
                                                    }
                                                    readOnly={
                                                      ActionType === "view"
                                                    }
                                                  />
                                                </Form.Group>
                                                <Form.Group>
                                                  <Form.Label>
                                                    {translate("To")}
                                                  </Form.Label>
                                                  <Form.Control
                                                    type="time"
                                                    placeholder=" "
                                                    onChange={(e) =>
                                                      handleTimeVal(
                                                        key,
                                                        "to",
                                                        1,
                                                        e.target.value
                                                      )
                                                    }
                                                    value={
                                                      val?.working_hours?.[1]
                                                        ?.to || ""
                                                    }
                                                    readOnly={
                                                      ActionType === "view"
                                                    }
                                                  />
                                                </Form.Group>
                                              </>
                                            ) : (
                                              ""
                                            )}
                                            {/* {ActionType === "add" ? ( */}
                                            {ActionType !== "view" ? (
                                              val.split ? (
                                                <Nav.Link
                                                  className="working-days-split-link"
                                                  onClick={() =>
                                                    handleWorkingService(
                                                      key,
                                                      "continuous"
                                                    )
                                                  }
                                                >
                                                  <MdChevronLeft /> continuous
                                                  service{" "}
                                                </Nav.Link>
                                              ) : (
                                                <Nav.Link
                                                  className="working-days-split-link"
                                                  onClick={() =>
                                                    handleWorkingService(
                                                      key,
                                                      "split"
                                                    )
                                                  }
                                                >
                                                  {translate("Split_Services")}{" "}
                                                  <FiChevronRight />{" "}
                                                </Nav.Link>
                                              )
                                            ) : (
                                              ""
                                            )}
                                            {/* ) : (
                                            ""
                                          ) */}
                                          </div>
                                        </Col>
                                      </Row>
                                    </>
                                  );
                                }
                              )}
                              <Row className="align-items-center my-3">
                                <Col lg={3}>
                                  <div className="working-days-list">
                                    <Form.Check
                                      aria-label="option 1"
                                      label="Select All"
                                      onChange={(e) =>
                                        handleWorkingHoursChange(e, "all")
                                      }
                                      checked={CheckedAll}
                                      disabled={ActionType === "view"}
                                    />
                                  </div>
                                </Col>
                              </Row>
                              {AnySelectedVal ? (
                                <Row>
                                  <Col lg={12}>
                                    <div className="working-schedule-selected">
                                      <h6>{translate("Your_Selection")} :</h6>
                                      {Object.entries(
                                        AddVehicleWorkingHours
                                      ).map(([key, val]) => {
                                        if (val.Checked) {
                                          var TimeVal = "";
                                          if (
                                            val.working_hours[0]?.from &&
                                            val.working_hours[0]?.to
                                          ) {
                                            TimeVal +=
                                              val.working_hours[0]?.from +
                                              "-" +
                                              val.working_hours[0]?.to;
                                          }
                                          if (
                                            val.working_hours[1] &&
                                            val.working_hours[1]?.from &&
                                            val.working_hours[1]?.to
                                          ) {
                                            TimeVal +=
                                              " and " +
                                              val.working_hours[1]?.from +
                                              "-" +
                                              val.working_hours[1]?.to;
                                          }

                                          return (
                                            <>
                                              <p>
                                                {key}: {TimeVal}
                                              </p>
                                            </>
                                          );
                                        } else return null;
                                      })}
                                      <div className="working-schedule-bottom">
                                        {/* <Button
                                        className="btn save-dark"
                                        variant=""
                                        onClick={() =>
                                          setEditableScheduleName(true)
                                        }
                                        disabled={ActionType === "view"}
                                      >
                                        Save
                                      </Button>
                                      <Button
                                        className="btn save-dark ms-2"
                                        variant=""
                                        onClick={() =>
                                          setEditableScheduleName(false)
                                        }
                                        disabled={ActionType === "view"}
                                      >
                                        edit
                                      </Button> */}

                                        <Form.Group
                                          className="working-schedule-name"
                                          controlId=""
                                        >
                                          <Form.Control
                                            className="custom-input"
                                            type="text"
                                            placeholder={translate("Name_here")}
                                            value={ScheduleName}
                                            onChange={(e) =>
                                              setScheduleName(e.target.value)
                                            }
                                            readOnly={
                                              EditableScheduleName ||
                                              ActionType === "view"
                                            }
                                          />
                                        </Form.Group>
                                      </div>
                                    </div>
                                  </Col>
                                </Row>
                              ) : (
                                ""
                              )}
                            </div>
                          </Col>
                        </Row>
                      )}
                    </Row>
                  </Form>
                </Modal.Body>

                <Modal.Footer
                  dir={
                    localStorage.getItem("language") === "he" ? "rtl" : "ltr"
                  }
                >
                  <div className="model-footer-left">
                    <Button
                      className="btn-null"
                      variant=""
                      onClick={handleClose}
                    >
                      {translate("Cancel")}
                    </Button>
                  </div>
                  <div className="model-footer-right">
                    {ActionType !== "add" &&
                    CheckIsItAccessible("delete", "vehiclegroup") ? (
                      <Button
                        className="btn-outline"
                        variant=""
                        onClick={() => handleDeleteAction(ActionId)}
                      >
                        {translate("Delete")}
                      </Button>
                    ) : (
                      ""
                    )}
                    {ActionType === "add" ? (
                      <Button
                        className="btn-outline"
                        variant=""
                        onClick={() => handleSaveVehicleGroup("save&add")}
                      >
                        {translate("Save_&_Add_Another")}
                      </Button>
                    ) : (
                      ""
                    )}
                    {ActionType === "add" || ActionType === "edit" ? (
                      <Button
                        className="btn-fill"
                        variant=""
                        onClick={() => {
                          if (ActionType === "add") {
                            handleSaveVehicleGroup("save");
                          } else {
                            handleUpdateVehicleGroup();
                          }
                        }}
                      >
                        {translate("Save")}
                      </Button>
                    ) : (
                      ""
                    )}
                    {ActionType === "view" &&
                      CheckIsItAccessible("edit", "vehiclegroup") && (
                        <Button
                          className="btn-fill"
                          variant=""
                          onClick={() => {
                            handleEditViewAction("edit", ActionId);
                          }}
                        >
                          {translate("Edit")}
                        </Button>
                      )}
                  </div>
                </Modal.Footer>
              </Modal>
            </Col>
          </Row>
          {addDriverShow && <AddDriver setShowPopup={setAddDriverShow} />}
          <Row>
            <Col lg={12}>
            <ListTab
                tabs={[
                  { title: "All Vehicle Groups", value: "all" },
                  { title: "My Vehicle Groups", value: "user" },
                  { title: "Shared Vehicle Groups", value: "shared" },
                ]}
                active={active}
                setActive={setActive}

                />
              <div className="dashboard-table-box">
                <div className="table-top">
                  <div className="table-top-left">
                    <Form.Group
                      className="search-box"
                      controlId="formBasicEmail"
                    >
                      <BiSearch />
                      <Form.Control
                        type="search"
                        placeholder={translate("Search")}
                        value={searchString}
                        onChange={(e) => handleSearch(e.target.value)}
                      />
                    </Form.Group>
                    {/* <Button variant="" className="btn btn-filter btn">
                      <HiFilter /> Filter
                    </Button> */}
                    <div className="filter-box">
                      <Button
                        variant=""
                        className="btn btn-filter"
                        onClick={handleShowFilter}
                      >
                        <HiFilter /> {translate("Filter")}
                      </Button>
                      {showFilterModal1 === true ? (
                        <div className="filter-model filter-model-detail">
                          <div
                            className="filter-header"
                            style={getLanguageBasedAlignmentTable()}
                          >
                            <h3>{translate("Filter_Options")}</h3>
                          </div>
                          <div className="filter-body filterScroll">
                            <Row>
                              {CheckIsItAccessible(
                                "assignCustomer",
                                "customer"
                              ) && (
                                <Col
                                  lg={12}
                                  style={getLanguageBasedAlignmentTable()}
                                >
                                  <Form.Label>
                                    {translate("Customer(s)")}
                                  </Form.Label>
                                  <CustomMultiSelect
                                    options={CustomersOptions}
                                    displayValue="name"
                                    selectedValues={CustomersFilter}
                                    onSelect={(data) =>
                                      setCustomersFilter(data)
                                    }
                                    onRemove={(data) =>
                                      setCustomersFilter(data)
                                    }
                                  />
                                </Col>
                              )}
                              <Col
                                lg={12}
                                style={getLanguageBasedAlignmentTable()}
                              >
                                <Form.Label>{translate("Cities")}</Form.Label>
                                <CustomMultiSelect
                                  options={Cities}
                                  displayValue="name"
                                  selectedValues={FilterVehicleCity}
                                  onSelect={(data) =>
                                    setFilterVehicleCity(data)
                                  }
                                  onRemove={(data) =>
                                    setFilterVehicleCity(data)
                                  }
                                />
                              </Col>
                              <Col
                                lg={12}
                                style={getLanguageBasedAlignmentTable()}
                              >
                                <Form.Label>{translate("Status")}</Form.Label>
                                <Form.Select
                                  onChange={(e) =>
                                    setFilterVehicleStatus(e.target.value)
                                  }
                                  defaultValue={FilterVehicleStatus}
                                  value={FilterVehicleStatus}
                                >
                                  <option value="">
                                    {translate("Select_status")}
                                  </option>
                                  <option value="Online">
                                    {translate("Online")}
                                  </option>
                                  <option value="Offline">
                                    {translate("Offline")}
                                  </option>
                                  <option value="Working">
                                    {translate("Working")}
                                  </option>
                                </Form.Select>
                              </Col>
                              <Col
                                lg={12}
                                style={getLanguageBasedAlignmentTable()}
                              >
                                <Form.Label>
                                  {translate("Created_By")}
                                </Form.Label>
                                <Form.Select
                                  aria-label="Default select example"
                                  defaultValue={CreatedByFilter}
                                  onChange={(e) =>
                                    setCreatedByFilter(e.target.value)
                                  }
                                >
                                  <option value="">
                                    {translate("Select_Created_By")}
                                  </option>
                                  {createdByOfVehiclesGroupsList?.map(
                                    (data) => (
                                      <option value={data?.id}>
                                        {data?.created_by}
                                      </option>
                                    )
                                  )}
                                </Form.Select>
                              </Col>
                            </Row>
                          </div>
                          <div className="filter-footer modal-footer">
                            <div
                              className="model-footer-left"
                              style={
                                localStorage.getItem("language") === "he"
                                  ? { gap: "10px" }
                                  : {
                                      width: "100%",
                                      justifyContent: "end",
                                      gap: "10px",
                                    }
                              }
                            >
                              <button
                                type="button"
                                className="btn-null btn"
                                onClick={() => setShowFilterModal1(false)}
                              >
                                {translate("Cancel")}
                              </button>
                              <button
                                type="button"
                                className="btn-fill btn"
                                onClick={() => applyFilter()}
                              >
                                {translate("Apply")}
                              </button>
                            </div>
                          </div>
                        </div>
                      ) : null}
                    </div>
                  </div>
                  <div className="table-top-right">
                    {buttonVisible ? (
                      <div className="delete-items">
                        <div>
                          <span>{CheckboxListCount}</span>{" "}
                          {translate("Selected")}
                        </div>
                        {CheckIsItAccessible("delete", "vehiclegroup") && (
                          <Button
                            className="btn-delete"
                            variant=""
                            onClick={() => setShowMultipleDeleteModal(true)}
                          >
                            {translate("Delete_Selected")}
                          </Button>
                        )}
                      </div>
                    ) : (
                      !isExpired &&
                      CheckIsItAccessible("add", "vehiclegroup") && (
                        <Button
                          variant=""
                          className="btn btn-fill"
                          onClick={handleAddVehicleGroup}
                        >
                          <MdOutlineAdd />
                          {translate("Add Vehicle Group")}
                        </Button>
                      )
                    )}
                  </div>
                </div>
                <div className="dashboard-table vehicleGroups-list-table">
                  <Table responsive>
                    <thead>
                      <tr>
                        <th>
                          {" "}
                          <Form.Check
                            className="table-check-box"
                            aria-label="option 1"
                            onChange={(e) => handleAllChange(e)}
                          />
                        </th>
                        <th>{translate("Group_Name")}</th>
                        <th>{translate("Vehicles")}</th>
                        {CheckIsItAccessible("assignCustomer", "customer") && (
                          <th>{translate("Customer")}</th>
                        )}
                        {/* <th>Driver</th> */}
                        {/* <th>{translate("Driver")}</th> */}
                        <th>{translate("CREATED_BY")}</th>
                        <th>{translate("Action")}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {allVehicleGroup?.results?.map((data, index) => {
                        return (
                          <>
                            <tr>
                              <td>
                                {data.disable_action === false && (
                                  <Form.Check
                                    className="table-check-box"
                                    aria-label="option 1"
                                    onChange={(e) =>
                                      handleSingleChecked(e, data.id)
                                    }
                                    checked={CheckboxList[data.id]}
                                  />
                                )}
                              </td>
                              <td>
                                <p className="name-key">
                                  {data.vehicle_group_name}
                                </p>
                              </td>
                              <td>
                                {data?.vehicles?.length > 0 && (
                                  <div className="customer-box">
                                    {data?.vehicles?.map((inner_item) => {
                                      return (
                                        <span
                                          className="customer-list mb-1"
                                          key={inner_item?.id}
                                        >
                                          {inner_item?.vehicle_name}
                                        </span>
                                      );
                                    })}
                                  </div>
                                )}
                              </td>
                              {CheckIsItAccessible(
                                "assignCustomer",
                                "customer"
                              ) && (
                                <td>
                                  <div className="customer-detail">
                                    {data?.customer.map((custData) => {
                                      return <p>{custData?.customer_name}</p>;
                                    })}
                                  </div>
                                </td>
                              )}
                              {/* <td>
                                <span className="driver-name">Andrew Thjomaski</span>{" "}
                              </td> */}
                              {/* <td>
                                {data.driver && (
                                  <p
                                    className="date-data"
                                    style={{
                                      background: "#FFFFFF",
                                      border: "1px solid #E9E9ED",
                                      width: "135px",
                                      alignContent: "center",
                                    }}
                                  >
                                    {data?.driver?.email}
                                  </p>
                                )}
                              </td> */}
                              <td>{data?.created_by?.email}</td>

                              <td>
                                <Dropdown className="action-dropdown">
                                  <Dropdown.Toggle
                                    variant=""
                                    id="dropdown-basic"
                                  >
                                    {translate("Action")}
                                  </Dropdown.Toggle>
                                  <Dropdown.Menu>
                                    {CheckIsItAccessible(
                                      "view",
                                      "vehiclegroup"
                                    ) && (
                                      <Dropdown.Item
                                        href="#"
                                        onClick={() =>
                                          handleEditViewAction(
                                            "view",
                                            data.id,
                                            data
                                          )
                                        }
                                      >
                                        {translate("View")}
                                      </Dropdown.Item>
                                    )}
                                    {CheckIsItAccessible(
                                      "edit",
                                      "vehiclegroup"
                                    ) && (
                                      <Dropdown.Item
                                        href="#"
                                        onClick={() =>
                                          handleEditViewAction(
                                            "edit",
                                            data.id,
                                            data
                                          )
                                        }
                                      >
                                        {translate("Edit")}
                                      </Dropdown.Item>
                                    )}
                                    {CheckIsItAccessible(
                                      "delete",
                                      "vehiclegroup"
                                    ) && (
                                      <Dropdown.Item
                                        href="#"
                                        onClick={() =>
                                          handleDeleteAction(data.id)
                                        }
                                      >
                                        {translate("Delete")}
                                      </Dropdown.Item>
                                    )}
                                  </Dropdown.Menu>
                                </Dropdown>
                              </td>
                            </tr>
                          </>
                        );
                      })}
                    </tbody>
                  </Table>
                  <Row>
                    <Col lg={12}>
                      <CustomPagination
                        className="pagination-bar"
                        currentPage={currentPage}
                        totalCount={total}
                        pageSize={PageSize}
                        onPageChange={(page) => hanldePageChange(page)}
                      />
                    </Col>
                  </Row>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
        <ToastContainer />
        <Modal
          className="delete-location"
          show={showDeleteModal}
          onHide={deleteModalHandleClose}
          dir={localStorage.getItem("language") === "he" ? "rtl" : "ltr"}
        >
          <Modal.Header closeButton>
            <Modal.Title>{translate("Delete_Vehicle_Group")}</Modal.Title>
          </Modal.Header>
          <Modal.Body
            dir={localStorage.getItem("language") === "he" ? "rtl" : "ltr"}
          >
            {translate("Are_you_sure_you_want_to_delete_this_Vehicle_Group_?")}
          </Modal.Body>
          <Modal.Footer
            dir={localStorage.getItem("language") === "he" ? "rtl" : "ltr"}
          >
            <Button
              variant=""
              className="btn-null"
              onClick={deleteModalHandleClose}
            >
              {translate("Cancel")}
            </Button>

            <Button variant="" className="delete" onClick={handleSingleDelete}>
              {translate("Delete")}
            </Button>
          </Modal.Footer>
        </Modal>
        <Modal
          className="delete-location"
          show={ShowMultipleDeleteModal}
          onHide={handleMultipleDeleteModalClose}
          dir={localStorage.getItem("language") === "he" ? "rtl" : "ltr"}
        >
          <Modal.Header closeButton>
            {" "}
            <Modal.Title>{translate("Delete_Vehicle_Groups")}</Modal.Title>
          </Modal.Header>
          <Modal.Body
            dir={localStorage.getItem("language") === "he" ? "rtl" : "ltr"}
          >
            {" "}
            {translate(
              "Are_you_sure_you_want_to_delete_all_selected_Vehicles?"
            )}
          </Modal.Body>
          <Modal.Footer
            dir={localStorage.getItem("language") === "he" ? "rtl" : "ltr"}
          >
            <Button
              variant=""
              className="btn-null"
              onClick={handleMultipleDeleteModalClose}
            >
              {translate("Cancel")}
            </Button>
            <Button
              variant=""
              className="delete"
              onClick={deleteSelectedVehicle}
            >
              {translate("Delete")}{" "}
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </LayoutContainer>
  );
}

export default VehicleGroups;
