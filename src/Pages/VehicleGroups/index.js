import React, { useEffect, useState, useMemo } from "react";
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
import { getAllVehicleGroups, getAllVehicles, AddVehicleGroup, setInitialVal } from "../../Redux/Action/fleetAction.js";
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
  const { allVehicleGroup, allVehicle, successAddedVehicleGroup } = useSelector((state) => state.fleetReducer);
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
  const [ButtonType, setButtonType] = useState("");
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
  const [AddVehicleWorkingHours, setAddVehicleWorkingHours] = useState(scheValue);
  const [VehicleObject, setVehicleObject] = useState([]);

  const deleteModalHandleClose = () => deleteModaSetShow(false);
  const deleteModalhandleShow = () => deleteModaSetShow(true);
  const viewVehicleHandleClose = () => setViewShow(false);
  const viewVehicleHandleShow = () => setViewShow(true);
  const schedule = () => setShowText(!false)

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
    handleShow();
    dispatch(getAllVehicles());
    dispatch(getAllCities());
    dispatch(getAllCustomers());
    dispatch(getAllObjects());
    dispatch(getLocationTypesList());
    dispatch(getLocationDetail());
    dispatch(getZoneList());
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
    VehicleCity && VehicleCity?.map((data) => tempCities.push(data.id));
    VehicleCustomer &&
      VehicleCustomer?.map((data) => tempCustomers.push(data.id));
    VehicleZone && VehicleZone?.map((data) => tempZones.push(data.id));
    let tempVehicles = [];
    Vehicles &&
      Vehicles?.map((data) => tempVehicles.push(data.id));
    VehicleLocationType &&
      VehicleLocationType?.map((data) => tempLocationType.push(data.id));
    VehicleLocation &&
      VehicleLocation?.map((data) => tempLocation.push(data.id));
    VehicleObject &&
      VehicleObject?.map((data) => tempObject.push(data.id));

    var scheduleData = {};
    Object.entries(AddVehicleWorkingHours).map(([key, val]) => {
      if (val.checked) {
        scheduleData[key] = {
          split: val.checked,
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
      link_city: tempCities,
      customer: tempCustomers,
      inherit_schedule: false,
      link_zone: tempZones,
      link_location_type: tempLocationType,
      link_location: tempLocation,
      link_object: tempObject,
    };
    dispatch(AddVehicleGroup(vehicleData));
  };

  useEffect(() => {
    if (successAddedVehicleGroup?.status === 201) {
      toast.success("Vehicle group created successfully");
      dispatch(getAllVehicleGroups());
      dispatch(setInitialVal());
      // clearAllCheckbox();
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
        setAddVehicleWorkingHours(scheValue);
        setVehicles([]);
      }
    } else if (successAddedVehicleGroup?.status === 409) {
      toast.error(successAddedVehicleGroup.data);
      dispatch(setInitialVal());
    } else if (successAddedVehicleGroup?.status === 403) {
      toast.error(successAddedVehicleGroup.data);
    }
  }, [successAddedVehicleGroup]);

  useEffect(() => {
    var tempCustomers = [];
    allCustomer?.results?.map((custData) => {
      tempCustomers.push({ id: custData.id, name: custData.customer_name });
    });
    setCustomerOptions(tempCustomers);
  }, [allCustomer]);

  useEffect(() => {
    var tempObjects = [];
    allObject?.results?.map((custData) => {
      console.log("single object ==> ", custData);
      tempObjects.push({ id: custData.id, name: custData.name });
    });
    setObjectOptions(tempObjects);
  }, [allObject]);

  /* start working hours checkbox */
  const handleWorkingHoursChange = (e, type) => {
    if (type == "all") {
      setCheckedAll(e.target.checked);
      Object.entries(AddVehicleWorkingHours).map(([key, val]) => {
        AddVehicleWorkingHours[key].checked = e.target.checked;
      });
    } else {
      setCheckedAll(false);
      AddVehicleWorkingHours[type].checked = e.target.checked;
    }
    let countChecked = 0;
    Object.entries(AddVehicleWorkingHours).map(([key, val]) => {
      if (val.checked) {
        countChecked++;
      }
    });
    console.log("get select val ==> ", countChecked);
    if (countChecked > 0) {
      setAnySelectedVal(true);
    } else {
      setAnySelectedVal(false);
    }
    setAddVehicleWorkingHours({ ...AddVehicleWorkingHours });
  };
  /* end working hours checkbox */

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
                  <Modal.Title>Add New Vehicle Group</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Form>
                    <Row>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Vehicle Group Name<span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Control type="name" placeholder="Name Here" value={VehicleGroupName} onChange={(e) => setVehicleGroupName(e.target.value)} />
                        </Form.Group>
                      </Col>
                      <div className="light-bg">
                        <Row>
                          <Col lg={6}>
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
                              />
                              <a href="#" className="add-location-icon">
                                <img src={addLocation} className alt="" />
                              </a>
                            </Form.Group>
                          </Col>
                          <Col lg={6}>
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
                                      <a
                                        href="#"
                                        className="location-list-close-icon"
                                        onClick={() =>
                                          handleRemoveGroupedVehicle(
                                            locadata.id
                                          )
                                        }
                                      >
                                        <img src={closeIcon} alt="remove" />
                                      </a>
                                    </div>
                                  ))}
                              </div>
                            </Form.Group>
                          </Col>
                        </Row>
                      </div>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Link City
                          </Form.Label>
                          <Multiselect
                            options={allCity?.results}
                            displayValue="name"
                            selectedValues={VehicleCity}
                            onSelect={(data) => setVehicleCity(data)}
                            onRemove={(data) => setVehicleCity(data)}
                          // disablePreSelectedValues={ActionType == "view"}
                          // disable={ActionType == "view"}
                          />
                        </Form.Group>
                      </Col>

                      <Col lg={6}>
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
                          // disable={ActionType == "view"}
                          />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Status
                          </Form.Label>
                          <Form.Select onChange={(e) => setVehicleStatus(e.target.value)}
                            value={VehicleStatus}>
                            <option>Select Status</option>
                            <option value="Online">Online</option>
                            <option value="Offline">Offline</option>
                            <option value="Working">Working</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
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
                          />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Link Location Type
                          </Form.Label>
                          <Multiselect
                            options={allLocationType?.results}
                            displayValue="name"
                            selectedValues={VehicleLocationType}
                            onSelect={(data) => setVehicleLocationType(data)}
                            onRemove={(data) => setVehicleLocationType(data)}
                          />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Link Location
                          </Form.Label>
                          <Multiselect
                            options={allLocation?.results}
                            displayValue="name"
                            selectedValues={VehicleLocation}
                            onSelect={(data) => setVehicleLocation(data)}
                            onRemove={(data) => setVehicleLocation(data)}
                          />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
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
                          // disable={ActionType == "view"}
                          />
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
                            <Form.Select className="custom-select">
                              <option>Default select</option>
                              {allVehicle?.results?.map((singleVehicle) => (
                                (singleVehicle.schedule_name != "" ?
                                  <option value={singleVehicle.id}>
                                    {singleVehicle.schedule_name}
                                  </option> : '')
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
                                            checked={val.checked}
                                          // disabled={ActionType == "view"}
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
                                            // readOnly={ActionType == "view"}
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
                                            // readOnly={ActionType == "view"}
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
                                                // readOnly={
                                                //   ActionType == "view"
                                                // }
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
                                                // readOnly={
                                                //   ActionType == "view"
                                                // }
                                                />
                                              </Form.Group>
                                            </>
                                          ) : (
                                            ""
                                          )}
                                          {/* {ActionType == "add" ? ( */}
                                          {val.split ? (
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
                                  // disabled={ActionType == "view"}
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
                                        if (val.checked) {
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
                                      >
                                        Save
                                      </Button>
                                      <Button
                                        className="btn save-dark ms-2"
                                        variant=""
                                        onClick={() =>
                                          setEditableScheduleName(false)
                                        }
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
                                          readOnly={EditableScheduleName}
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
                    <Button className="btn-outline" variant="" onClick={() => handleSaveVehicleGroup('save&add')}>
                      Save & Add Another
                    </Button>
                    <Button
                      className="btn-fill"
                      variant=""
                      onClick={() => handleSaveVehicleGroup('save')}
                    >
                      Save
                    </Button>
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

                    <Button
                      variant=""
                      className="btn btn-fill"
                      onClick={handleAddVehicleGroup}
                    >
                      <MdOutlineAdd /> Add Vehicle Group
                    </Button>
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
                          />
                        </th>
                        <th>Group Name</th>
                        <th>Vehicles</th>
                        <th>Customer</th>
                        <th>Driver</th>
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
                                />
                              </td>
                              <td>
                                <p className="name-key">Group 1</p>
                              </td>
                              <td>
                                <div className="tableBadge">
                                  <Badge className="tableBadge-vehicles" bg="" onClick={schedule}>
                                    See Vehicles (5)
                                  </Badge>
                                  {showText ? <div className="schedule-box">
                                    <ul>
                                      <li>Vehicle 1</li>
                                      <li>Vehicle 2</li>
                                      <li>Vehicle 3</li>
                                      <li>Vehicle 4</li>
                                      <li>Vehicle 5</li>
                                      <li>Vehicle 6</li>
                                      <li>Vehicle 7</li>
                                    </ul>
                                  </div> : null}
                                </div>
                              </td>
                              <td>
                                <div className="customer-detail">
                                  <p>London 41</p>
                                  <p>Sub-contractor</p>
                                </div>
                              </td>
                              <td>
                                <span className="driver-name">Andrew Thjomaski</span>{" "}
                              </td>
                              <td>Supervisor</td>
                              <td>
                                <Dropdown className="action-dropdown">
                                  <Dropdown.Toggle variant="" id="dropdown-basic">
                                    Action
                                  </Dropdown.Toggle>
                                  <Dropdown.Menu >
                                    <Dropdown.Item href="#" onClick={viewVehicleHandleShow}>View</Dropdown.Item>

                                    <Modal
                                      className="new-wastemgmt-model new-vehicle"
                                      show={viewVehicleShow}
                                      onHide={viewVehicleHandleClose}>
                                      <Modal.Header closeButton>
                                        <Modal.Title>View Vehicle Group</Modal.Title>
                                      </Modal.Header>
                                      <Modal.Body>
                                        <Form>
                                          <Row>
                                            <Col lg={6}>
                                              <Form.Group className="mb-3" controlId="">
                                                <Form.Label>
                                                  Vehicle Group Name<span className="require-star">*</span>{" "}
                                                </Form.Label>
                                                <Form.Control type="name" placeholder="Name Here" />
                                              </Form.Group>
                                            </Col>
                                            <div className="light-bg">
                                              <Row>
                                                <Col lg={6}>
                                                  <Form.Group
                                                    className="mb-3 zone-type-created add-location-field"
                                                    controlId=""
                                                  >
                                                    <Form.Label>Add Location(s)</Form.Label>
                                                    <Form.Control
                                                      type="text"
                                                      placeholder="Search Vehicles"

                                                    />
                                                    <a href="#" className="add-location-icon">
                                                      <img src={addLocation} className alt="" />
                                                    </a>
                                                  </Form.Group>
                                                </Col>
                                                <Col lg={6}>
                                                  <Form.Group
                                                    className="mb-3 zone-type-created"
                                                    controlId=""
                                                  >
                                                    <Form.Label>Grouped Locations</Form.Label>
                                                    <div className="grouped-locations-box">

                                                    </div>
                                                  </Form.Group>
                                                </Col>
                                              </Row>
                                            </div>
                                            <Col lg={6}>
                                              <Form.Group className="mb-3" controlId="">
                                                <Form.Label>
                                                  Link City <span className="require-star">*</span>{" "}
                                                </Form.Label>
                                                <Form.Select>
                                                  <option>Select City</option>
                                                </Form.Select>
                                              </Form.Group>
                                            </Col>

                                            <Col lg={6}>
                                              <Form.Group className="mb-3" controlId="">
                                                <Form.Label>
                                                  Assign to Customer
                                                </Form.Label>
                                                <Form.Control type="name" placeholder="" />
                                              </Form.Group>
                                            </Col>
                                            <Col lg={6}>
                                              <Form.Group className="mb-3" controlId="">
                                                <Form.Label>
                                                  Status <span className="require-star">*</span>{" "}
                                                </Form.Label>
                                                <Form.Select>
                                                  <option>Select Status</option>
                                                </Form.Select>
                                              </Form.Group>
                                            </Col>
                                            <Col lg={6}>
                                              <Form.Group className="mb-3" controlId="">
                                                <Form.Label>
                                                  Link Object<span className="require-star">*</span>{" "}
                                                </Form.Label>
                                                <Form.Control type="name" placeholder="Multi Select Objects" />
                                              </Form.Group>
                                            </Col>
                                            <Col lg={6}>
                                              <Form.Group className="mb-3" controlId="">
                                                <Form.Label>
                                                  Link Location Type <span className="require-star">*</span>{" "}
                                                </Form.Label>
                                                <Form.Select>
                                                  <option>Select Location Type</option>
                                                </Form.Select>
                                              </Form.Group>
                                            </Col>
                                            <Col lg={6}>
                                              <Form.Group className="mb-3" controlId="">
                                                <Form.Label>
                                                  Link Location<span className="require-star">*</span>{" "}
                                                </Form.Label>
                                                <Form.Control type="name" placeholder="Select Location" />
                                              </Form.Group>
                                            </Col>
                                            <Col lg={6}>
                                              <Form.Group className="mb-3" controlId="">
                                                <Form.Label>
                                                  Link Zone <span className="require-star">*</span>{" "}
                                                </Form.Label>
                                                <Form.Select>
                                                  <option>Select Zone</option>
                                                </Form.Select>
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
                                                  <Form.Select className="custom-select">
                                                    <option>Default select</option>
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
                                                  <Row className="align-items-center my-3">
                                                    <Col lg={3}>
                                                      <div className="working-days-list">
                                                        <Form.Check
                                                          aria-label="option 1"
                                                          label="Sunday"
                                                        />
                                                      </div>
                                                    </Col>
                                                    <Col lg={9}>
                                                      <div className="working-time-slot">
                                                        <Form.Group controlId="">
                                                          <Form.Label>From</Form.Label>

                                                          <Form.Control type="time" placeholder="" />
                                                        </Form.Group>
                                                        <Form.Group>
                                                          <Form.Label>To</Form.Label>

                                                          <Form.Control type="time" placeholder=" " />
                                                        </Form.Group>

                                                        <Nav.Link className="working-days-split-link">
                                                          Split Services <FiChevronRight />{" "}
                                                        </Nav.Link>
                                                      </div>
                                                    </Col>
                                                  </Row>
                                                  <Row className="align-items-center my-3">
                                                    <Col lg={3}>
                                                      <div className="working-days-list">
                                                        <Form.Check
                                                          aria-label="option 1"
                                                          label="Monday"
                                                        />
                                                      </div>
                                                    </Col>
                                                    <Col lg={9}>
                                                      <div className="working-time-slot">
                                                        <Form.Group controlId="">
                                                          <Form.Label>from</Form.Label>

                                                          <Form.Control type="time" placeholder="" />
                                                        </Form.Group>
                                                        <Form.Group>
                                                          <Form.Label>to</Form.Label>

                                                          <Form.Control type="time" placeholder=" " />
                                                        </Form.Group>
                                                        <Form.Group>
                                                          <Form.Label>and</Form.Label>

                                                          <Form.Control type="time" placeholder=" " />
                                                        </Form.Group>
                                                        <Form.Group>
                                                          <Form.Label>to</Form.Label>

                                                          <Form.Control type="time" placeholder=" " />
                                                        </Form.Group>
                                                        <Nav.Link className="working-days-split-link">
                                                          <MdChevronLeft /> continuous service{" "}
                                                        </Nav.Link>
                                                      </div>
                                                    </Col>
                                                  </Row>
                                                  <Row className="align-items-center my-3">
                                                    <Col lg={3}>
                                                      <div className="working-days-list">
                                                        <Form.Check
                                                          aria-label="option 1"
                                                          label="Tuesday"
                                                        />
                                                      </div>
                                                    </Col>
                                                    <Col lg={9}>
                                                      <div className="working-time-slot">
                                                        <Form.Group controlId="">
                                                          <Form.Label>From</Form.Label>

                                                          <Form.Control type="time" placeholder="" />
                                                        </Form.Group>
                                                        <Form.Group>
                                                          <Form.Label>To</Form.Label>

                                                          <Form.Control type="time" placeholder=" " />
                                                        </Form.Group>

                                                        <Nav.Link className="working-days-split-link">
                                                          Split Services <FiChevronRight />{" "}
                                                        </Nav.Link>
                                                      </div>
                                                    </Col>
                                                  </Row>
                                                  <Row className="align-items-center my-3">
                                                    <Col lg={3}>
                                                      <div className="working-days-list">
                                                        <Form.Check
                                                          aria-label="option 1"
                                                          label="Wednesday"
                                                        />
                                                      </div>
                                                    </Col>
                                                    <Col lg={9}>
                                                      <div className="working-time-slot">
                                                        <Form.Group controlId="">
                                                          <Form.Label>From</Form.Label>

                                                          <Form.Control type="time" placeholder="" />
                                                        </Form.Group>
                                                        <Form.Group>
                                                          <Form.Label>To</Form.Label>

                                                          <Form.Control type="time" placeholder=" " />
                                                        </Form.Group>

                                                        <Nav.Link className="working-days-split-link">
                                                          Split Services <FiChevronRight />{" "}
                                                        </Nav.Link>
                                                      </div>
                                                    </Col>
                                                  </Row>
                                                  <Row className="align-items-center my-3">
                                                    <Col lg={3}>
                                                      <div className="working-days-list">
                                                        <Form.Check
                                                          aria-label="option 1"
                                                          label="Sunday"
                                                        />
                                                      </div>
                                                    </Col>
                                                    <Col lg={9}>
                                                      <div className="working-time-slot">
                                                        <Form.Group controlId="">
                                                          <Form.Label>From</Form.Label>

                                                          <Form.Control type="time" placeholder="" />
                                                        </Form.Group>
                                                        <Form.Group>
                                                          <Form.Label>To</Form.Label>

                                                          <Form.Control type="time" placeholder=" " />
                                                        </Form.Group>

                                                        <Nav.Link className="working-days-split-link">
                                                          Split Services <FiChevronRight />{" "}
                                                        </Nav.Link>
                                                      </div>
                                                    </Col>
                                                  </Row>
                                                  <Row className="align-items-center my-3">
                                                    <Col lg={3}>
                                                      <div className="working-days-list">
                                                        <Form.Check
                                                          aria-label="option 1"
                                                          label="Thursday"
                                                        />
                                                      </div>
                                                    </Col>
                                                    <Col lg={9}>
                                                      <div className="working-time-slot">
                                                        <Form.Group controlId="">
                                                          <Form.Label>From</Form.Label>

                                                          <Form.Control type="time" placeholder="" />
                                                        </Form.Group>
                                                        <Form.Group>
                                                          <Form.Label>To</Form.Label>

                                                          <Form.Control type="time" placeholder=" " />
                                                        </Form.Group>

                                                        <Nav.Link className="working-days-split-link">
                                                          Split Services <FiChevronRight />{" "}
                                                        </Nav.Link>
                                                      </div>
                                                    </Col>
                                                  </Row>
                                                  <Row className="align-items-center my-3 active-day">
                                                    <Col lg={3}>
                                                      <div className="working-days-list">
                                                        <Form.Check
                                                          aria-label="option 1"
                                                          label="Friday"
                                                        />
                                                      </div>
                                                    </Col>
                                                    <Col lg={9}>
                                                      <div className="working-time-slot">
                                                        <Form.Group controlId="">
                                                          <Form.Label>From</Form.Label>

                                                          <Form.Control type="time" placeholder="" />
                                                        </Form.Group>
                                                        <Form.Group>
                                                          <Form.Label>To</Form.Label>

                                                          <Form.Control type="time" placeholder=" " />
                                                        </Form.Group>

                                                        <Nav.Link className="working-days-split-link">
                                                          Continuous Service  <FiChevronRight />{" "}
                                                        </Nav.Link>
                                                      </div>
                                                    </Col>
                                                  </Row>
                                                  <Row className="align-items-center my-3">
                                                    <Col lg={3}>
                                                      <div className="working-days-list">
                                                        <Form.Check
                                                          aria-label="option 1"
                                                          label="Saturday"
                                                        />
                                                      </div>
                                                    </Col>
                                                    <Col lg={9}>
                                                      <div className="working-time-slot">
                                                        <Form.Group controlId="">
                                                          <Form.Label>From</Form.Label>

                                                          <Form.Control type="time" placeholder="" />
                                                        </Form.Group>
                                                        <Form.Group>
                                                          <Form.Label>To</Form.Label>

                                                          <Form.Control type="time" placeholder=" " />
                                                        </Form.Group>

                                                        <Nav.Link className="working-days-split-link">
                                                          Split Services <FiChevronRight />{" "}
                                                        </Nav.Link>
                                                      </div>
                                                    </Col>
                                                  </Row>
                                                  <Row className="align-items-center my-3">
                                                    <Col lg={3}>
                                                      <div className="working-days-list">
                                                        <Form.Check
                                                          aria-label="option 1"
                                                          label="Select All"
                                                        />
                                                      </div>
                                                    </Col>
                                                  </Row>
                                                  <Row>
                                                    <Col lg={12}>
                                                      <div className="working-schedule-selected">
                                                        <h6>Your Selection:</h6>
                                                        <p>Sat to Sun: 09:00 - 17:00</p>
                                                        <p>Mon: 09:00-12:00 and 15:00 - 17:00</p>
                                                        <div className="working-schedule-bottom">
                                                          <Button className="btn save-dark" variant="">
                                                            Save
                                                          </Button>
                                                          <Form.Group className="working-schedule-name" controlId="">
                                                            <Form.Control className="custom-input" type="text" placeholder="Name here" />
                                                          </Form.Group>
                                                        </div>
                                                      </div>
                                                    </Col>
                                                  </Row>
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
                                            onClick={viewVehicleHandleClose}
                                          >
                                            Cancel
                                          </Button>
                                        </div>
                                        <div className="model-footer-right">
                                          <Button className="btn-outline" variant="">
                                            Save & Add Another
                                          </Button>
                                          <Button
                                            className="btn-fill"
                                            variant=""
                                            onClick={viewVehicleHandleClose}
                                          >
                                            Save Place
                                          </Button>
                                        </div>
                                      </Modal.Footer>
                                    </Modal>

                                    <Dropdown.Item href="#" >Edit</Dropdown.Item>
                                    <Dropdown.Item href="#" onClick={deleteModalhandleShow}>Delete</Dropdown.Item>
                                    <Modal
                                      className="delete-location"
                                      show={showDeleteModal}
                                      onHide={deleteModalHandleClose} >
                                      <Modal.Header closeButton>
                                        <Modal.Title>Delete Customer Type</Modal.Title>
                                      </Modal.Header>
                                      <Modal.Body>
                                        Are you sure you want to delete this Location?
                                      </Modal.Body>
                                      <Modal.Footer>
                                        <Button
                                          variant=""
                                          className="btn-null"
                                          onClick={deleteModalHandleClose}
                                        >
                                          Cancel
                                        </Button>

                                        <Button variant="" className="delete" onClick={deleteModalHandleClose}>
                                          Delete
                                        </Button>
                                      </Modal.Footer>
                                    </Modal>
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
      </div>
    </>
  );
}

export default VehicleGroups;
