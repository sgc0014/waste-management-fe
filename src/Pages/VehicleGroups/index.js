import React, { useEffect, useState, useMemo, useRef } from "react";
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

import FloatingLabel from "react-bootstrap/FloatingLabel";
import { DataTable } from "../../Components";
import { useDispatch, useSelector } from "react-redux";
import Header from "../../Components/Header";
import { CheckIsItAccessible } from "../../Helper.js";
import closeIcon from "../../assets/images/close.svg";
import { IoNotificationsSharp } from "react-icons/io5";
import { MdOutlineAdd } from "react-icons/md";
import { RiBarChartLine } from "react-icons/ri";
import { BiSearch } from "react-icons/bi";
import { AiOutlineSetting } from "react-icons/ai";
import { RiDeleteBin6Line } from "react-icons/ri";
import { HiFilter } from "react-icons/hi";
import { FiChevronRight } from "react-icons/fi";
import { MdChevronLeft } from "react-icons/md";
import { Multiselect } from "multiselect-react-dropdown";
import addLocation from "../../assets/images/add_location.svg";
import LocationClose from "../../assets/images/close.svg";
import { getAllVehicleGroups, getAllVehicles, AddVehicleGroup, setInitialVal, getSingleVehicleGroup, updateSingleVehicleGroup, deleteSingleVehicleGroup, deleteSelectedVehicleGroups } from "../../Redux/Action/fleetAction.js";
import { getAllCities } from "../../Redux/Action/cityAction.js";
import { ToastContainer, toast } from "react-toastify";
import CustomPagination from "../../CustomPagination";
import "../../Css/VehicleGroups.css";
import {
  getAllCustomers,
} from "../../Redux/Action/userAction.js";
import { getAllObjects } from "../../Redux/Action/objectAction.js";
import {
  getLocationTypesList,
  getLocationDetail,
  getLocationGroupsList,
} from "../../Redux/Action/locationAction.js";
import {
  getZoneList,
  getZoneGroupList,
} from "../../Redux/Action/zoneAction.js";

let PageSize = 10;

function VehicleGroups(props) {
  const dispatch = useDispatch();
  const customerRef = React.useRef(null);
  const { allCity } = useSelector((state) => state.cityReducer);
  const { allCustomer } = useSelector(
    (state) => state.userReducer
  );
  const { allObject } = useSelector((state) => state.objectReducer);
  const { allLocation, allLocationGroup, allLocationType } = useSelector(
    (state) => state.locationReducer
  );
  const { allZone, allZoneGroups } = useSelector((state) => state.zoneReducer);
  const { show, handleClose, handleShow } = props;
  const { allVehicleGroup, allVehicle, successAddedVehicleGroup, singleVehicleGroup, successUpdatedVehicleGroup, deletedSingleVehicleGroup, deletedSelectedVehicleGroup } = useSelector((state) => state.fleetReducer);
  const [showDeleteModal, deleteModaSetShow] = useState(false);
  const [viewVehicleShow, setViewShow] = useState(false);
  const [CurrentPageVehicles, SetCurrentPageVehicles] = useState(1);
  const [showText, setShowText] = useState(false);
  const [Vehicles, setVehicles] = useState([]);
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
  const [ScheduleDataId, setScheduleDataId] = useState("");
  const [ButtonType, setButtonType] = useState("");
  const [ActionType, setActionType] = useState("");
  const [ActionId, setActionId] = useState("");
  const [CheckboxListCount, setCheckboxListCount] = useState(0);
  const [CheckboxList, setCheckboxList] = useState([]);
  const [buttonVisible, setbuttonVisible] = useState(false);
  const [ShowMultipleDeleteModal, setShowMultipleDeleteModal] = useState(false);
  const [SelectedSchedule, setSelectedSchedule] = useState("");
  const scheValue = {
    Sunday: {
      split: false,
      Checked: false,
      working_hours: [],
    },
    Monday: {
      split: false,
      Checked: false,
      working_hours: [],
    },
    Tuesday: {
      split: false,
      Checked: false,
      working_hours: [],
    },
    Wednesday: {
      split: false,
      Checked: false,
      working_hours: [],
    },
    Thursday: {
      split: false,
      Checked: false,
      working_hours: [],
    },
    Friday: {
      split: false,
      Checked: false,
      working_hours: [],
    },
    Saturday: {
      split: false,
      Checked: false,
      working_hours: [],
    },
  };
  const DefaultscheValue = {
    Sunday: {
      split: false,
      Checked: false,
      working_hours: [],
    },
    Monday: {
      split: false,
      Checked: false,
      working_hours: [],
    },
    Tuesday: {
      split: false,
      Checked: false,
      working_hours: [],
    },
    Wednesday: {
      split: false,
      Checked: false,
      working_hours: [],
    },
    Thursday: {
      split: false,
      Checked: false,
      working_hours: [],
    },
    Friday: {
      split: false,
      Checked: false,
      working_hours: [],
    },
    Saturday: {
      split: false,
      Checked: false,
      working_hours: [],
    },
  };
  const [AddVehicleWorkingHours, setAddVehicleWorkingHours] = useState(scheValue);
  const [VehicleObject, setVehicleObject] = useState([]);

  const deleteModalHandleClose = () => deleteModaSetShow(false);
  const deleteModalhandleShow = () => deleteModaSetShow(true);
  const viewVehicleHandleClose = () => setViewShow(false);
  const viewVehicleHandleShow = () => setViewShow(true);
  const handleMultipleDeleteModalClose = () =>
    setShowMultipleDeleteModal(false);
  const schedule = (id) => {
    setShowText(!showText);
    setScheduleDataId(id);
  };

  useEffect(() => {
    dispatch(getAllVehicleGroups());
  }, []);

  useEffect(() => {
    let temp = [];
    allVehicle?.results?.map((data) => {
      temp.push({ id: data.id, name: data.vehicle_name });
    });
    setVehicles(temp);
  }, [allVehicle]);

  const handleRemoveGroupedVehicle = (id) => {
    setSelectedVehicle((locationTypeGroupLocation) =>
      locationTypeGroupLocation.filter((locationGroupLoc) => {
        return locationGroupLoc.id !== id;
      })
    );
  };

  /* start store time state */
  const handleTimeVal = (day, type, key, val) => {
    let workigHoursVal0 = { from: "", to: "" };
    if (type == "from") {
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
    } else if (type == "to") {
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
    if (type == "split") {
      AddVehicleWorkingHours[day].split = true;
      setAddVehicleWorkingHours({ ...AddVehicleWorkingHours });
    } else {
      AddVehicleWorkingHours[day].split = false;
      setAddVehicleWorkingHours({ ...AddVehicleWorkingHours });
    }
  };
  /* end working hours */

  const handleAddVehicleGroup = () => {
    setActionType('add');
    handleShow();
    dispatch(getAllVehicles());
    dispatch(getAllCities());
    dispatch(getAllCustomers());
    dispatch(getAllObjects());
    dispatch(getLocationTypesList());
    dispatch(getLocationDetail());
    dispatch(getZoneList());
    setVehicleGroupName("");
    setVehicleZone([]);
    setVehicleLocation([]);
    setVehicleLocationType([]);
    setVehicleObject([]);
    setVehicleStatus("");
    setVehicleCustomer([]);
    setVehicleCity("");
    setScheduleName("");
    setAddVehicleWorkingHours(DefaultscheValue);
    setSelectedVehicle([]);
  }

  const handleSaveVehicleGroup = (buttonType) => {
    setButtonType(buttonType);
    let requiredCheck = false;
    if (VehicleGroupName === "") {
      toast.error("Please enter vehicle group name");
      requiredCheck = true;
    }
    if (SelectedVehicle.length == 0) {
      toast.error("Please select vehicles");
      requiredCheck = true;
    }
    if (VehicleCustomer === "") {
      toast.error("Please select customer");
      requiredCheck = true;
    }
    if (requiredCheck) {
      return false;
    }
    let tempCities = [];
    let tempCustomers = [];
    let tempZones = [];
    let tempLocation = [];
    let tempLocationType = [];
    let tempObject = [];
    // VehicleCity && VehicleCity?.map((data) => tempCities.push(data.id));
    VehicleCustomer &&
      VehicleCustomer?.map((data) => tempCustomers.push(data.id));
    VehicleZone && VehicleZone?.map((data) => tempZones.push(data.id));
    let tempVehicles = [];
    SelectedVehicle &&
      SelectedVehicle?.map((data) => tempVehicles.push(data.id));
    // VehicleLocationType &&
    //   VehicleLocationType?.map((data) => tempLocationType.push(data.id));
    // VehicleLocation &&
    //   VehicleLocation?.map((data) => tempLocation.push(data.id));
    VehicleObject &&
      VehicleObject?.map((data) => tempObject.push(data.id));

    var scheduleData = {};
    Object.entries(AddVehicleWorkingHours).map(([key, val]) => {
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
      link_city: VehicleCity,
      customer: tempCustomers,
      inherit_schedule: false,
      link_zone: tempZones,
      link_location_type: VehicleLocationType,
      link_location: VehicleLocation,
      link_object: tempObject,
    };
    dispatch(AddVehicleGroup(vehicleData));
  };

  useEffect(() => {
    if (successAddedVehicleGroup?.status === 201) {
      toast.success("Vehicle group created successfully");
      dispatch(getAllVehicleGroups());
      dispatch(setInitialVal());
      clearAllCheckbox();
      if (ButtonType == "save") {
        handleClose();
      } else {
        setVehicleGroupName("");
        setVehicleZone([]);
        setVehicleLocation([]);
        setVehicleLocationType([]);
        setVehicleObject([]);
        setVehicleStatus("");
        setVehicleCustomer([]);
        setVehicleCity("");
        // setScheduleDataId("");
        // setVehicleIdentiNumber("");
        setScheduleName("");
        setAddVehicleWorkingHours(DefaultscheValue);
        setSelectedVehicle([]);
      }
    } else if (successAddedVehicleGroup?.status === 409) {
      toast.error(successAddedVehicleGroup.data);
      dispatch(setInitialVal());
    } else if (successAddedVehicleGroup?.status === 403) {
      toast.error(successAddedVehicleGroup.data);
    }
  }, [successAddedVehicleGroup]);

  const handleUpdateVehicleGroup = () => {
    let requiredCheck = false;
    if (VehicleGroupName === "") {
      toast.error("Please enter vehicle group name");
      requiredCheck = true;
    }
    if (SelectedVehicle.length == 0) {
      toast.error("Please select vehicles");
      requiredCheck = true;
    }
    if (VehicleCustomer === "") {
      toast.error("Please select customer");
      requiredCheck = true;
    }
    if (requiredCheck) {
      return false;
    }
    let tempCities = [];
    let tempCustomers = [];
    let tempZones = [];
    let tempLocation = [];
    let tempLocationType = [];
    let tempObject = [];
    // VehicleCity && VehicleCity?.map((data) => tempCities.push(data.id));
    VehicleCustomer &&
      VehicleCustomer?.map((data) => tempCustomers.push(data.id));
    VehicleZone && VehicleZone?.map((data) => tempZones.push(data.id));
    let tempVehicles = [];
    SelectedVehicle &&
      SelectedVehicle?.map((data) => tempVehicles.push(data.id));
    // VehicleLocationType &&
    //   VehicleLocationType?.map((data) => tempLocationType.push(data.id));
    // VehicleLocation &&
    //   VehicleLocation?.map((data) => tempLocation.push(data.id));
    VehicleObject &&
      VehicleObject?.map((data) => tempObject.push(data.id));

    var scheduleData = {};
    Object.entries(AddVehicleWorkingHours).map(([key, val]) => {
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
      link_city: VehicleCity,
      customer: tempCustomers,
      inherit_schedule: false,
      link_zone: tempZones,
      link_location_type: VehicleLocationType,
      link_location: VehicleLocation,
      link_object: tempObject,
    };
    dispatch(updateSingleVehicleGroup(vehicleData, ActionId));
  };

  useEffect(() => {
    if (successUpdatedVehicleGroup === 200) {
      toast.success("Vehicle group updated successfully");
      dispatch(getAllVehicleGroups());
      dispatch(setInitialVal());
      clearAllCheckbox();
      handleClose();
    }
  }, [successUpdatedVehicleGroup]);

  useEffect(() => {
    var tempCustomers = [];
    allCustomer?.results?.map((custData) => {
      tempCustomers.push({ id: custData.id, name: custData.customer_name });
    });
    setCustomerOptions([...tempCustomers]);
  }, [allCustomer]);

  useEffect(() => {
    var tempObjects = [];
    allObject?.results?.map((custData) => {
      tempObjects.push({ id: custData.id, name: custData.name });
    });
    setObjectOptions([...tempObjects]);
  }, [allObject]);

  /* start working hours checkbox */
  const handleWorkingHoursChange = (e, type) => {
    if (type == "all") {
      setCheckedAll(e.target.checked);
      Object.entries(AddVehicleWorkingHours).map(([key, val]) => {
        AddVehicleWorkingHours[key].Checked = e.target.checked;
      });
    } else {
      setCheckedAll(false);
      AddVehicleWorkingHours[type].Checked = e.target.checked;
    }
    let countChecked = 0;
    Object.entries(AddVehicleWorkingHours).map(([key, val]) => {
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

  const handleEditViewAction = (type, id) => {
    setActionId(id);
    setActionType(type);
    handleShow();
    dispatch(getSingleVehicleGroup(id));
    dispatch(getAllVehicles());
    dispatch(getAllCities());
    dispatch(getAllCustomers());
    dispatch(getAllObjects());
    dispatch(getLocationTypesList());
    dispatch(getLocationDetail());
    dispatch(getZoneList());
  }

  const handleDeleteAction = (id) => {
    setActionId(id);
    deleteModalhandleShow();
  }

  useEffect(() => {
    if (singleVehicleGroup) {
      setVehicleCity(singleVehicleGroup?.link_city?.id);
      let tempVehicles = [];
      singleVehicleGroup?.vehicles &&
        singleVehicleGroup?.vehicles.map((vehicledata) => {
          allVehicle?.results?.map((data) => {
            if (data.id == vehicledata.id) {
              tempVehicles.push({
                id: data.id,
                name: data.vehicle_name,
              });
            }
          });
        });
      setSelectedVehicle([...tempVehicles]);
      setVehicleGroupName(singleVehicleGroup?.vehicle_group_name);
      let tempzone = [];
      singleVehicleGroup?.link_zone &&
        singleVehicleGroup?.link_zone.map((zonedata) => {
          allZone?.results?.map((data) => {
            if (data.id == zonedata.id) {
              tempzone.push({
                id: data.id,
                name: data.name,
              });
            }
          });
        });
      setVehicleZone([...tempzone]);
      let tempobject = [];
      singleVehicleGroup?.link_object &&
        singleVehicleGroup?.link_object.map((objectdata) => {
          allObject?.results?.map((data) => {
            if (data.id == objectdata.id) {
              tempobject.push({
                id: data.id,
                name: data.name,
              });
            }
          });
        });
      setVehicleObject([...tempobject]);
      setVehicleLocation(singleVehicleGroup?.link_location?.id);
      setVehicleLocationType(singleVehicleGroup?.link_location_type?.id);
      setVehicleStatus(singleVehicleGroup.status);
      let tempcustomer = [];
      singleVehicleGroup?.customer &&
        singleVehicleGroup?.customer.map((cusdata) => {
          allCustomer?.results?.map((data) => {
            if (data.id == cusdata.id) {
              tempcustomer.push({
                id: data.id,
                name: data.customer_name,
              });
            }
          });
        });
      setVehicleCustomer([...tempcustomer]);
      if (tempcustomer.length == 0) {
        customerRef?.current?.resetSelectedValues();
      }
      setScheduleName(singleVehicleGroup.schedule_name);
      var scheduleData = { ...AddVehicleWorkingHours };
      AddVehicleWorkingHours && Object.entries(AddVehicleWorkingHours).map(([key, val]) => {
        singleVehicleGroup.schedule && Object.entries(singleVehicleGroup.schedule).map(([key1, val1]) => {
          if (key == key1) {
            AddVehicleWorkingHours[key].Checked = true;
            AddVehicleWorkingHours[key].split = val1.split;
            AddVehicleWorkingHours[key].working_hours = val1.working_hours;
          }
        });
      });
      let countChecked = 0;
      Object.entries(AddVehicleWorkingHours).map(([key, val]) => {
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
    }
  }, [singleVehicleGroup, allCustomer, allVehicle, allObject, customerRef]);

  console.log("vehicle customer details ==> ", VehicleCustomer, CustomerOptions);

  /* start single delete */
  const handleSingleDelete = () => {
    dispatch(deleteSingleVehicleGroup(ActionId));
  }

  useEffect(() => {
    if (deletedSingleVehicleGroup?.status === 204) {
      toast.success("Vehicle group Deleted successfully!");
      dispatch(getAllVehicleGroups());
      dispatch(setInitialVal());
      clearAllCheckbox();
      deleteModalHandleClose()
      handleClose();
    } else {
      toast.error(deletedSingleVehicleGroup?.data)
    }
  }, [deletedSingleVehicleGroup]);

  /* start checkbox */
  const handleAllChange = (e) => {
    let newDatas = [];
    currentTableData?.map((data) => {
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
      Object.keys(CheckboxList).map((key, i) => {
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
      dispatch(getAllVehicleGroups());
      dispatch(setInitialVal());
      clearAllCheckbox();
      handleMultipleDeleteModalClose()
      handleClose();
    }
  }, [deletedSelectedVehicleGroup]);

  //END DELETE SELECTED  VEHICLE

  const handleSelectedSchedule = (e) => {
    var scheduleVal = e.target.value;
    setSelectedSchedule(e.target.value);
    allVehicleGroup?.results?.map((VehicleVal) => {
      if (VehicleVal.id == scheduleVal) {
        AddVehicleWorkingHours && Object.entries(AddVehicleWorkingHours).map(([key, val]) => {
          VehicleVal.schedule && Object.entries(VehicleVal.schedule).map(([key1, val1]) => {
            if (key == key1) {
              AddVehicleWorkingHours[key].Checked = true;
              AddVehicleWorkingHours[key].split = val1.split;
              AddVehicleWorkingHours[key].working_hours = val1.working_hours;
            }
          });
        });
        let countChecked = 0;
        Object.entries(AddVehicleWorkingHours).map(([key, val]) => {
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
  }

  const currentTableData = useMemo(() => {
    const firstPageIndex = (CurrentPageVehicles - 1) * PageSize;
    const lastPageIndex = firstPageIndex + PageSize;
    return allVehicleGroup?.results?.slice(firstPageIndex, lastPageIndex);
  }, [CurrentPageVehicles, allVehicleGroup?.results]);

  return (
    <>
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
              >
                <Modal.Header closeButton>
                  <Modal.Title>{ActionType == 'add' ? 'Add New' : (ActionType == 'edit' ? 'Edit' : 'View')} Vehicle Group</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Form>
                    <Row>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Vehicle Group Name<span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Control type="name" placeholder="Name Here" readOnly={ActionType == 'view'} value={VehicleGroupName} onChange={(e) => setVehicleGroupName(e.target.value)} />
                        </Form.Group>
                      </Col>
                      <div className="">
                        <Row>
                          {ActionType != 'view' && (
                            <Col lg={12}>
                              <Form.Group
                                className="mb-3 zone-type-created add-location-field"
                                controlId=""
                              >
                                <Form.Label>Add vehicle(s)</Form.Label>  <span className="require-star">*</span>{" "}
                                <Multiselect
                                  options={Vehicles}
                                  displayValue="name"
                                  selectedValues={SelectedVehicle}
                                  onSelect={(data) =>
                                    setSelectedVehicle(data)
                                  }
                                  onRemove={(data) =>
                                    setSelectedVehicle(data)
                                  }
                                  disable={ActionType == 'view'}
                                />
                                <div className="position-relative">
                                  <a href="#" className="add-location-icon">
                                    <img src={addLocation} className alt="" />
                                  </a>
                                </div>
                              </Form.Group>
                            </Col>)}
                          {/* <Col lg={ActionType != 'view' ? 6 : 12}>
                            <Form.Group
                              className="mb-3 zone-type-created"
                              controlId=""
                            >
                              <Form.Label>Grouped Vehicles</Form.Label>
                              <div className="grouped-locations-box">
                                {SelectedVehicle.length > 0 &&
                                  SelectedVehicle.map((locadata) => (
                                    <div className="grouped-locations-list">
                                      <h3>{locadata.name}</h3>
                                      {ActionType != 'view' && (<a
                                        href="#"
                                        className="location-list-close-icon"
                                        onClick={() =>
                                          handleRemoveGroupedVehicle(
                                            locadata.id
                                          )
                                        }
                                      >
                                        <img src={closeIcon} alt="remove" />
                                      </a>)}
                                    </div>
                                  ))}
                              </div>
                            </Form.Group>
                          </Col> */}
                        </Row>
                      </div>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Link City
                          </Form.Label>
                          {/* <Multiselect
                            options={allCity?.results}
                            displayValue="name"
                            selectedValues={VehicleCity}
                            onSelect={(data) => setVehicleCity(data)}
                            onRemove={(data) => setVehicleCity(data)}
                          // disablePreSelectedValues={ActionType == "view"}
                          // disable={ActionType == "view"}
                          /> */}
                          <Form.Select
                            onChange={(e) =>
                              setVehicleCity(e.target.value)
                            }
                            value={VehicleCity}
                            disabled={ActionType == "view"}
                          >
                            <option value="">Select City</option>
                            {allCity?.results?.map(
                              (locationData) => {
                                return (
                                  <>
                                    <option value={locationData.id}>
                                      {locationData.name}
                                    </option>
                                  </>
                                );
                              }
                            )}
                          </Form.Select>
                        </Form.Group>
                       
                      </Col>
                      {CheckIsItAccessible("assignCustomer", "zone_group") && (<>
                        <Col lg={12}>
                          <Form.Group className="mb-3" controlId="">
                            <Form.Label>
                              Assign to Customer <span className="require-star">*</span>{" "}
                            </Form.Label>
                            <Multiselect
                              options={CustomerOptions}
                              displayValue="name"
                              ref={customerRef}
                              selectedValues={VehicleCustomer}
                              onSelect={(data) => setVehicleCustomer(data)}
                              onRemove={(data) => setVehicleCustomer(data)}
                              // disablePreSelectedValues={ActionType == "view"}
                              disable={ActionType == "view"}
                            />
                             <div className="position-relative">
                                  <a href="#" className="add-location-icon">
                                    <img src={addLocation} className alt="" />
                                  </a>
                                </div>

                          </Form.Group>
                        </Col></>)}
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Status
                          </Form.Label>
                          <Form.Select onChange={(e) => setVehicleStatus(e.target.value)}
                            value={VehicleStatus}
                            disabled={ActionType == 'view'}>
                            <option>Select Status</option>
                            <option value="Online">Online</option>
                            <option value="Offline">Offline</option>
                            <option value="Working">Working</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      {CheckIsItAccessible("assignCustomer", "zone_group") && (<>
                        <Col lg={12}>
                          <Form.Group className="mb-3" controlId="">
                            <Form.Label>
                              Assign to Customer <span className="require-star">*</span>{" "}
                            </Form.Label>
                            <Multiselect
                              options={CustomerOptions}
                              displayValue="name"
                              selectedValues={VehicleCustomer}
                              onSelect={(data) => setVehicleCustomer(data)}
                              onRemove={(data) => setVehicleCustomer(data)}
                              // disablePreSelectedValues={ActionType == "view"}
                              disable={ActionType == "view"}
                            />
                            <div className="position-relative"> <a href="#" className="add-location-icon"> <img src={addLocation} className alt="" /> </a> </div>
                          </Form.Group>
                        </Col></>)}
                    
                      <Col lg={12}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Link Object
                          </Form.Label>
                          <Multiselect
                            options={ObjectOptions}
                            displayValue="name"
                            selectedValues={VehicleObject}
                            onSelect={(data) => setVehicleObject(data)}
                            onRemove={(data) => setVehicleObject(data)}
                            disable={ActionType == 'view'}
                          />
                          <div className="position-relative"> <a href="#" className="add-location-icon"> <img src={addLocation} className alt="" /> </a> </div>
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Link Location Type
                          </Form.Label>
                          {/* <Multiselect
                            options={allLocationType?.results}
                            displayValue="name"
                            selectedValues={VehicleLocationType}
                            onSelect={(data) => setVehicleLocationType(data)}
                            onRemove={(data) => setVehicleLocationType(data)}
                          /> */}
                          <Form.Select
                            onChange={(e) =>
                              setVehicleLocationType(e.target.value)
                            }
                            value={VehicleLocationType}
                            disabled={ActionType == "view"}
                          >
                            <option value="">Select Location Type</option>
                            {allLocationType?.results?.map(
                              (locationData) => {
                                return (
                                  <>
                                    <option value={locationData.id}>
                                      {locationData.name}
                                    </option>
                                  </>
                                );
                              }
                            )}
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Link Location
                          </Form.Label>
                          {/* <Multiselect
                            options={allLocation?.results}
                            displayValue="name"
                            selectedValues={VehicleLocation}
                            onSelect={(data) => setVehicleLocation(data)}
                            onRemove={(data) => setVehicleLocation(data)}
                          /> */}
                          <Form.Select
                            onChange={(e) =>
                              setVehicleLocation(e.target.value)
                            }
                            value={VehicleLocation}
                            disabled={ActionType == "view"}
                          >
                            <option value="">Select Location</option>
                            {allLocation?.results?.map(
                              (locationData) => {
                                return (
                                  <>
                                    <option value={locationData.id}>
                                      {locationData.name}
                                    </option>
                                  </>
                                );
                              }
                            )}
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col lg={12}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Link Zone
                          </Form.Label>
                          <Multiselect
                            options={allZone?.results}
                            displayValue="name"
                            selectedValues={VehicleZone}
                            onSelect={(data) => setVehicleZone(data)}
                            onRemove={(data) => setVehicleZone(data)}
                            // disablePreSelectedValues={ActionType == "view"}
                            disable={ActionType == "view"}
                          />
                             <div className="position-relative"> <a href="#" className="add-location-icon"> <img src={addLocation} className alt="" /> </a> </div>
                        </Form.Group>
                      </Col>
                      

                      {/* <p class="model-fields-title mt-4">Driver Information</p>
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
                      <Row className="mb-3">
                        <Col lg={6}>
                          <div className="working-schedule-text mt-3">
                            <p>Schedule - Working Days/ Hours</p>
                          </div>
                        </Col>
                        <Col lg={6}>
                          <Form.Group className="mb-3" controlId="">
                            <Form.Select
                              className="custom-select"
                              disabled={ActionType == "view"}
                              value={SelectedSchedule}
                              onChange={(e) => handleSelectedSchedule(e)}
                            >
                              <option>Select schedule</option>
                              {allVehicleGroup?.results?.map((singleVehicle) => (singleVehicle.schedule_name != "" && (
                                <option value={singleVehicle.id}>
                                  {singleVehicle.schedule_name}
                                </option>)
                              ))}
                            </Form.Select>
                          </Form.Group>
                        </Col>
                      </Row>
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
                                            disabled={ActionType == "view"}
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
                                              value={val?.working_hours?.[0]?.from}
                                              readOnly={ActionType == "view"}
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
                                              value={val?.working_hours?.[0]?.to}
                                              readOnly={ActionType == "view"}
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
                                                  value={val?.working_hours?.[1]?.from}
                                                  readOnly={
                                                    ActionType == "view"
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
                                                  value={val?.working_hours?.[1]?.to}
                                                  readOnly={
                                                    ActionType == "view"
                                                  }
                                                />
                                              </Form.Group>
                                            </>
                                          ) : (
                                            ""
                                          )}
                                          {/* {ActionType == "add" ? ( */}
                                          {ActionType != "view" ? (val.split ? (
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
                                          )) : ''}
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
                                    disabled={ActionType == "view"}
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
                                        }
                                      }
                                    )}
                                    <div className="working-schedule-bottom">
                                      <Button
                                        className="btn save-dark"
                                        variant=""
                                        onClick={() =>
                                          setEditableScheduleName(true)
                                        }
                                        disabled={ActionType == 'view'}
                                      >
                                        Save
                                      </Button>
                                      <Button
                                        className="btn save-dark ms-2"
                                        variant=""
                                        onClick={() =>
                                          setEditableScheduleName(false)
                                        }
                                        disabled={ActionType == 'view'}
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
                                          readOnly={EditableScheduleName || ActionType == 'view'}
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
                    {ActionType != "add" && CheckIsItAccessible("delete", "vehicle_group") ? (
                      <Button
                        className="btn-outline"
                        variant=""
                        onClick={() => handleDeleteAction(ActionId)}
                      >
                        Delete
                      </Button>
                    ) : (
                      ""
                    )}
                    {ActionType == 'add' ?
                      <Button className="btn-outline" variant="" onClick={() => handleSaveVehicleGroup('save&add')}>
                        Save & Add Another
                      </Button> : ''}
                    {ActionType == 'add' || ActionType == 'edit' ?
                      <Button
                        className="btn-fill"
                        variant=""
                        onClick={() => {
                          if (ActionType == 'add') {
                            handleSaveVehicleGroup('save')
                          }
                          else {
                            handleUpdateVehicleGroup();
                          }
                        }}
                      >
                        Save
                      </Button> : ''}
                    {ActionType == "view" && CheckIsItAccessible("edit", "vehicle_group") && (
                      <Button
                        className="btn-fill"
                        variant=""
                        onClick={() => {
                          handleEditViewAction("edit", ActionId);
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

          <Row className="mt-3">
            <Col lg={12}>
              <div className="dashboard-table-box">
                <div className="table-top">
                  <div className="table-top-left">
                    <Form.Group
                      className="search-box"
                      controlId="formBasicEmail"
                    >
                      <BiSearch />
                      <Form.Control type="search" placeholder="Search" />
                    </Form.Group>
                    <Button variant="" className="btn btn-filter btn">
                      <HiFilter /> Filter
                    </Button>
                  </div>
                  <div className="table-top-right">
                    {buttonVisible ? (
                      <div className="delete-items">
                        <a href="#">
                          <span>{CheckboxListCount}</span> Selected
                        </a>
                        {CheckIsItAccessible("delete", "vehicle_group") && (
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
                      CheckIsItAccessible("add", "vehicle_group") && (
                        <>
                          <Button
                            variant=""
                            className="btn btn-fill"
                            onClick={handleAddVehicleGroup}
                          >
                            <MdOutlineAdd /> Add Vehicle Group
                          </Button></>))}
                  </div>
                </div>
                <div className="dashboard-table vehicleGroups-list-table">
                  <Table>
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
                        <th>Group Name</th>
                        <th>Vehicles</th>
                        <th>Customer</th>
                        {/* <th>Driver</th> */}
                        <th>CREATED BY</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentTableData?.map((data, index) => {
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
                                <p className="name-key">{data.vehicle_group_name}</p>
                              </td>
                              <td>
                                {data.vehicles.length > 0 ? (<>
                                  <div className="tableBadge">
                                    <Badge className="tableBadge-vehicles" bg="" onClick={() => schedule(data.id)}>
                                      See Vehicles ({data.vehicles.length})
                                    </Badge>
                                    {showText && ScheduleDataId == data.id ? (
                                      <div className="schedule-box">
                                        <ul>
                                          {data.vehicles.length > 0 &&
                                            data.vehicles.map((vehicleData) => {
                                              return (
                                                <li>
                                                  {vehicleData.name}
                                                </li>
                                              );
                                            }
                                            )}
                                        </ul>
                                      </div>
                                    ) : null}
                                  </div></>) : ''}
                              </td>
                              <td>
                                <div className="customer-detail">
                                  {data?.customer.map((custData) => {
                                    return (<p>{custData.name}</p>);
                                  })}
                                </div>
                              </td>
                              {/* <td>
                                <span className="driver-name">Andrew Thjomaski</span>{" "}
                              </td> */}
                              <td>{data?.created_by?.email}</td>
                              <td>
                                <Dropdown className="action-dropdown">
                                  <Dropdown.Toggle variant="" id="dropdown-basic">
                                    Action
                                  </Dropdown.Toggle>
                                  <Dropdown.Menu >
                                    {CheckIsItAccessible("view", "vehicle_group") && (<Dropdown.Item href="#" onClick={() => handleEditViewAction('view', data.id)}>View</Dropdown.Item>)}
                                    {CheckIsItAccessible("edit", "vehicle_group") && (<Dropdown.Item href="#" onClick={() => handleEditViewAction('edit', data.id)}>Edit</Dropdown.Item>)}
                                    {CheckIsItAccessible("delete", "vehicle_group") && (<Dropdown.Item href="#" onClick={() => handleDeleteAction(data.id)}>Delete</Dropdown.Item>)}
                                  </Dropdown.Menu>
                                </Dropdown>
                              </td>
                            </tr></>)
                      })}
                    </tbody>
                  </Table>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
        <ToastContainer />
        <Modal
          className="delete-location"
          show={showDeleteModal}
          onHide={deleteModalHandleClose} >
          <Modal.Header closeButton>
            <Modal.Title>Delete Vehicle Group</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            Are you sure you want to delete this Vehicle Group ?
          </Modal.Body>
          <Modal.Footer>
            <Button
              variant=""
              className="btn-null"
              onClick={deleteModalHandleClose}
            >
              Cancel
            </Button>

            <Button variant="" className="delete" onClick={handleSingleDelete}>
              Delete
            </Button>
          </Modal.Footer>
        </Modal>
        <Modal className="delete-location" show={ShowMultipleDeleteModal} onHide={handleMultipleDeleteModalClose}  >
          <Modal.Header closeButton>  <Modal.Title>Delete Vehicles</Modal.Title></Modal.Header>
          <Modal.Body> Are you sure you want to delete all selected Vehicles?</Modal.Body>
          <Modal.Footer>
            <Button variant="" className="btn-null" onClick={handleMultipleDeleteModalClose}>Cancel</Button>
            <Button variant="" className="delete" onClick={deleteSelectedVehicle}>Delete </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </>
  );
}

export default VehicleGroups;
