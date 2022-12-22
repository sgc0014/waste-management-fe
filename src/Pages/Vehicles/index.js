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
import { CheckIsItAccessible } from "../../Helper.js";
import addLocation from "../../assets/images/add_location.svg";
import { MdOutlineAdd } from "react-icons/md";
import { BiSearch } from "react-icons/bi";
import { HiFilter } from "react-icons/hi";
import { FiChevronRight } from "react-icons/fi";
import { MdChevronLeft } from "react-icons/md";
import ImportCSV from "../../assets/images/Import-CSV.svg";
import {
  getAllVehicles,
  getAllVehicleTypes,
  AddVehicle,
  setInitialVal,
  getSingleVehicle,
  updateVehicle,
  deleteSingleVehicle,
  deleteSelectedVehicles,
} from "../../Redux/Action/fleetAction.js";
import { ToastContainer, toast } from "react-toastify";
import CustomPagination from "../../CustomPagination";
import { getAllCities } from "../../Redux/Action/cityAction.js";
import {
  getLocationTypesList,
  getLocationDetail,
} from "../../Redux/Action/locationAction.js";
import { getAllCustomers } from "../../Redux/Action/userAction.js";
import {
  getZoneList,
  getZoneGroupList,
} from "../../Redux/Action/zoneAction.js";
import {
  handleShowLoader
} from "../../Redux/Action/contractAction.js";
import { getAllObjects } from "../../Redux/Action/objectAction.js";
import "../../Css/Vehicles.css";
import "../../Css/HomeScreen.css";
import { Link, useLocation } from "react-router-dom";
import LayoutContainer from "../../Containers/LayoutContainer";
import moment from "moment";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect";
import useDebounce from "../../Components/useDebounce/useDebounce.js";

let PageSize = 10;

function Vehicles() {
  const addAssignCustomerRef = React.createRef(null);
  const dispatch = useDispatch();
  const browserLocation = useLocation();
  const { allObject } = useSelector((state) => state.objectReducer);
  const { showLoader } = useSelector((state) => state.contractReducer);
  const isLoading = showLoader;
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const { allLocation, allLocationType } = useSelector(
    (state) => state.locationReducer
  );
  const { allZone, allZoneGroups } = useSelector((state) => state.zoneReducer);
  const { allCustomer } = useSelector((state) => state.userReducer);
  const { allCity } = useSelector((state) => state.cityReducer);
  const {
    allVehicle,
    allVehicleType,
    singleVehicle,
    deletedSingleVehicle,
    deletedSelectedVehicles,
    addNewVehicleError,
    updateVehicleError,
    currentAction,
  } = useSelector((state) => state.fleetReducer);
  const { total = 0, page = 1 } = allVehicle;
  const [showDeleteModal, deleteModaSetShow] = useState(false);
  const [showText, setShowText] = useState(false);
  const [CurrentPageVehicles, SetCurrentPageVehicles] = useState(1);
  const [CheckboxListCount, setCheckboxListCount] = useState(0);
  const [CheckboxList, setCheckboxList] = useState([]);
  const [SelectedVehicle, setSelectedVehicle] = useState([]);
  const [buttonVisible, setbuttonVisible] = useState(false);
  const [ShowMultipleDeleteModal, setShowMultipleDeleteModal] = useState(false);
  const [VehicleName, setVehicleName] = useState("");
  const [LicensePlate, setLicensePlate] = useState("");
  const [VehicleIdentiNumber, setVehicleIdentiNumber] = useState("");
  const [ScheduleDataId, setScheduleDataId] = useState("");
  const [VehicleCity, setVehicleCity] = useState("");
  const [VehicleCustomer, setVehicleCustomer] = useState([]);
  const [VehicleStatus, setVehicleStatus] = useState("");
  const [VehicleObject, setVehicleObject] = useState(null);
  const [VehicleLocationType, setVehicleLocationType] = useState([]);
  const [VehicleLocation, setVehicleLocation] = useState([]);
  const [VehicleZone, setVehicleZone] = useState("");
  // const [VehicleDriver, setVehicleDriver] = useState("");
  const [ButtonType, setButtonType] = useState("");
  const [VehicleType, setVehicleType] = useState("");
  const [VehicleZoneGroup, setVehicleZoneGroup] = useState([]);
  const [CheckedAll, setCheckedAll] = useState(false);
  const [AnySelectedVal, setAnySelectedVal] = useState(false);
  const [ScheduleName, setScheduleName] = useState("");
  const [CustomerOptions, setCustomerOptions] = useState([]);
  const [EditableScheduleName, setEditableScheduleName] = useState(false);
  const [ActionId, setActionId] = useState("");
  const [ActionType, setActionType] = useState("");
  const [SelectedSchedule, setSelectedSchedule] = useState("");
  const [ObjectOptions, setObjectOptions] = useState([]);
  const [SearchFilter, setSearchFilter] = useState("");
  const [VehicleCreatedByFilter, setVehicleCreatedByFilter] = useState([]);
  const [CustomersOptions, setCustomersOptions] = useState([]);
  const [CustomersFilter, setCustomersFilter] = useState([]);
  const [FilterVehicleStatus, setFilterVehicleStatus] = useState("");
  const [FilterVehicleCity, setFilterVehicleCity] = useState([]);
  const [showFilterModal1, setShowFilterModal1] = useState(false);
  const [CreatedByFilter, setCreatedByFilter] = useState("");
  const [paginationMode, setPaginationMode] = useState("");
  const [queryString, setQueryString] = useState("")
  const [searchString, setSearchString] = useState("")
  const [currentPage, setCurrentPage] = useState(1);
  const debouncedSearch = useDebounce(searchString, 600)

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

  const deleteModalHandleClose = () => deleteModaSetShow(false);
  const deleteModalhandleShow = () => deleteModaSetShow(true);
  const handleMultipleDeleteModalClose = () =>
    setShowMultipleDeleteModal(false);

  const schedule = (id) => {
    setShowText(!showText);
    setScheduleDataId(id);
  };

  const handleAddVehicle = () => {
    handleShow();
    setActionType("add");
    dispatch(getAllCities());
    dispatch(getLocationTypesList());
    dispatch(getLocationDetail());
    dispatch(getAllVehicleTypes());
    dispatch(getAllCustomers());
    dispatch(getZoneList());
    dispatch(getZoneGroupList());
    dispatch(getAllObjects());
    setVehicleType("");
    // setVehicleDriver("");
    setVehicleZone("");
    setVehicleZoneGroup("");
    setVehicleLocation([]);
    setVehicleLocationType([]);
    setVehicleObject("");
    setVehicleStatus("");
    setVehicleCustomer([]);
    addAssignCustomerRef?.current?.resetSelectedValues();
    setVehicleCity("");
    setScheduleDataId("");
    setVehicleIdentiNumber("");
    setLicensePlate("");
    setVehicleName("");
    setScheduleName("");
  };

  // useEffect(() => {
  //   dispatch(getAllVehicles());
  //   dispatch(handleShowLoader(true));
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [browserLocation]);

  useEffect(() => {
    var tempCustomers = [];
    allCustomer?.results?.forEach((custData) => {
      tempCustomers.push({ id: custData.id, name: custData.customer_name });
    });
    setCustomerOptions(tempCustomers);
  }, [allCustomer]);

  const handleSaveVehicle = (buttonType) => {
    setButtonType(buttonType);
    let requiredCheck = false;
    if (VehicleName === "") {
      toast.error("Please enter vehicle name");
      requiredCheck = true;
    }
    if (VehicleType === "") {
      toast.error("Please select vehicle type");
      requiredCheck = true;
    }
    if (LicensePlate === "") {
      toast.error("Please enter license plate");
      requiredCheck = true;
    }
    if (VehicleIdentiNumber === "") {
      toast.error("Please enter Vehicle Identification Number");
      requiredCheck = true;
    }
    // if (VehicleLocation === "") {
    //   toast.error("Please select Vehicle Location");
    //   requiredCheck = true;
    // }
    // if (VehicleLocationType === "") {
    //   toast.error("Please select Vehicle Location type");
    //   requiredCheck = true;
    // }
    if (
      CheckIsItAccessible("assignCustomer", "zone_group") &&
      VehicleCustomer.length === 0
    ) {
      toast.error("Please select customer");
      requiredCheck = true;
    }
    if (requiredCheck) {
      return false;
    }
    let tempCities = [],
      tempCustomers = [],
      tempZones = [],
      tempZoneGroups = [],
      tempLinkLocation = [],
      tempLinkLocationType = [], tempObject = [];
    VehicleCity && VehicleCity?.forEach((data) => tempCities.push(data.id));
    VehicleCustomer &&
      VehicleCustomer?.forEach((data) => tempCustomers.push(data.id));
    VehicleZone && VehicleZone?.forEach((data) => tempZones.push(data.id));
    VehicleZoneGroup &&
      VehicleZoneGroup?.forEach((data) => tempZoneGroups.push(data.id));
    VehicleLocation &&
      VehicleLocation?.forEach((data) => tempLinkLocation.push(data.id));
    VehicleLocationType &&
      VehicleLocationType?.forEach((data) =>
        tempLinkLocationType.push(data.id)
      );
    VehicleObject &&
      VehicleObject?.forEach((data) =>
        tempObject.push(data.id)
      );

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
      vehicle_name: VehicleName,
      licence_plate: LicensePlate,
      vehicle_identification_number: VehicleIdentiNumber,
      status: VehicleStatus,
      schedule_name: ScheduleName,
      schedule: scheduleData,
      vehicle_type: VehicleType,
      link_city: tempCities,
      customer: tempCustomers,
      link_zone: tempZones,
      link_zonegroup: tempZoneGroups,
      link_location_type: tempLinkLocationType,
      link_location: tempLinkLocation,
      link_object: tempObject,
    };
    dispatch(AddVehicle(vehicleData));
  };

  useEffect(() => {
    if (currentAction === "ADD_NEW_VEHICLE_SUCCESS") {
      toast.success("Vehicle created successfully");
      dispatch(getAllVehicles(1, PageSize, "", ""));
      dispatch(setInitialVal());
      clearAllCheckbox();
      if (ButtonType === "save") {
        handleClose();
      } else {
        setVehicleType("");
        // setVehicleDriver("");
        setVehicleZone("");
        setVehicleZoneGroup("");
        setVehicleLocation([]);
        setVehicleLocationType([]);
        setVehicleObject("");
        setVehicleStatus("");
        setVehicleCustomer([]);
        addAssignCustomerRef?.current?.resetSelectedValues();
        setVehicleCity("");
        setScheduleDataId("");
        setVehicleIdentiNumber("");
        setLicensePlate("");
        setVehicleName("");
        setScheduleName("");
        setAddVehicleWorkingHours(DefaultscheValue);
      }
    }
    if (currentAction === "ADD_NEW_VEHICLE_ERROR") {
      if (addNewVehicleError?.data?.hasOwnProperty("detail")) {
        toast.error(addNewVehicleError.data.detail);
      } else if (Object.keys(addNewVehicleError?.data).length > 0) {
        Object.values(addNewVehicleError?.data).forEach((item) => {
          if (Array.isArray(item)) toast.error(item.at(0));
        });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentAction]);

  // const currentTableData = useMemo(() => {
  //   dispatch(handleShowLoader(false));
  //   const firstPageIndex = (CurrentPageVehicles - 1) * PageSize;
  //   const lastPageIndex = firstPageIndex + PageSize;
  //   return allVehicle?.results?.slice(firstPageIndex, lastPageIndex);
  // }, [CurrentPageVehicles, allVehicle?.results, dispatch]);

  /* start checkbox */
  const handleAllChange = (e) => {
    let newDatas = [];
    allVehicle?.results?.forEach((data) => {
      if (CheckboxList.length > 0) {
        newDatas = CheckboxList?.map((Checkbox) => {
          return { ...Checkbox, [data.id]: e.target.checked };
        });
      } else {
        newDatas = { ...newDatas, [data.id]: e.target.checked };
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

  /* start checkbox functionality */
  // const handleMultipleZoneGroupDelete = () => {
  //   const Ids = SelectedVehicle.join(",");
  //    dispatch(deleteSelectedZoneGroup(Ids));
  // };

  // useEffect(() => {
  //   if (SuccessDeleteSelectedZoneGroup === 204) {
  //     dispatch(getZoneGroupList());
  //     handleMultipleDeleteModalClose();
  //     dispatch(setInitialVal());
  //     clearAllCheckbox();
  //     toast.success("Zone Group Deleted Successfully");
  //   }
  // }, [SuccessDeleteSelectedZoneGroup]);
  /* end checkbox functionality */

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

  const handleViewEditAction = (type, id) => {
    dispatch(handleShowLoader(true));
    setActionId(id);
    setActionType(type);
    setVehicleType("");
    // setVehicleDriver("");
    setVehicleZone("");
    setVehicleZoneGroup("");
    setVehicleLocation([]);
    setVehicleLocationType([]);
    setVehicleObject("");
    setVehicleStatus("");
    setVehicleCustomer([]);
    addAssignCustomerRef?.current?.resetSelectedValues();
    setVehicleCity("");
    setScheduleDataId("");
    setVehicleIdentiNumber("");
    setLicensePlate("");
    setVehicleName("");
    setScheduleName("");
    dispatch(getSingleVehicle(id));
    dispatch(getAllCities());
    dispatch(getLocationTypesList());
    dispatch(getLocationDetail());
    dispatch(getAllVehicleTypes());
    dispatch(getAllCustomers());
    dispatch(getZoneList());
    dispatch(getZoneGroupList());
    dispatch(getAllObjects());
  };

  const handleDeleteVehicle = (id) => {
    deleteModalhandleShow();
    setActionId(id);
  };

  useEffect(() => {
    if (singleVehicle) {
      setVehicleType(singleVehicle?.vehicle_type?.id);
      let tempzone = [];
      singleVehicle?.link_zone &&
        singleVehicle?.link_zone.forEach((zonedata) => {
          allZone?.results?.forEach((data) => {
            if (data.id === zonedata.id) {
              tempzone.push({
                id: data.id,
                name: data.name,
              });
            }
          });
        });
      setVehicleZone(tempzone);
      let tempzonegroup = [];
      singleVehicle?.link_zone_group &&
        singleVehicle?.link_zone_group.forEach((zonedata) => {
          allZoneGroups?.results?.forEach((data) => {
            if (data.id === zonedata.id) {
              tempzonegroup.push({
                id: data.id,
                name: data.name,
              });
            }
          });
        });
      setVehicleZoneGroup(tempzonegroup);
      let tempLocations = [];
      singleVehicle?.link_location &&
        singleVehicle?.link_location.forEach((locdata) => {
          allLocation?.results?.forEach((data) => {
            if (data.id === locdata.id) {
              tempLocations.push({
                id: data.id,
                name: data.name,
              });
            }
          });
        });
      setVehicleLocation(tempLocations);
      let tempLocationTypes = [];
      singleVehicle?.link_location_type &&
        singleVehicle?.link_location_type.forEach((loctypedata) => {
          allLocationType?.results?.forEach((data) => {
            if (data.id === loctypedata.id) {
              tempLocationTypes.push({
                id: data.id,
                name: data.name,
              });
            }
          });
        });
      setVehicleLocationType(tempLocationTypes);
      setVehicleObject(singleVehicle?.link_object?.id);
      setVehicleStatus(singleVehicle.status);
      let tempcustomer = [];
      singleVehicle?.customer &&
        singleVehicle?.customer.forEach((cusdata) => {
          allCustomer?.results?.forEach((data) => {
            if (data.id === cusdata.id) {
              tempcustomer.push({
                id: data.id,
                name: data.customer_name,
              });
            }
          });
        });
      setVehicleCustomer(tempcustomer);
      let tempcity = [];
      singleVehicle?.link_city &&
        singleVehicle?.link_city.forEach((cusdata) => {
          allCity?.results?.forEach((data) => {
            if (data.id === cusdata.id) {
              tempcity.push({
                id: data.id,
                name: data.name,
              });
            }
          });
        });
      setVehicleCity(tempcity);
      setVehicleIdentiNumber(singleVehicle.vehicle_identification_number);
      setLicensePlate(singleVehicle.licence_plate);
      setVehicleName(singleVehicle.vehicle_name);
      setScheduleName(singleVehicle.schedule_name);

      AddVehicleWorkingHours &&
        Object.entries(AddVehicleWorkingHours).forEach(([key, val]) => {
          singleVehicle.schedule &&
            Object.entries(singleVehicle.schedule).forEach(([key1, val1]) => {
              if (key === key1) {
                AddVehicleWorkingHours[key].Checked = true;
                AddVehicleWorkingHours[key].split = val1.split;
                AddVehicleWorkingHours[key].working_hours = val1.working_hours;
              }
            });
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
      if (ActionType === "edit" || ActionType === "view") {
        handleShow();
      }
      dispatch(handleShowLoader(false));
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [singleVehicle]);

  // START DELETE SINGLE VEHICLE
  const deleteVehicle = (VehicleID) => {
    deleteModalhandleShow();
    dispatch(deleteSingleVehicle(VehicleID));
  };

  useEffect(() => {
    if (deletedSingleVehicle?.status === 204) {
      toast.success("Vehicle Deleted successfully!");
      dispatch(getAllVehicles(1, PageSize, "", ""));
      dispatch(setInitialVal());
      clearAllCheckbox();
      deleteModalHandleClose();
      handleClose();
    } else {
      toast.error(deletedSingleVehicle?.data);
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deletedSingleVehicle]);

  // END DELETE SINGLE VEHICLE
  // START DELETE SELECTED  VEHICLE
  const deleteSelectedVehicle = () => {
    const Ids = SelectedVehicle.join(",");
    dispatch(deleteSelectedVehicles(Ids));
  };

  useEffect(() => {
    if (deletedSelectedVehicles?.status === 204) {
      toast.success("Selected Vehicles Deleted Successfully!");
      dispatch(getAllVehicles(1, PageSize, "", ""));
      dispatch(setInitialVal());
      clearAllCheckbox();
      handleMultipleDeleteModalClose();
      handleClose();
    } else {
      toast.error(deletedSelectedVehicles?.data);
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deletedSelectedVehicles]);

  //END DELETE SELECTED  VEHICLE
  /* update vehicle */
  const handleUpdateVehicle = () => {
    let requiredCheck = false;
    if (VehicleName === "") {
      toast.error("Please enter vehicle name");
      requiredCheck = true;
    }
    if (VehicleType === "") {
      toast.error("Please select vehicle type");
      requiredCheck = true;
    }
    if (LicensePlate === "") {
      toast.error("Please enter license plate");
      requiredCheck = true;
    }
    if (VehicleIdentiNumber === "") {
      toast.error("Please enter Vehicle Identification Number");
      requiredCheck = true;
    }
    if (
      CheckIsItAccessible("assignCustomer", "zone_group") &&
      VehicleCustomer === ""
    ) {
      toast.error("Please select customer");
      requiredCheck = true;
    }
    if (requiredCheck) {
      return false;
    }
    let tempCities = [];
    let tempCustomers = [];
    let tempZones = [];
    let tempZoneGroups = [];
    let tempLinkLocation = [];
    let tempLinkLocationType = [];
    let tempObject = [];
    VehicleCity && VehicleCity?.map((data) => tempCities.push(data.id));
    VehicleCustomer &&
      VehicleCustomer?.map((data) => tempCustomers.push(data.id));
    VehicleZone && VehicleZone?.map((data) => tempZones.push(data.id));
    VehicleZoneGroup &&
      VehicleZoneGroup?.map((data) => tempZoneGroups.push(data.id));
    VehicleLocation &&
      VehicleLocation?.forEach((data) => tempLinkLocation.push(data.id));
    VehicleLocationType &&
      VehicleLocationType?.forEach((data) =>
        tempLinkLocationType.push(data.id)
      );
    VehicleObject &&
      VehicleObject?.forEach((data) =>
        tempObject.push(data.id)
      );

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
      vehicle_name: VehicleName,
      licence_plate: LicensePlate,
      vehicle_identification_number: VehicleIdentiNumber,
      status: VehicleStatus,
      schedule_name: ScheduleName,
      schedule: scheduleData,
      vehicle_type: VehicleType,
      link_city: tempCities,
      customer: tempCustomers,
      link_zone: tempZones,
      link_zonegroup: tempZoneGroups,
      link_location_type: tempLinkLocationType,
      link_location: tempLinkLocation,
      link_object: tempObject,
    };
    dispatch(updateVehicle(vehicleData, ActionId));
  };

  useEffect(() => {
    if (currentAction === "GET_SUCCESS_SINGLE_VEHICLE_UPDATE") {
      toast.success("Vehicle updated successfully");
      dispatch(getAllVehicles(1, PageSize, "", ""));
      dispatch(setInitialVal());
      clearAllCheckbox();
      handleClose();
    }
    if (currentAction === "UPDATE_VEHICLE_ERROR") {
      let tempcustomer = [];
      singleVehicle?.customer &&
        singleVehicle?.customer.forEach((cusdata) => {
          allCustomer?.results?.forEach((data) => {
            if (data.id === cusdata.id) {
              tempcustomer.push({
                id: data.id,
                name: data.customer_name,
              });
            }
          });
        });
      setVehicleCustomer(tempcustomer);
      if (typeof updateVehicleError.data.detail === "string") {
        toast.error(updateVehicleError.data.detail);
      } else toast.error("Something went wrong while updating vehicle details.");
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentAction]);

  useEffect(() => {
    var tempObjects = [];
    allObject?.results?.forEach((custData) => {
      tempObjects.push({ id: custData.id, name: custData.name });
    });
    setObjectOptions([...tempObjects]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allObject]);

  const handleSelectedSchedule = (e) => {
    var scheduleVal = e.target.value;
    setSelectedSchedule(e.target.value);
    allVehicle?.results?.forEach((VehicleVal) => {
      if (VehicleVal.id === scheduleVal) {
        AddVehicleWorkingHours &&
          Object.entries(AddVehicleWorkingHours).forEach(([key, val]) => {
            VehicleVal.schedule &&
              Object.entries(VehicleVal.schedule).forEach(([key1, val1]) => {
                if (key === key1) {
                  AddVehicleWorkingHours[key].Checked = true;
                  AddVehicleWorkingHours[key].split = val1.split;
                  AddVehicleWorkingHours[key].working_hours =
                    val1.working_hours;
                }
              });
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
        setScheduleName(VehicleVal.schedule_name);
      }
    });
  };

  const handleSearch = (search) => {
    let value = search.toLowerCase();
    setSearchString(value);
    setPaginationMode("search")
  }

  useEffect(() => {
    dispatch(getAllVehicles(1, PageSize, "", debouncedSearch));
  }, [browserLocation, debouncedSearch])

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

  // useEffect(() => {
  //   dispatch(getAllVehicles(1, PageSize, "", ""));
  // }, [browserLocation]);

  useEffect(() => {
    let repeatedTempCreatedBy = [];
    let tempCreatedBy = [];
    SetCurrentPageVehicles(page);
    dispatch(handleShowLoader(false));
    allVehicle?.results?.forEach((data) => {
      if (repeatedTempCreatedBy.indexOf(data?.created_by?.username) === -1) {
        repeatedTempCreatedBy.push(data?.created_by?.username);
        tempCreatedBy.push({
          id: data?.created_by?.id,
          name: data?.created_by?.username,
        });
      }
    });
    if (CreatedByFilter.length === 0) {
      setVehicleCreatedByFilter(tempCreatedBy);
    }
    dispatch(handleShowLoader(false));
  }, [allVehicle, CreatedByFilter]);

  const applyFilter = (event) => {
    dispatch(handleShowLoader(true));
    setPaginationMode("filter");
    let tempCustomers = [];
    CustomersFilter &&
      CustomersFilter?.map((data) => tempCustomers.push(data.id));
    let tempCities = [];
    FilterVehicleCity &&
      FilterVehicleCity?.map((data) => tempCities.push(data.id));
    let queryString = "";
    if (FilterVehicleStatus !== "") {
      queryString += '&status=' + FilterVehicleStatus;
    }
    if (tempCities.length > 0) {
      queryString += '&link_city=' + tempCities.join(",");
    }
    if (CreatedByFilter !== "") {
      queryString += '&created_by=' + CreatedByFilter;
    }
    if (tempCustomers.length > 0) {
      queryString += '&customer=' + tempCustomers.join(",");
    }
    setQueryString(queryString)
    dispatch(getAllVehicles(1, PageSize, queryString));
    setShowFilterModal1(false);
  };

  const hanldePageChange = (page) => {
    dispatch(handleShowLoader(true));
    if (page !== CurrentPageVehicles) {
      SetCurrentPageVehicles(page)
      if (paginationMode === "search") {
        dispatch(getAllVehicles(page, PageSize, "", searchString));
        return
      }
      if (paginationMode === "filter") {
        dispatch(getAllVehicles(page, PageSize, queryString, ""));
        return
      }
      dispatch(getAllVehicles(page, PageSize));
    }
  }

  return (
    <LayoutContainer>
      <div className="dashboard-view">
        {isLoading ? (
          <div className="loader-box">
            <div className="loader"></div>
          </div>
        ) : null}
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
              >
                <Modal.Header closeButton>
                  <Modal.Title>
                    {ActionType === "view"
                      ? "View"
                      : ActionType === "add"
                        ? "Add New"
                        : "Edit"}{" "}
                    Vehicle
                  </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Form>
                    <Row>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Vehicle Name<span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Control
                            type="name"
                            placeholder=""
                            value={VehicleName}
                            onChange={(e) => setVehicleName(e.target.value)}
                            readOnly={ActionType === "view"}
                          />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Type <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Select
                            value={VehicleType}
                            onChange={(e) => setVehicleType(e.target.value)}
                            disabled={ActionType === "view"}
                          >
                            <option>Select Type</option>
                            {allVehicleType.length > 0 &&
                              allVehicleType?.map((cityData) => {
                                return (
                                  <>
                                    <option value={cityData.id}>
                                      {cityData.name}
                                    </option>
                                  </>
                                );
                              })}
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            License Plate{" "}
                            <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Control
                            type="name"
                            placeholder=""
                            value={LicensePlate}
                            onChange={(e) => setLicensePlate(e.target.value)}
                            readOnly={ActionType === "view"}
                          />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Vehicle Identification Number (VIN)
                            <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Control
                            type="name"
                            placeholder=""
                            value={VehicleIdentiNumber}
                            onChange={(e) =>
                              setVehicleIdentiNumber(e.target.value)
                            }
                            readOnly={ActionType === "view"}
                          />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>Link City</Form.Label>
                          <CustomMultiSelect
                            options={allCity?.results}
                            displayValue="name"
                            selectedValues={VehicleCity}
                            onSelect={(data) => setVehicleCity(data)}
                            onRemove={(data) => setVehicleCity(data)}
                            // disablePreSelectedValues={ActionType === "view"}
                            disable={ActionType === "view"}
                          />
                          <div className="position-relative">
                            <button className="add-location-icon">
                              <img src={addLocation} className alt="" />
                            </button>
                          </div>
                        </Form.Group>
                      </Col>
                      {CheckIsItAccessible("assignCustomer", "zone_group") && (
                        <>
                          <Col lg={6}>
                            <Form.Group className="mb-3" controlId="">
                              <Form.Label>
                                Assign to Customer{" "}
                                <span className="require-star">*</span>{" "}
                              </Form.Label>
                              <CustomMultiSelect
                                options={CustomerOptions}
                                ref={addAssignCustomerRef}
                                displayValue="name"
                                selectedValues={VehicleCustomer}
                                onSelect={(data) => setVehicleCustomer(data)}
                                onRemove={(data) => setVehicleCustomer(data)}
                                // disablePreSelectedValues={ActionType === "view"}
                                disable={ActionType === "view"}
                              />
                              <div className="position-relative">
                                <button className="add-location-icon">
                                  <img
                                    src={addLocation}
                                    className
                                    alt="addLocation"
                                  />
                                </button>
                              </div>
                            </Form.Group>
                          </Col>
                        </>
                      )}
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>Status</Form.Label>
                          <Form.Select
                            onChange={(e) => setVehicleStatus(e.target.value)}
                            value={VehicleStatus}
                            disabled={ActionType === "view"}
                          >
                            <option value="">Select status</option>
                            <option value="Online">Online</option>
                            <option value="Offline">Offline</option>
                            <option value="Working">Working</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>Link Object</Form.Label>
                          <CustomMultiSelect
                            options={ObjectOptions}
                            displayValue="name"
                            selectedValues={VehicleObject}
                            onSelect={(data) => setVehicleObject(data)}
                            onRemove={(data) => setVehicleObject(data)}
                            disable={ActionType === "view"}
                          />
                          <div className="position-relative">
                            {" "}
                            <button className="add-location-icon">
                              {" "}
                              <img src={addLocation} className alt="" />{" "}
                            </button>{" "}
                          </div>
                        </Form.Group>
                      </Col>

                      <div className="custom-input-box">
                        <Row>
                          <Col lg={6}>
                            <Form.Group className="mb-3" controlId="">
                              <Form.Label>Link Location Type </Form.Label>
                              <CustomMultiSelect
                                options={allLocationType?.results}
                                displayValue="name"
                                selectedValues={VehicleLocationType}
                                onSelect={(data) =>
                                  setVehicleLocationType(data)
                                }
                                onRemove={(data) =>
                                  setVehicleLocationType(data)
                                }
                                // disablePreSelectedValues={ActionType === "view"}
                                disable={ActionType === "view"}
                              />
                              <div className="position-relative">
                                {" "}
                                <button className="add-location-icon">
                                  {" "}
                                  <img
                                    src={addLocation}
                                    className
                                    alt=""
                                  />{" "}
                                </button>{" "}
                              </div>
                            </Form.Group>
                          </Col>
                          <Col lg={6}>
                            <Form.Group className="mb-3" controlId="">
                              <Form.Label>Link Location </Form.Label>
                              <CustomMultiSelect
                                options={allLocation?.results}
                                displayValue="name"
                                selectedValues={VehicleLocation}
                                onSelect={(data) => setVehicleLocation(data)}
                                onRemove={(data) => setVehicleLocation(data)}
                                // disablePreSelectedValues={ActionType === "view"}
                                disable={ActionType === "view"}
                              />
                              <div className="position-relative">
                                {" "}
                                <button className="add-location-icon">
                                  {" "}
                                  <img
                                    src={addLocation}
                                    className
                                    alt=""
                                  />{" "}
                                </button>{" "}
                              </div>
                            </Form.Group>
                          </Col>
                          <Col lg={6}>
                            <Form.Group className="mb-3" controlId="">
                              <Form.Label>Link Zone</Form.Label>
                              <CustomMultiSelect
                                options={allZone?.results}
                                displayValue="name"
                                selectedValues={VehicleZone}
                                onSelect={(data) => setVehicleZone(data)}
                                onRemove={(data) => setVehicleZone(data)}
                                // disablePreSelectedValues={ActionType === "view"}
                                disable={ActionType === "view"}
                              />
                              <div className="position-relative">
                                {" "}
                                <button className="add-location-icon">
                                  {" "}
                                  <img
                                    src={addLocation}
                                    className
                                    alt=""
                                  />{" "}
                                </button>{" "}
                              </div>
                            </Form.Group>
                          </Col>
                        </Row>
                      </div>
                      <Row>
                        <Col lg={6}>
                          <div className="working-schedule-text mt-3">
                            <p>Driver Information</p>
                          </div>
                          <Form.Group className="mb-3 custom-select" controlId="">
                            <Form.Label>Select Driver</Form.Label>
                            <Form.Select>
                              <option value="">Select status</option>
                              <option value="Online">Online</option>
                              <option value="Offline">Offline</option>
                              <option value="Working">Working</option>
                            </Form.Select>
                          </Form.Group>
                          <Link className="mb-3 d-block model-link">+add new driver</Link>
                        </Col>
                      </Row>
                      <Row className="mb-3">
                        <Col lg={6}>
                          <div className="working-schedule-text mt-3">
                            <p>Schedule - Working Days/ Hours</p>
                          </div>
                        </Col>
                        <Col lg={6}>
                          <Form.Group
                            className="mb-3 
                          "
                            controlId=""
                          >
                            <Form.Select
                              className="custom-select"
                              disabled={ActionType === "view"}
                              value={SelectedSchedule}
                              onChange={(e) => handleSelectedSchedule(e)}
                            >
                              <option>Select schedule</option>
                              {allVehicle?.results?.map(
                                (singleVehicle) =>
                                  singleVehicle.schedule_name !== "" && (
                                    <option value={singleVehicle.id}>
                                      {singleVehicle.schedule_name}
                                    </option>
                                  )
                              )}
                            </Form.Select>
                          </Form.Group>
                        </Col>
                      </Row>

                      <Row>
                        <Col lg={12}>
                          <div className="schedule-sheet">
                            <Row>
                              <Col lg={3}>
                                <h5 className="schedule-sheet-title">
                                  Working Day
                                </h5>
                              </Col>
                              <Col lg={9}>
                                <h5 className="schedule-sheet-title">
                                  Working Hours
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
                                            <Form.Label>From</Form.Label>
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
                                                val?.working_hours?.[0]?.from
                                              }
                                              readOnly={ActionType === "view"}
                                            />
                                          </Form.Group>
                                          <Form.Group>
                                            <Form.Label>To</Form.Label>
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
                                                val?.working_hours?.[0]?.to
                                              }
                                              readOnly={ActionType === "view"}
                                            />
                                          </Form.Group>
                                          {val.split ? (
                                            <>
                                              <Form.Group controlId="">
                                                <Form.Label>From</Form.Label>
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
                                                      ?.from
                                                  }
                                                  readOnly={
                                                    ActionType === "view"
                                                  }
                                                />
                                              </Form.Group>
                                              <Form.Group>
                                                <Form.Label>To</Form.Label>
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
                                                    val?.working_hours?.[1]?.to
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
                                                Split Services{" "}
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
                                    <h6>Your Selection :</h6>
                                    {Object.entries(AddVehicleWorkingHours).map(
                                      ([key, val]) => {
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
                                      }
                                    )}
                                    <div className="working-schedule-bottom">
                                      <Button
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
                                      </Button>

                                      <Form.Group
                                        className="working-schedule-name"
                                        controlId=""
                                      >
                                        <Form.Control
                                          className="custom-input"
                                          type="text"
                                          placeholder="Name here"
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
                    </Row>
                  </Form>
                </Modal.Body>
                <Modal.Footer>
                  <div className="model-footer-left">
                    <Button
                      className="btn-null"
                      variant=""
                      onClick={handleClose}
                    >
                      Cancel
                    </Button>
                  </div>
                  <div className="model-footer-right">
                    {(ActionType === "edit" || ActionType === "view") &&
                      CheckIsItAccessible("delete", "vehicle") ? (
                      <Button
                        className="btn-outline"
                        variant=""
                        onClick={() => handleDeleteVehicle(ActionId)}
                      >
                        Delete
                      </Button>
                    ) : (
                      ""
                    )}
                    {ActionType === "add" ? (
                      <Button
                        className="btn-outline"
                        variant=""
                        onClick={() => handleSaveVehicle("save&add")}
                      >
                        Save & Add Another
                      </Button>
                    ) : (
                      ""
                    )}
                    {ActionType === "add" || ActionType === "edit" ? (
                      <Button
                        className="btn-fill"
                        variant=""
                        onClick={() => {
                          if (ActionType === "edit") {
                            handleUpdateVehicle();
                          } else {
                            handleSaveVehicle("save");
                          }
                        }}
                      >
                        Save
                      </Button>
                    ) : (
                      ""
                    )}
                    {ActionType === "view" &&
                      CheckIsItAccessible("edit", "vehicle") && (
                        <Button
                          className="btn-fill"
                          variant=""
                          onClick={() => {
                            handleViewEditAction("edit", ActionId);
                          }}
                        >
                          Edit
                        </Button>
                      )}
                  </div>
                </Modal.Footer>
              </Modal>
            </Col>
          </Row>
          <Row>
            <Col lg={12}>
              <div className="dashboard-table-box">
                <div className="table-top">
                  <div className="table-top-left">
                    <Form.Group
                      className="search-box"
                      controlId="formBasicEmail"
                    >
                      <BiSearch />
                      <Form.Control type="search" placeholder="Search" value={searchString} onChange={(e) => handleSearch(e.target.value)} />
                    </Form.Group>

                    <div className="filter-box">
                      <Button
                        variant=""
                        className="btn btn-filter"
                        onClick={() => { setShowFilterModal1(!false); dispatch(getAllCustomers()); dispatch(getAllCities()); }}
                      >
                        <HiFilter /> Filter
                      </Button>
                      {showFilterModal1 === true ? (
                        <div
                          className="filter-model filter-model-detail"
                          show={showFilterModal1}
                        >
                          <div className="filter-header">
                            <h3>Filter Options</h3>
                          </div>
                          <div className="filter-body filterScroll">
                            <Row>
                              <Col lg={12}>
                                <Form.Label>Customer(s)</Form.Label>
                                <CustomMultiSelect
                                  options={CustomersOptions}
                                  displayValue="name"
                                  selectedValues={CustomersFilter}
                                  onSelect={(data) => setCustomersFilter(data)}
                                  onRemove={(data) => setCustomersFilter(data)}
                                />
                                <div className="position-relative">
                                  {" "}
                                  <button className="add-location-icon">
                                    {" "}
                                    <img
                                      src={addLocation}
                                      className
                                      alt=""
                                    />{" "}
                                  </button>{" "}
                                </div>
                              </Col>
                              <Col lg={12}>
                                <Form.Label>Cities</Form.Label>
                                <CustomMultiSelect
                                  options={allCity?.results}
                                  displayValue="name"
                                  selectedValues={FilterVehicleCity}
                                  onSelect={(data) => setFilterVehicleCity(data)}
                                  onRemove={(data) => setFilterVehicleCity(data)}
                                />
                                <div className="position-relative">
                                  <button className="add-location-icon">
                                    <img src={addLocation} className alt="" />
                                  </button>
                                </div>
                              </Col>
                              <Col lg={12}>
                                <Form.Label>Status</Form.Label>
                                <Form.Select
                                  onChange={(e) => setFilterVehicleStatus(e.target.value)}
                                  defaultValue={FilterVehicleStatus}
                                  value={FilterVehicleStatus}
                                >
                                  <option value="">Select status</option>
                                  <option value="Online">Online</option>
                                  <option value="Offline">Offline</option>
                                  <option value="Working">Working</option>
                                </Form.Select>
                              </Col>
                              <Col lg={12}>
                                <Form.Label>Created By</Form.Label>
                                <Form.Select
                                  aria-label="Default select example"
                                  defaultValue={CreatedByFilter}
                                  onChange={(e) =>
                                    setCreatedByFilter(e.target.value)
                                  }
                                >
                                  <option value="">Select Created By</option>
                                  {VehicleCreatedByFilter?.results?.map((data) => (
                                    <option value={data?.created_by?.id}>
                                      {data?.created_by?.email}
                                    </option>
                                  ))}
                                </Form.Select>
                              </Col>
                            </Row>
                          </div>
                          <div className="filter-footer modal-footer">
                            <div className="model-footer-left"></div>
                            <div className="model-footer-right">
                              <button
                                type="button"
                                class="btn-null btn"
                                onClick={() => setShowFilterModal1(false)}
                              >
                                Cancel
                              </button>
                              <button type="button" class="btn-fill btn" onClick={() => applyFilter()}>
                                Apply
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
                          <span>{CheckboxListCount}</span> Selected
                        </div>
                        {CheckIsItAccessible("delete", "vehicle") && (
                          <Button
                            className="btn-delete"
                            variant=""
                            onClick={() => setShowMultipleDeleteModal(true)}
                          >
                            Delete Selected
                          </Button>
                        )}
                      </div>
                    ) : (
                      <>
                        {CheckIsItAccessible("add", "vehicle") && (
                          <>
                            {CheckIsItAccessible("add", "vehicle") && (
                              <>
                                <Button
                                  variant=""
                                  className="btn invite-user-btn"
                                >
                                  <img src={ImportCSV} alt="" /> Import from CSV
                                </Button>
                                <Button
                                  variant=""
                                  className="btn btn-fill"
                                  onClick={handleAddVehicle}
                                >
                                  <MdOutlineAdd /> Add Vehicle
                                </Button>
                              </>
                            )}
                          </>
                        )}
                      </>
                    )}
                  </div>
                </div>
                <div className="dashboard-table vehicles-list-table">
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
                        <th>Name</th>
                        <th>Type</th>
                        <th>Working Shift</th>
                        {CheckIsItAccessible("assignCustomer", "vehicle") && (<th>Customer</th>)}
                        {/* <th>Driver</th> */}
                        <th>CREATED BY</th>
                        <th>CREATED AT</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {allVehicle?.results?.length > 0 && allVehicle?.results?.map((data, index) => {
                        return (
                          <>
                            <tr>
                              <td>
                                <Form.Check
                                  className="table-check-box"
                                  aria-label="option 1"
                                  onChange={(e) =>
                                    handleSingleChecked(e, data.id)
                                  }
                                  checked={CheckboxList[data.id]}
                                />
                              </td>
                              <td>
                                <p className="name-key">{data.vehicle_name}</p>
                              </td>
                              <td>{data?.vehicle_type?.name}</td>
                              <td>
                                {data.schedule &&
                                  Object.entries(data.schedule).length > 0 ? (
                                  <div className="tableBadge">
                                    <Badge
                                      className="tableBadge-schedule"
                                      bg=""
                                      onClick={() => schedule(data.id)}
                                      // onMouseLeave={() => setShowText(false)}
                                      style={{ cursor: "pointer" }}
                                    >
                                      See Schedule
                                    </Badge>
                                    {showText && ScheduleDataId === data.id ? (
                                      <div className="schedule-box">
                                        <ul>
                                          {data.schedule &&
                                            Object.entries(data.schedule).map(
                                              ([key, val]) => {
                                                return (
                                                  <li>
                                                    {key} :{" "}
                                                    {val.working_hours.map(
                                                      (hours) => (
                                                        <>
                                                          <span>
                                                            {hours.from}-
                                                            {hours.to}
                                                          </span>
                                                          {val.split ? (
                                                            <br />
                                                          ) : (
                                                            ""
                                                          )}
                                                        </>
                                                      )
                                                    )}
                                                  </li>
                                                );
                                              }
                                            )}
                                        </ul>
                                      </div>
                                    ) : null}
                                  </div>
                                ) : (
                                  ""
                                )}
                              </td>
                              {CheckIsItAccessible("assignCustomer", "vehicle") && (
                                <td>
                                  {data.customer.map((custData) => (
                                    <div className="customer-detail">
                                      <p>{custData?.name}</p>
                                    </div>
                                  ))}
                                </td>)}
                              <td>{data?.created_by?.email}</td>
                              <td>
                                <p className="date-data">
                                  {moment(data.updatedAt).format(
                                    "DD-MM-YYYY hh:mm:ss"
                                  )}
                                </p>
                              </td>
                              <td>
                                <Dropdown className="action-dropdown">
                                  <Dropdown.Toggle
                                    variant=""
                                    id="dropdown-basic"
                                  >
                                    {" "}
                                    Action{" "}
                                  </Dropdown.Toggle>
                                  <Dropdown.Menu>
                                    {CheckIsItAccessible("view", "vehicle") && (
                                      <Dropdown.Item
                                        href="#"
                                        onClick={() =>
                                          handleViewEditAction("view", data.id)
                                        }
                                      >
                                        View{" "}
                                      </Dropdown.Item>
                                    )}
                                    {CheckIsItAccessible("edit", "vehicle") && (
                                      <Dropdown.Item
                                        href="#"
                                        onClick={() =>
                                          handleViewEditAction("edit", data.id)
                                        }
                                      >
                                        Edit
                                      </Dropdown.Item>
                                    )}
                                    {CheckIsItAccessible(
                                      "delete",
                                      "vehicle"
                                    ) && (
                                        <Dropdown.Item
                                          href="#"
                                          onClick={() =>
                                            handleDeleteVehicle(data.id)
                                          }
                                        >
                                          Delete{" "}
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
                        currentPage={CurrentPageVehicles}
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

          {/* Delete Single Vehicle Modal */}
          <Modal
            className="delete-location"
            show={showDeleteModal}
            onHide={deleteModalHandleClose}
          >
            <Modal.Header closeButton>
              <Modal.Title>Delete Vehicle</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              Are you sure you want to delete this Vehicle?
            </Modal.Body>
            <Modal.Footer>
              <Button
                variant=""
                className="btn-null"
                onClick={deleteModalHandleClose}
              >
                {" "}
                Cancel
              </Button>
              <Button
                variant=""
                className="delete"
                onClick={() => deleteVehicle(ActionId)}
              >
                {" "}
                Delete{" "}
              </Button>
            </Modal.Footer>
          </Modal>
          {/* Delete Multiple Vehicle Modal */}
          <Modal
            className="delete-location"
            show={ShowMultipleDeleteModal}
            onHide={handleMultipleDeleteModalClose}
          >
            <Modal.Header closeButton>
              {" "}
              <Modal.Title>Delete Vehicles</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              {" "}
              Are you sure you want to delete all selected Vehicles?
            </Modal.Body>
            <Modal.Footer>
              <Button
                variant=""
                className="btn-null"
                onClick={handleMultipleDeleteModalClose}
              >
                Cancel
              </Button>
              <Button
                variant=""
                className="delete"
                onClick={deleteSelectedVehicle}
              >
                Delete{" "}
              </Button>
            </Modal.Footer>
          </Modal>
        </Container>
      </div>
      <ToastContainer />
    </LayoutContainer>
  );
}

export default Vehicles;
