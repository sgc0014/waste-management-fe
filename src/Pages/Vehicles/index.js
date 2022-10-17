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

import FloatingLabel from "react-bootstrap/FloatingLabel";
import { DataTable } from "../../Components";
import { useDispatch, useSelector } from "react-redux";
import Header from "../../Components/Header";
import addLocation from "../../assets/images/add_location.svg";
import { IoNotificationsSharp } from "react-icons/io5";
import { MdOutlineAdd } from "react-icons/md";
import { RiBarChartLine } from "react-icons/ri";
import { BiSearch } from "react-icons/bi";
import { AiOutlineSetting } from "react-icons/ai";
import { RiDeleteBin6Line } from "react-icons/ri";
import { HiFilter } from "react-icons/hi";
import { FiChevronRight } from "react-icons/fi";
import { MdChevronLeft } from "react-icons/md";
import ImportCSV from "../../assets/images/Import-CSV.svg";
import { Multiselect } from "multiselect-react-dropdown";
import {
  getAllVehicles,
  getAllVehicleTypes,
  AddVehicle,
  setInitialVal,
} from "../../Redux/Action/fleetAction.js";
import { ToastContainer, toast } from "react-toastify";
import CustomPagination from "../../CustomPagination";
import { getAllCities } from "../../Redux/Action/cityAction.js";
import {
  getLocationTypesList,
  getLocationDetail,
  getLocationGroupsList,
} from "../../Redux/Action/locationAction.js";
import {
  getAllCustomerUsers,
  getAllCustomers,
} from "../../Redux/Action/userAction.js";
import {
  getZoneList,
  getZoneGroupList,
} from "../../Redux/Action/zoneAction.js";
import { getAllObjects } from "../../Redux/Action/objectAction.js";
import "../../Css/Vehicles.css";

let PageSize = 10;

function Vehicles(props) {
  const dispatch = useDispatch();
  const { allObject } = useSelector((state) => state.objectReducer);
  const { show, handleClose, handleShow } = props;
  const { allLocation, allLocationGroup, allLocationType } = useSelector(
    (state) => state.locationReducer
  );
  const { allZone, allZoneGroups } = useSelector((state) => state.zoneReducer);
  const { allCustomerUsers, allCustomer } = useSelector(
    (state) => state.userReducer
  );
  const { allCity } = useSelector((state) => state.cityReducer);
  const { allVehicle, allVehicleType, successAddedVehicle } = useSelector(
    (state) => state.fleetReducer
  );
  const [showDeleteModal, deleteModaSetShow] = useState(false);
  const [viewVehicleShow, setViewShow] = useState(false);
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
  const [VehicleCustomer, setVehicleCustomer] = useState("");
  const [VehicleStatus, setVehicleStatus] = useState("");
  const [VehicleObject, setVehicleObject] = useState([]);
  const [VehicleLocationType, setVehicleLocationType] = useState("");
  const [VehicleLocation, setVehicleLocation] = useState("");
  const [VehicleZone, setVehicleZone] = useState("");
  const [VehicleDriver, setVehicleDriver] = useState("");
  const [ButtonType, setButtonType] = useState("");
  const [VehicleType, setVehicleType] = useState("");
  const [VehicleZoneGroup, setVehicleZoneGroup] = useState([]);
  const [CheckboxWorkingHoursList, setCheckboxWorkingHoursList] = useState([]);
  const [AddVehicleWorkingHours, setAddVehicleWorkingHours] = useState({
    Sunday: { split: false, Checked: false },
    Monday: { split: false, Checked: false },
    Tuesday: { split: false, Checked: false },
    Wednesday: { split: false, Checked: false },
    Thursday: { split: false, Checked: false },
    Friday: { split: false, Checked: false },
    Saturday: { split: false, Checked: false },
  });

  const viewVehicleHandleClose = () => setViewShow(false);
  const viewVehicleHandleShow = () => setViewShow(true);
  const deleteModalHandleClose = () => deleteModaSetShow(false);
  const deleteModalhandleShow = () => deleteModaSetShow(true);
  const handleMultipleDeleteModalClose = () =>
    setShowMultipleDeleteModal(false);
  const schedule = (id) => {
    setShowText(!false);
    setScheduleDataId(id);
  };

  const handleAddVehicle = () => {
    handleShow();
    dispatch(getAllCities());
    dispatch(getLocationTypesList());
    dispatch(getLocationDetail());
    dispatch(getAllVehicleTypes());
    dispatch(getAllCustomers());
    dispatch(getZoneList());
    dispatch(getZoneGroupList());
    dispatch(getAllObjects());
  };

  useEffect(() => {
    dispatch(getAllVehicles());
  }, []);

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
    if (VehicleLocation === "") {
      toast.error("Please select Vehicle Location");
      requiredCheck = true;
    }
    if (VehicleLocationType === "") {
      toast.error("Please select Vehicle Location type");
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
    let tempZoneGroups = [];
    VehicleCity && VehicleCity?.map((data) => tempCities.push(data.id));
    VehicleCustomer &&
      VehicleCustomer?.map((data) => tempCustomers.push(data.id));
    VehicleZone && VehicleZone?.map((data) => tempZones.push(data.id));
    VehicleZoneGroup &&
      VehicleZoneGroup?.map((data) => tempZoneGroups.push(data.id));
    const vehicleData = {
      vehicle_name: VehicleName,
      licence_plate: LicensePlate,
      vehicle_identification_number: VehicleIdentiNumber,
      status: VehicleStatus,
      schedule_name: "",
      schedule: {},
      vehicle_type: VehicleType,
      link_city: tempCities,
      customer: tempCustomers,
      link_zone: tempZones,
      link_zonegroup: tempZoneGroups,
      link_location_type: VehicleLocationType,
      link_location: VehicleLocation,
      link_object: VehicleObject,
    };
    dispatch(AddVehicle(vehicleData));
  };

  useEffect(() => {
    if (successAddedVehicle?.status === 201) {
      toast.success("Vehicle created successfully");
      dispatch(getAllVehicles());
      dispatch(setInitialVal());
      clearAllCheckbox();
      if (ButtonType == "save") {
        handleClose();
      } else {
        setVehicleType("");
        setVehicleDriver("");
        setVehicleZone("");
        setVehicleZoneGroup("");
        setVehicleLocation("");
        setVehicleLocationType("");
        setVehicleObject("");
        setVehicleStatus("");
        setVehicleCustomer("");
        setVehicleCity("");
        setScheduleDataId("");
        setVehicleIdentiNumber("");
        setLicensePlate("");
        setVehicleName("");
      }
    } else if (successAddedVehicle?.status === 409) {
      console.log("error msg ==> ", successAddedVehicle.data);
      toast.error(successAddedVehicle.data);
      dispatch(setInitialVal());
    } else if (successAddedVehicle?.status === 403) {
      toast.error(successAddedVehicle.data);
    }
  }, [successAddedVehicle]);

  const currentTableData = useMemo(() => {
    const firstPageIndex = (CurrentPageVehicles - 1) * PageSize;
    const lastPageIndex = firstPageIndex + PageSize;
    return allVehicle?.results?.slice(firstPageIndex, lastPageIndex);
  }, [CurrentPageVehicles, allVehicle?.results]);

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

  /* start working hours checkbox */
  const handleWorkingHoursAllChange = (e) => {
    let newDatas = [];
    AddVehicleWorkingHours?.map((data) => {
      if (CheckboxWorkingHoursList.length > 0) {
        newDatas = CheckboxWorkingHoursList?.map((Checkbox) => {
          return { ...Checkbox, [data.id]: e.target.checked };
        });
      } else {
        newDatas = { ...newDatas, [data.id]: e.target.checked };
      }
    });
    setCheckboxWorkingHoursList(newDatas);
  };
  /* end working hours checkbox */

  /* start checkbox functionality */
  const handleMultipleZoneGroupDelete = () => {
    const Ids = SelectedVehicle.join(",");
    // dispatch(deleteSelectedZoneGroup(Ids));
  };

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
    if (type == "split") {
      AddVehicleWorkingHours[day].split = true;
      setAddVehicleWorkingHours({ ...AddVehicleWorkingHours });
    } else {
      AddVehicleWorkingHours[day].split = false;
      setAddVehicleWorkingHours({ ...AddVehicleWorkingHours });
    }
  };
  /* end working hours */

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
                  <Modal.Title>Add New Vehicle</Modal.Title>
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
                          />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>Link City</Form.Label>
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
                            Assign to Customer{" "}
                            <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Multiselect
                            options={allCustomer?.results}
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
                          <Form.Label>Status</Form.Label>
                          <Form.Select
                            onChange={(e) => setVehicleStatus(e.target.value)}
                            value={VehicleStatus}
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
                          <Form.Select
                            onChange={(e) => setVehicleObject(e.target.value)}
                            value={VehicleObject}
                          >
                            <option value="">Select Object</option>
                            {allObject?.results?.map((locationData) => {
                              return (
                                <>
                                  <option value={locationData.id}>
                                    {locationData.name}
                                  </option>
                                </>
                              );
                            })}
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <div className="custom-input-box">
                        <Row>
                          <Col lg={6}>
                            <Form.Group className="mb-3" controlId="">
                              <Form.Label>
                                Link Location Type{" "}
                                <span className="require-star">*</span>{" "}
                              </Form.Label>
                              <Form.Select
                                onChange={(e) =>
                                  setVehicleLocationType(e.target.value)
                                }
                                value={VehicleLocationType}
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
                                Link Location{" "}
                                <span className="require-star">*</span>{" "}
                              </Form.Label>
                              <Form.Select
                                onChange={(e) =>
                                  setVehicleLocation(e.target.value)
                                }
                                value={VehicleLocation}
                              >
                                <option value="">Select location</option>
                                {allLocation?.results?.map((locationData) => {
                                  return (
                                    <>
                                      <option value={locationData.id}>
                                        {locationData.name}
                                      </option>
                                    </>
                                  );
                                })}
                              </Form.Select>
                            </Form.Group>
                          </Col>
                          <Col lg={6}>
                            <Form.Group className="mb-3" controlId="">
                              <Form.Label>Link Zone</Form.Label>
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
                          <Col lg={6}>
                            <Form.Group className="mb-3" controlId="">
                              <Form.Label>Link Zone Group</Form.Label>
                              <Multiselect
                                options={allZoneGroups?.results}
                                displayValue="name"
                                selectedValues={VehicleZoneGroup}
                                onSelect={(data) => setVehicleZoneGroup(data)}
                                onRemove={(data) => setVehicleZoneGroup(data)}
                                // disablePreSelectedValues={ActionType == "view"}
                                // disable={ActionType == "view"}
                              />
                            </Form.Group>
                          </Col>
                        </Row>
                      </div>
                      <p class="model-fields-title">Driver Information</p>
                      <Col lg={6}>
                        <Form.Group className="my-4" controlId="">
                          <Form.Label>
                            Select Driver
                            {/* <span className="require-star">*</span>{" "} */}
                          </Form.Label>
                          <Form.Select
                            className="custom-select"
                            onChange={(e) => setVehicleDriver(e.target.value)}
                            value={VehicleDriver}
                          >
                            <option value="">Default select</option>
                          </Form.Select>
                          <Form.Text className="text-muted">
                            <Nav.Link>
                              <MdOutlineAdd /> add new diver
                            </Nav.Link>{" "}
                          </Form.Text>
                        </Form.Group>
                      </Col>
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
                                  {AddVehicleWorkingHours.Sunday.split ? (
                                    <>
                                      <Form.Group controlId="">
                                        <Form.Label>From</Form.Label>
                                        <Form.Control
                                          type="time"
                                          placeholder=""
                                        />
                                      </Form.Group>
                                      <Form.Group>
                                        <Form.Label>To</Form.Label>
                                        <Form.Control
                                          type="time"
                                          placeholder=" "
                                        />
                                      </Form.Group>
                                    </>
                                  ) : (
                                    ""
                                  )}
                                  {AddVehicleWorkingHours.Sunday.split ? (
                                    <Nav.Link
                                      className="working-days-split-link"
                                      onClick={() =>
                                        handleWorkingService(
                                          "Sunday",
                                          "continuous"
                                        )
                                      }
                                    >
                                      <MdChevronLeft /> continuous service{" "}
                                    </Nav.Link>
                                  ) : (
                                    <Nav.Link
                                      className="working-days-split-link"
                                      onClick={() =>
                                        handleWorkingService("Sunday", "split")
                                      }
                                    >
                                      Split Services <FiChevronRight />{" "}
                                    </Nav.Link>
                                  )}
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
                                  {AddVehicleWorkingHours.Monday.split ? (
                                    <>
                                      <Form.Group controlId="">
                                        <Form.Label>From</Form.Label>
                                        <Form.Control
                                          type="time"
                                          placeholder=""
                                        />
                                      </Form.Group>
                                      <Form.Group>
                                        <Form.Label>To</Form.Label>
                                        <Form.Control
                                          type="time"
                                          placeholder=" "
                                        />
                                      </Form.Group>
                                    </>
                                  ) : (
                                    ""
                                  )}
                                  {AddVehicleWorkingHours.Monday.split ? (
                                    <Nav.Link
                                      className="working-days-split-link"
                                      onClick={() =>
                                        handleWorkingService(
                                          "Monday",
                                          "continuous"
                                        )
                                      }
                                    >
                                      <MdChevronLeft /> continuous service{" "}
                                    </Nav.Link>
                                  ) : (
                                    <Nav.Link
                                      className="working-days-split-link"
                                      onClick={() =>
                                        handleWorkingService("Monday", "split")
                                      }
                                    >
                                      Split Services <FiChevronRight />{" "}
                                    </Nav.Link>
                                  )}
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
                                  {AddVehicleWorkingHours.Tuesday.split ? (
                                    <>
                                      <Form.Group controlId="">
                                        <Form.Label>From</Form.Label>
                                        <Form.Control
                                          type="time"
                                          placeholder=""
                                        />
                                      </Form.Group>
                                      <Form.Group>
                                        <Form.Label>To</Form.Label>
                                        <Form.Control
                                          type="time"
                                          placeholder=" "
                                        />
                                      </Form.Group>
                                    </>
                                  ) : (
                                    ""
                                  )}
                                  {AddVehicleWorkingHours.Tuesday.split ? (
                                    <Nav.Link
                                      className="working-days-split-link"
                                      onClick={() =>
                                        handleWorkingService(
                                          "Tuesday",
                                          "continuous"
                                        )
                                      }
                                    >
                                      <MdChevronLeft /> continuous service{" "}
                                    </Nav.Link>
                                  ) : (
                                    <Nav.Link
                                      className="working-days-split-link"
                                      onClick={() =>
                                        handleWorkingService("Tuesday", "split")
                                      }
                                    >
                                      Split Services <FiChevronRight />{" "}
                                    </Nav.Link>
                                  )}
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
                                  {AddVehicleWorkingHours.Wednesday.split ? (
                                    <>
                                      <Form.Group controlId="">
                                        <Form.Label>From</Form.Label>
                                        <Form.Control
                                          type="time"
                                          placeholder=""
                                        />
                                      </Form.Group>
                                      <Form.Group>
                                        <Form.Label>To</Form.Label>
                                        <Form.Control
                                          type="time"
                                          placeholder=" "
                                        />
                                      </Form.Group>
                                    </>
                                  ) : (
                                    ""
                                  )}
                                  {AddVehicleWorkingHours.Wednesday.split ? (
                                    <Nav.Link
                                      className="working-days-split-link"
                                      onClick={() =>
                                        handleWorkingService(
                                          "Wednesday",
                                          "continuous"
                                        )
                                      }
                                    >
                                      <MdChevronLeft /> continuous service{" "}
                                    </Nav.Link>
                                  ) : (
                                    <Nav.Link
                                      className="working-days-split-link"
                                      onClick={() =>
                                        handleWorkingService(
                                          "Wednesday",
                                          "split"
                                        )
                                      }
                                    >
                                      Split Services <FiChevronRight />{" "}
                                    </Nav.Link>
                                  )}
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
                                  {AddVehicleWorkingHours.Thursday.split ? (
                                    <>
                                      <Form.Group controlId="">
                                        <Form.Label>From</Form.Label>
                                        <Form.Control
                                          type="time"
                                          placeholder=""
                                        />
                                      </Form.Group>
                                      <Form.Group>
                                        <Form.Label>To</Form.Label>
                                        <Form.Control
                                          type="time"
                                          placeholder=" "
                                        />
                                      </Form.Group>
                                    </>
                                  ) : (
                                    ""
                                  )}
                                  {AddVehicleWorkingHours.Thursday.split ? (
                                    <Nav.Link
                                      className="working-days-split-link"
                                      onClick={() =>
                                        handleWorkingService(
                                          "Thursday",
                                          "continuous"
                                        )
                                      }
                                    >
                                      <MdChevronLeft /> continuous service{" "}
                                    </Nav.Link>
                                  ) : (
                                    <Nav.Link
                                      className="working-days-split-link"
                                      onClick={() =>
                                        handleWorkingService(
                                          "Thursday",
                                          "split"
                                        )
                                      }
                                    >
                                      Split Services <FiChevronRight />{" "}
                                    </Nav.Link>
                                  )}
                                </div>
                              </Col>
                            </Row>
                            <Row className="align-items-center my-3">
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
                                  {AddVehicleWorkingHours.Friday.split ? (
                                    <>
                                      <Form.Group controlId="">
                                        <Form.Label>From</Form.Label>
                                        <Form.Control
                                          type="time"
                                          placeholder=""
                                        />
                                      </Form.Group>
                                      <Form.Group>
                                        <Form.Label>To</Form.Label>
                                        <Form.Control
                                          type="time"
                                          placeholder=" "
                                        />
                                      </Form.Group>
                                    </>
                                  ) : (
                                    ""
                                  )}
                                  {AddVehicleWorkingHours.Friday.split ? (
                                    <Nav.Link
                                      className="working-days-split-link"
                                      onClick={() =>
                                        handleWorkingService(
                                          "Friday",
                                          "continuous"
                                        )
                                      }
                                    >
                                      <MdChevronLeft /> continuous service{" "}
                                    </Nav.Link>
                                  ) : (
                                    <Nav.Link
                                      className="working-days-split-link"
                                      onClick={() =>
                                        handleWorkingService("Friday", "split")
                                      }
                                    >
                                      Split Services <FiChevronRight />{" "}
                                    </Nav.Link>
                                  )}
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
                                  {AddVehicleWorkingHours.Saturday.split ? (
                                    <>
                                      <Form.Group controlId="">
                                        <Form.Label>From</Form.Label>
                                        <Form.Control
                                          type="time"
                                          placeholder=""
                                        />
                                      </Form.Group>
                                      <Form.Group>
                                        <Form.Label>To</Form.Label>
                                        <Form.Control
                                          type="time"
                                          placeholder=" "
                                        />
                                      </Form.Group>
                                    </>
                                  ) : (
                                    ""
                                  )}
                                  {AddVehicleWorkingHours.Saturday.split ? (
                                    <Nav.Link
                                      className="working-days-split-link"
                                      onClick={() =>
                                        handleWorkingService(
                                          "Saturday",
                                          "continuous"
                                        )
                                      }
                                    >
                                      <MdChevronLeft /> continuous service{" "}
                                    </Nav.Link>
                                  ) : (
                                    <Nav.Link
                                      className="working-days-split-link"
                                      onClick={() =>
                                        handleWorkingService(
                                          "Saturday",
                                          "split"
                                        )
                                      }
                                    >
                                      Split Services <FiChevronRight />{" "}
                                    </Nav.Link>
                                  )}
                                </div>
                              </Col>
                            </Row>
                            <Row className="align-items-center my-3">
                              <Col lg={3}>
                                <div className="working-days-list">
                                  <Form.Check
                                    aria-label="option 1"
                                    label="Select All"
                                    onChange={(e) =>
                                      handleWorkingHoursAllChange(e)
                                    }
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
                                    <Button
                                      className="btn save-dark"
                                      variant=""
                                    >
                                      Save
                                    </Button>
                                    <Button
                                      className="btn save-dark ms-2"
                                      variant=""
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
                                      />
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
                      onClick={handleClose}
                    >
                      Cancel
                    </Button>
                  </div>
                  <div className="model-footer-right">
                    <Button
                      className="btn-outline"
                      variant=""
                      onClick={() => handleSaveVehicle("save&add")}
                    >
                      Save & Add Another
                    </Button>
                    <Button
                      className="btn-fill"
                      variant=""
                      onClick={() => handleSaveVehicle("save")}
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
                    {buttonVisible ? (
                      <div className="delete-items">
                        <a href="#">
                          <span>{CheckboxListCount}</span> Selected
                        </a>
                        <Button
                          className="btn-delete"
                          variant=""
                          onClick={() => setShowMultipleDeleteModal(true)}
                        >
                          Delete Selected
                        </Button>
                      </div>
                    ) : (
                      <>
                        <Button variant="" className="btn invite-user-btn">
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
                  </div>
                </div>
                <div className="dashboard-table vehicles-list-table">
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
                        <th>Name</th>
                        <th>Type</th>
                        <th>WORKING shift</th>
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
                                <p className="name-key">{data.vehicle_name}</p>
                              </td>
                              <td>{data.vehicle_type}</td>
                              <td>
                                <div className="customer-detail">
                                  <p>{data?.customer?.first_name}</p>
                                  <p>{data?.customer?.role}</p>
                                </div>
                              </td>
                              <td>
                                <div className="tableBadge">
                                  <Badge
                                    className="tableBadge-schedule"
                                    bg=""
                                    onClick={() => schedule(data.id)}
                                  >
                                    See Schedule
                                  </Badge>
                                  {showText && ScheduleDataId == data.id ? (
                                    <div className="schedule-box">
                                      <ul>
                                        <li>
                                          Sat to Sun : <span>09:00-09:00</span>{" "}
                                        </li>
                                        <li>
                                          Wed : <span>09:00-12:00</span>{" "}
                                        </li>
                                        <li>
                                          Thur : <span>09:00-12:00</span>
                                          <span>13:00-16:00</span>
                                        </li>
                                      </ul>
                                    </div>
                                  ) : null}
                                </div>
                              </td>
                              {/* <td>
                                <span className="driver-name">
                                  Andrew Thjomaski
                                </span>{" "}
                              </td> */}
                              <td>{data?.created_by?.email}</td>
                              <td>
                                <Dropdown className="action-dropdown">
                                  <Dropdown.Toggle
                                    variant=""
                                    id="dropdown-basic"
                                  >
                                    Action
                                  </Dropdown.Toggle>
                                  <Dropdown.Menu>
                                    <Dropdown.Item
                                      href="#"
                                      onClick={viewVehicleHandleShow}
                                    >
                                      View
                                    </Dropdown.Item>

                                    <Dropdown.Item href="#">Edit</Dropdown.Item>
                                    <Dropdown.Item
                                      href="#"
                                      onClick={deleteModalhandleShow}
                                    >
                                      Delete
                                    </Dropdown.Item>
                                    <Modal
                                      className="delete-location"
                                      show={showDeleteModal}
                                      onHide={deleteModalHandleClose}
                                    >
                                      <Modal.Header closeButton>
                                        <Modal.Title>
                                          Delete Customer Type
                                        </Modal.Title>
                                      </Modal.Header>
                                      <Modal.Body>
                                        Are you sure you want to delete this
                                        Location?
                                      </Modal.Body>
                                      <Modal.Footer>
                                        <Button
                                          variant=""
                                          className="btn-null"
                                          onClick={deleteModalHandleClose}
                                        >
                                          Cancel
                                        </Button>

                                        <Button
                                          variant=""
                                          className="delete"
                                          onClick={deleteModalHandleClose}
                                        >
                                          Delete
                                        </Button>
                                      </Modal.Footer>
                                    </Modal>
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
                        totalCount={allVehicle?.results?.length}
                        pageSize={PageSize}
                        onPageChange={(page) => SetCurrentPageVehicles(page)}
                      />
                    </Col>
                  </Row>
                </div>
              </div>
            </Col>
          </Row>

          <Modal
            className="delete-location"
            show={ShowMultipleDeleteModal}
            onHide={handleMultipleDeleteModalClose}
          >
            <Modal.Header closeButton>
              <Modal.Title>Delete Zone Group</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              Are you sure you want to delete all selected Zone Groups?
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
                onClick={handleMultipleZoneGroupDelete}
              >
                Delete
              </Button>
            </Modal.Footer>
          </Modal>
          <Modal
            className="new-wastemgmt-model view-vehicle-model"
            show={viewVehicleShow}
            onHide={viewVehicleHandleClose}
          >
            <Modal.Header closeButton>
              <Modal.Title>View Vehicle</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Form>
                <Row>
                  <Col lg={6}>
                    <Form.Group className="mb-3" controlId="">
                      <Form.Label>
                        Vehicle Name
                        <span className="require-star">*</span>{" "}
                      </Form.Label>
                      <Form.Control
                        className="custom-input"
                        type="name"
                        placeholder=""
                      />
                    </Form.Group>
                  </Col>
                  <Col lg={6}>
                    <Form.Group className="mb-3" controlId="">
                      <Form.Label>
                        Type <span className="require-star">*</span>{" "}
                      </Form.Label>
                      <Form.Select className="custom-select">
                        <option>Default select</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col lg={6}>
                    <Form.Group className="mb-3" controlId="">
                      <Form.Label>
                        License Plate <span className="require-star">*</span>{" "}
                      </Form.Label>
                      <Form.Control
                        className="custom-input"
                        type="name"
                        placeholder=""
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
                        className="custom-input"
                        type="name"
                        placeholder=""
                      />
                    </Form.Group>
                  </Col>
                  <Col lg={6}>
                    <Form.Group className="mb-3" controlId="">
                      <Form.Label>
                        Link City <span className="require-star">*</span>{" "}
                      </Form.Label>
                      <Form.Select className="custom-select">
                        <option>Default select</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col lg={6}>
                    <Form.Group className="mb-3" controlId="">
                      <Form.Label>Assign to Customer</Form.Label>
                      <Form.Control
                        className="custom-input"
                        type="name"
                        placeholder=""
                      />
                    </Form.Group>
                  </Col>
                  <Col lg={6}>
                    <Form.Group className="mb-3" controlId="">
                      <Form.Label>Status</Form.Label>
                      <Form.Select className="custom-select">
                        <option>Default select</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col lg={6}>
                    <Form.Group className="mb-3" controlId="">
                      <Form.Label>
                        Link Object
                        <span className="require-star">*</span>{" "}
                      </Form.Label>
                      <Form.Select className="custom-select">
                        <option>Default select</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <div className="custom-input-box">
                    <Row>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>Link Location Type</Form.Label>
                          <Form.Select className="custom-select">
                            <option>Default select</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>Link Location</Form.Label>
                          <Form.Select className="custom-select">
                            <option>Default select</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>Link Zone</Form.Label>
                          <Form.Select className="custom-select">
                            <option>Default select</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                    </Row>
                  </div>
                  <p class="model-fields-title">Driver Information</p>
                  <Col lg={6}>
                    <Form.Group className="mb-5 " controlId="">
                      <Form.Label>
                        Select Driver
                        <span className="require-star">*</span>{" "}
                      </Form.Label>
                      <Form.Select className="custom-select">
                        <option>Default select</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Row className="mt-5 mb-3">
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
                                checked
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
                                checked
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
                                checked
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

                        <Row>
                          <Col lg={12}>
                            <div className="working-schedule-selected">
                              <h6>Your Selection:</h6>
                              <p>Sat to Sun: 09:00 - 17:00</p>
                              <p>Mon: 09:00-12:00 and 15:00 - 17:00</p>
                              <div className="working-schedule-bottom">
                                <Button
                                  className="btn save-dark"
                                  variant=""
                                  disabled
                                >
                                  Save
                                </Button>
                                <Form.Group
                                  className="working-schedule-name"
                                  controlId=""
                                >
                                  <Form.Control
                                    className="custom-input"
                                    type="text"
                                    placeholder="Name here"
                                  />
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
                  Delete
                </Button>
                <Button
                  className="btn-fill"
                  variant=""
                  onClick={viewVehicleHandleClose}
                >
                  Edit
                </Button>
              </div>
            </Modal.Footer>
          </Modal>
        </Container>
      </div>
      <ToastContainer />
    </>
  );
}

export default Vehicles;
