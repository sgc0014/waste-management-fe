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
import { toast, ToastContainer } from "react-toastify";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import { DataTable } from "../../Components";
import { BiSearch } from "react-icons/bi";
import { HiFilter } from "react-icons/hi";
import { MdOutlineAdd } from "react-icons/md";
import Header from "../../Components/Header";
import { Multiselect } from "multiselect-react-dropdown";
import addLocation from "../../assets/images/add_location.svg";
import closeIcon from "../../assets/images/close.svg";
import CustomPagination from "../../CustomPagination";
import { CheckIsItAccessible } from "../../Helper.js";
import { getAllCustomers } from "../../Redux/Action/userAction.js";
import moment from "moment";
import "../../Css/Drivers.css";
import { useDispatch, useSelector } from "react-redux";
import {
  saveDriver,
  getDrivers,
  setInitialVal,
  getSingleDriver,
  deleteSingleDriver,
  updateSingleDriver,
  deleteMultipleDriver,
} from "../../Redux/Action/driverAction";
import { getAllVehicles } from "../../Redux/Action/fleetAction.js";

let PageSize = 10;

function Drivers(props) {
  const dispatch = useDispatch();
  const { allCustomer } = useSelector((state) => state.userReducer);
  const { show, handleClose, handleShow } = props;
  const [viewAction, setviewAction] = useState(false);
  const [editAction, seteditAction] = useState(false);
  const [showFilterModal, setshowFilterModal] = useState(false);
  const [CustomersOptions, setCustomersOptions] = useState([]);
  const [Customers, setCustomers] = useState([]);
  const [EditCustomers, setEditCustomers] = useState([]);
  const handleFilterModalClose = () => setshowFilterModal(false);

  const [addDriverShow, addDriverSetShow] = useState(false);

  const addDriverHandleClose = () => addDriverSetShow(false);
  const addDriverHandleShow = () => addDriverSetShow(true);
  const [CurrentPageLocationTypes, setCurrentPageLocationTypes] = useState(1);
  const [showDeleteModal, deleteModaSetShow] = useState(false);

  const deleteModalHandleClose = () => deleteModaSetShow(false);
  const deleteModalhandleShow = () => deleteModaSetShow(true);
  const [CheckboxList, setCheckboxList] = useState([]);
  const [buttonVisible, setbuttonVisible] = useState(false);
  const [CheckboxListCount, setCheckboxListCount] = useState(0);
  const [EditDriverModalShow, setEditDriverModalShow] = useState(false);
  const [ViewDriverModalShow, setViewDriverModalShow] = useState(false);
  const [DeleteDriverModalShow, setDeleteDriverModalShow] = useState(false);
  const [ShowMultipleDeleteModal, setShowMultipleDeleteModal] = useState(false);
  const [SelectedLocationGroup, setSelectedLocationGroup] = useState([]);
  const handleMultipleDeleteModalClose = () =>
    setShowMultipleDeleteModal(false);
  const [DriverID, setDriverID] = useState("");

  const [buttonType, setbuttonType] = useState("");
  const [DriverVehicle, setDriverVehicle] = useState([]);
  const [Vehicles, setVehicles] = useState([]);
  const [EditDriverCustomer, setEditDriverCustomer] = useState([]);
  const [DriverCustomer, setDriverCustomer] = useState([]);
  const [CreatedByVal, setCreatedByVal] = useState("");
  const { allVehicle } = useSelector((state) => state.fleetReducer);
  const {
    allDrivers,
    AddedDriver,
    singleDriver,
    deletedDriver,
    updatedDriver,
    SuccessDeleteDriver,
  } = useSelector((state) => state.driverReducer);

  useEffect(() => {
    dispatch(getDrivers());
    dispatch(getAllVehicles());
    dispatch(getAllCustomers());
  }, []);
  // start update driver
  const editDriver = (id, DriverData) => {
    let requiredCheck = false;
    if (DriverData.first_name == "") {
      toast.error("Please Enter First Name!");
      requiredCheck = true;
    }
    if (DriverData.last_name === "") {
      toast.error("Please Enter Last Name!");
      requiredCheck = true;
    }
    if (DriverData.email === "") {
      toast.error("Please Enter Email!");
      requiredCheck = true;
    }
    if (DriverData.phone === "") {
      toast.error("Please Enter Phone!");
      requiredCheck = true;
    }
    let tempVehicle = [];
    DriverVehicle && DriverVehicle?.map((data) => tempVehicle.push(data.id));
    DriverData.vehicle = tempVehicle;

    let tempCusomer = [];
    EditDriverCustomer && EditDriverCustomer?.map((data) => tempCusomer.push(data.id));
    DriverData.customer = tempCusomer;
    setEditDriverModalShow(false);
    setViewDriverModalShow(false);
    dispatch(updateSingleDriver(id, DriverData));
  };

  useEffect(() => {
    if (updatedDriver === 200) {
      toast.success("Driver Updated Successfully");
      setEditDriverModalShow(false);
      setDeleteDriverModalShow(false);
      setViewDriverModalShow(false);
      setDriverID("");
      dispatch(setInitialVal());
      setDriverData({
        email: "",
        first_name: "",
        last_name: "",
        phone: "",
        work_status: "Off Work",
        vehicle: [],
      });
      dispatch(getDrivers());
    }
  }, [updatedDriver]);
  // end update driver

  //delete driver
  const deleteDriver = (id) => {
    dispatch(deleteSingleDriver(id));
  };

  useEffect(() => {
    if (deletedDriver === 204) {
      toast.success("Driver Deleted Successfully");
      dispatch(getDrivers());
      setEditDriverModalShow(false);
      setDeleteDriverModalShow(false);
      setViewDriverModalShow(false);
      setEditDriverModalShow(false);
      setDriverID("");
      dispatch(setInitialVal());
      setDriverData({
        email: "",
        first_name: "",
        last_name: "",
        phone: "",
        work_status: "Off Work",
        vehicle: [],
      });
    }
  }, [deletedDriver]);

  // delete driver

  const EditViewGroup = (type, driver_id) => {
    seteditAction(false);
    setviewAction(false);
    if (type == "edit") {
      setEditDriverModalShow(true);
      setViewDriverModalShow(false);
      setDeleteDriverModalShow(false);
      seteditAction(true);
      setviewAction(false);
    }
    if (type == "view") {
      setEditDriverModalShow(false);
      setViewDriverModalShow(true);
      setDeleteDriverModalShow(false);
      seteditAction(false);
      setviewAction(true);
    }
    if (type == "delete") {
      setDeleteDriverModalShow(true);
      setEditDriverModalShow(false);
      setViewDriverModalShow(false);
    }

    setDriverID(driver_id);
    dispatch(getSingleDriver(driver_id));
    dispatch(getAllCustomers());
  };

  useEffect(() => {
    let temp = [];
    allVehicle?.results?.map((data) => {
      temp.push({ id: data.id, name: data.vehicle_name });
    });
    setVehicles(temp);
  }, [allVehicle]);

  useEffect(() => {
    if (singleDriver) {
      DriverData.first_name = singleDriver.first_name;
      DriverData.last_name = singleDriver.last_name;
      DriverData.email = singleDriver.email;
      DriverData.phone = singleDriver.phone;
      DriverData.work_status = singleDriver.work_status;
      var createdByVal = singleDriver?.created_by?.username + ' ' + moment(singleDriver?.createdAt).format(
        "DD-MM-YYYY"
      );
      setCreatedByVal(createdByVal);
      let temp = [];
      singleDriver?.vehicle &&
        singleDriver?.vehicle.map((vehicledata) => {
          allVehicle?.results?.map((data) => {
            if (data.id == vehicledata.id) {
              temp.push({
                id: data?.id,
                name: data?.vehicle_name,
              });
            }
          });
        });
      DriverData.vehicle = temp;
      setDriverVehicle(temp);
      let tempcustomers = [];
      singleDriver?.customer &&
      singleDriver?.customer.map((vehicledata) => {
          console.log("check not ggeting -=-> ", vehicledata,allCustomer?.results);
          allCustomer?.results?.map((data) => {
            if (data.id == vehicledata.id) {
              tempcustomers.push({
                id: data?.id,
                name: data?.customer_name,
              });
            }
          });
        });
      DriverData.customer = tempcustomers;
      setEditDriverCustomer(tempcustomers);
      setDriverData({ ...DriverData });
    }
  }, [singleDriver]);

  const handleRemoveGroupedLocation = (id) => {
    setDriverVehicle((locationTypeGroupLocation) =>
      locationTypeGroupLocation.filter((locationGroupLoc) => {
        return locationGroupLoc.id !== id;
      })
    );
  };

  //Input Form Fields
  const [DriverData, setDriverData] = useState({
    email: "",
    first_name: "",
    last_name: "",
    phone: "",
    work_status: "Off Work",
    vehicle: [],
    customer: []
  });

  const createDriver = (ButtonType) => {
    let requiredCheck = false;
    if (DriverData.first_name == "") {
      toast.error("Please Enter First Name!");
      requiredCheck = true;
    }
    if (DriverData.last_name === "") {
      toast.error("Please Enter Last Name!");
      requiredCheck = true;
    }
    if (DriverData.email === "") {
      toast.error("Please Enter Email!");
      requiredCheck = true;
    }
    if (DriverData.phone === "") {
      toast.error("Please Enter Phone!");
      requiredCheck = true;
    }
    // if (DriverData.work_status === "") {
    //   toast.error("Please Select Work Statu!");
    //   requiredCheck = true;
    // }
    if (requiredCheck) {
      return false;
    }
    setbuttonType(ButtonType);
    let tempVehicle = [];
    DriverVehicle && DriverVehicle?.map((data) => tempVehicle.push(data.id));

    DriverData.vehicle = tempVehicle;

    let tempCustomers = [];
    Customers &&
    Customers?.map((data) => tempCustomers.push(data.id));
    DriverData.customer = tempCustomers;
    // if (AssignVehicle === []) {
    //   toast.error("Please Select Assign Vehicle!");
    //   requiredCheck = true;
    // }
    // if (GroupVehicle === []) {work_status: "Off Work",
    //   toast.error("Please Select Group Vehicle!");
    //   requiredCheck = true;
    // }
    dispatch(saveDriver(DriverData));

    // addDriverHandleClose()
  };

  useEffect(() => {
    if (AddedDriver === 201) {
      toast.success("Driver Added Sucessfully.");
      if (buttonType === "saveandadd") {
      } else {
        addDriverHandleClose();
      }
      DriverData.email = "";
      DriverData.first_name = "";
      DriverData.last_name = "";
      DriverData.phone = "";
      DriverData.work_status = "";
      DriverData.vehicle = [];
      DriverData.customer = [];
      setDriverVehicle([]);
      setDriverData({ ...DriverData });
      dispatch(getDrivers());
      dispatch(setInitialVal());
    }
  }, [AddedDriver]);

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
        setSelectedLocationGroup(selectedLocation);
        setbuttonVisible(true);
      } else {
        setbuttonVisible(false);
      }
    } else {
      setbuttonVisible(false);
    }
  }, [CheckboxList]);

  const handleRemoveGroupedVehicle = (id) => {
    setDriverVehicle((locationTypeGroupLocation) =>
      locationTypeGroupLocation.filter((locationGroupLoc) => {
        return locationGroupLoc.id !== id;
      })
    );
  };
  // End Add Driver function

  /* start checkbox */
  const handleAllChange = (e) => {
    let newDatas = [];
    DriverGroupTableData?.map((data) => {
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

  /* end checkbox */

  const DriverGroupTableData = useMemo(() => {
    const firstPageIndex = (CurrentPageLocationTypes - 1) * PageSize;
    const lastPageIndex = firstPageIndex + PageSize;
    return allDrivers?.results?.slice(firstPageIndex, lastPageIndex);
  }, [CurrentPageLocationTypes, allDrivers]);

  const handleMultipleDriverDelete = () => {
    const Ids = SelectedLocationGroup.join(",");
    dispatch(deleteMultipleDriver(Ids));
  };

  useEffect(() => {
    if (SuccessDeleteDriver === 204) {
      dispatch(getDrivers());
      setShowMultipleDeleteModal(false);
      dispatch(setInitialVal());
      clearAllCheckbox();
      toast.success("Drivers Deleted Successfully");
    }
  }, [SuccessDeleteDriver]);

  useEffect(() => {
    let temp = [];
    allCustomer?.results?.map((data) => {
      temp.push({
        id: data.id,
        name: data.customer_name,
      });
    });
    setCustomersOptions(temp);
  }, [allCustomer]);

  return (
    <>
      <div className="dashboard-view">
        <Container fluid>
          <Row>
            <Col lg={12}>
              <Header />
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
                      <Form.Control
                        type="search"
                        placeholder="Search Location Types"
                      />
                    </Form.Group>
                    <Button
                      variant=""
                      className="btn btn-filter"
                      onClick={() => setshowFilterModal(true)}
                    >
                      <HiFilter /> Filter
                    </Button>

                    <Modal
                      show={showFilterModal}
                      className="new-wastemgmt-model filter"
                      onHide={handleFilterModalClose}
                    >
                      <Modal.Header closeButton>
                        <Modal.Title>Filter Options</Modal.Title>
                      </Modal.Header>
                      <Modal.Body>
                        <Form>
                          <Row>
                            <Col lg={12}>
                              <Form.Group className=" " controlId="">
                                <Form.Label>Location Type</Form.Label>
                                <Form.Select aria-label="Default select example">
                                  <option>Select Type</option>
                                  <option value="1">One</option>
                                  <option value="2">Two</option>
                                  <option value="3">Three</option>
                                </Form.Select>
                              </Form.Group>
                            </Col>

                            <Col lg={12} className="my-3">
                              <Form.Label>Created By</Form.Label>
                              <Form.Select>
                                <option>Select</option>
                                <option>1</option>
                              </Form.Select>
                            </Col>
                          </Row>
                        </Form>
                      </Modal.Body>
                      <Modal.Footer>
                        <div className="model-footer-right">
                          <Button
                            className="btn-null"
                            variant=""
                            onClick={() => handleFilterModalClose}
                          >
                            Reset
                          </Button>
                          <Button
                            className="btn-fill"
                            variant=""
                            onClick={() => handleClose}
                          >
                            Apply
                          </Button>
                        </div>
                      </Modal.Footer>
                    </Modal>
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
                      CheckIsItAccessible("add", "driver") && (
                      <Button
                        variant=""
                        className="btn btn-fill"
                        onClick={() => {
                          addDriverHandleShow();
                          setDriverData({
                            email: "",
                            first_name: "",
                            last_name: "",
                            phone: "",
                            work_status: "Off Work",
                            vehicle: [],
                          });
                          dispatch(getAllVehicles());
                          dispatch(getAllCustomers());
                        }}
                      >
                        <MdOutlineAdd /> Add Driver
                      </Button>)
                    )}

                    <Modal
                      className="new-wastemgmt-model"
                      show={addDriverShow}
                      onHide={addDriverHandleClose}
                    >
                      <Modal.Header closeButton>
                        <Modal.Title>Add New Driver</Modal.Title>
                      </Modal.Header>
                      <Modal.Body>
                        <Form>
                          <Row>
                            <Col lg={6}>
                              <Form.Group className="mb-3" controlId="">
                                <Form.Label>First Name</Form.Label>
                                <Form.Control
                                  type="name"
                                  placeholder="First Name Here"
                                  value={DriverData.first_name}
                                  onChange={(e) =>
                                    setDriverData({
                                      ...DriverData,
                                      first_name: e.target.value,
                                    })
                                  }
                                />
                              </Form.Group>
                            </Col>
                            <Col lg={6}>
                              <Form.Group className="mb-3" controlId="">
                                <Form.Label>Last Name</Form.Label>
                                <Form.Control
                                  type="name"
                                  placeholder="Last Name Here"
                                  value={DriverData.last_name}
                                  onChange={(e) =>
                                    setDriverData({
                                      ...DriverData,
                                      last_name: e.target.value,
                                    })
                                  }
                                />
                              </Form.Group>
                            </Col>
                            <Col lg={6}>
                              <Form.Group className="mb-3" controlId="">
                                <Form.Label>Email</Form.Label>
                                <Form.Control
                                  type="name"
                                  placeholder="Email  Here"
                                  value={DriverData.email}
                                  onChange={(e) =>
                                    setDriverData({
                                      ...DriverData,
                                      email: e.target.value,
                                    })
                                  }
                                />
                              </Form.Group>
                            </Col>
                            <Col lg={6}>
                              <Form.Group className="mb-3" controlId="">
                                <Form.Label>Phone</Form.Label>
                                <Form.Control
                                  type="name"
                                  placeholder="Phone Here"
                                  value={DriverData.phone}
                                  onChange={(e) =>
                                    setDriverData({
                                      ...DriverData,
                                      phone: e.target.value,
                                    })
                                  }
                                />
                              </Form.Group>
                            </Col>
                            <Col lg={6}>
                              <Form.Group className="mb-3" controlId="">
                                <Form.Label>Work Status</Form.Label>
                                <Form.Select
                                  onChange={(e) =>
                                    setDriverData({
                                      ...DriverData,
                                      work_status: e.target.value,
                                    })
                                  }
                                  value={DriverData?.work_status}
                                >
                                  <option disabled value="">
                                    Select status
                                  </option>
                                  <option value="Off Work">Off Work</option>
                                  <option value="On Duty">On Duty</option>
                                </Form.Select>
                              </Form.Group>
                            </Col>
                            <Row>
                              <Col lg={6}>
                                <Form.Group className="" controlId="">
                                  <Form.Label>Assign Vehicle(s)</Form.Label>
                                  <div className="custom-search">
                                    <Multiselect
                                      options={Vehicles}
                                      displayValue="name"
                                      selectedValues={DriverVehicle}
                                      onSelect={(data) =>
                                        setDriverVehicle(data)
                                      }
                                      onRemove={(data) =>
                                        setDriverVehicle(data)
                                      }
                                    />
                                    <button className="add-location-btn">
                                      {" "}
                                      <img src={addLocation} />
                                    </button>
                                  </div>
                                </Form.Group>
                                {CheckIsItAccessible("assignCustomer", "zone_group") && (<><br/>
                                  <Form.Group className="" controlId="">
                                    <Form.Label>Assign Customer(s)</Form.Label>
                                    <Multiselect
                                      options={CustomersOptions}
                                      displayValue="name"
                                      selectedValues={Customers}
                                      onSelect={(data) => setCustomers(data)}
                                      onRemove={(data) => setCustomers(data)}
                                      // disable={ActionType=='view'}
                                    />
                                  </Form.Group></>
                                )}
                              </Col>
                              <Col lg={6}>
                                <Form.Group
                                  className="mb-3 zone-type-created"
                                  controlId=""
                                >
                                  <Form.Label>Grouped Vehicles</Form.Label>
                                  <div className="grouped-locations-box">
                                    {DriverVehicle.length > 0 &&
                                      DriverVehicle.map((locadata) => (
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
                          </Row>
                        </Form>
                      </Modal.Body>
                      <Modal.Footer>
                        <div className="model-footer-left">
                          <Button
                            className="btn-null"
                            variant=""
                            onClick={addDriverHandleClose}
                          >
                            Cancel
                          </Button>
                        </div>
                        <div className="model-footer-right">
                          <Button
                            className="btn-outline"
                            variant=""
                            onClick={() => createDriver("saveandadd")}
                          >
                            Save & Add Another
                          </Button>
                          <Button
                            className="btn-fill"
                            variant=""
                            onClick={() => createDriver("save")}
                          >
                            Create
                          </Button>
                        </div>
                      </Modal.Footer>
                    </Modal>
                  </div>
                </div>
                <div className="dashboard-table driver-list-table">
                  <Table>
                    <thead>
                      <tr>
                        <th>
                          <Form.Check
                            className="table-check-box"
                            aria-label="option 1"
                            onChange={(e) => handleAllChange(e)}
                          />{" "}
                        </th>
                        <th>Driver Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Work Status</th>
                        <th>CREATED BY</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {DriverGroupTableData?.map((data) => {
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
                                <p className="driver-name">
                                  {data?.first_name}
                                </p>
                              </td>
                              <td>{data?.email}</td>
                              <td>{data?.phone}</td>
                              <td>
                                <span
                                  className={
                                    data?.work_status === "Off Work"
                                      ? "work-status-badge work-off"
                                      : "work-status-badge work-on"
                                  }
                                >
                                  {data?.work_status}
                                </span>
                              </td>
                              <td>{data?.created_by.username}</td>
                              <td>
                                <Dropdown className="action-dropdown">
                                  <Dropdown.Toggle
                                    variant=""
                                    id="dropdown-basic"
                                  >
                                    Action
                                  </Dropdown.Toggle>
                                  <Dropdown.Menu>
                                  {CheckIsItAccessible("view", "driver") && (
                                    <Dropdown.Item
                                      onClick={() => {
                                        EditViewGroup("view", data.id);
                                      }}
                                    >
                                      View
                                    </Dropdown.Item>)}
                                    {CheckIsItAccessible("edit", "customer_type") && (
                                    <Dropdown.Item
                                      onClick={() => {
                                        EditViewGroup("edit", data.id);
                                      }}
                                    >
                                      Edit
                                    </Dropdown.Item>)}
                                    {CheckIsItAccessible("delete", "customer_type") && (
                                    <Dropdown.Item
                                      onClick={() => {
                                        EditViewGroup("delete", data.id);
                                      }}
                                    >
                                      Delete
                                    </Dropdown.Item>)}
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
                        currentPage={CurrentPageLocationTypes}
                        totalCount={allDrivers?.results?.length}
                        pageSize={PageSize}
                        onPageChange={(page) =>
                          setCurrentPageLocationTypes(page)
                        }
                      />
                    </Col>
                  </Row>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
        <ToastContainer />
        {/* View Modal */}
        <Modal
          className="new-wastemgmt-model model-outline"
          show={viewAction ? ViewDriverModalShow : EditDriverModalShow}
          onHide={() => {
            setEditDriverModalShow(false);
            setViewDriverModalShow(false);
          }}
        >
          <Modal.Header closeButton>
            <Modal.Title>
              {viewAction && !editAction ? "View  Driver" : "Edit Details"}
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Row>
                <Col lg={6}>
                  <Form.Group className="mb-3" controlId="">
                    <Form.Label>First Name</Form.Label>
                    <Form.Control
                      type="name"
                      placeholder="First Name Here"
                      value={DriverData?.first_name}
                      readOnly={viewAction}
                      defaultValue={DriverData?.first_name}
                      onChange={(e) => {
                        DriverData.first_name = e.target.value;
                        setDriverData({ ...DriverData });
                      }}
                    />
                  </Form.Group>
                </Col>
                <Col lg={6}>
                  <Form.Group className="mb-3" controlId="">
                    <Form.Label>Last Name</Form.Label>
                    <Form.Control
                      type="name"
                      placeholder="Last Name Here"
                      value={DriverData?.last_name}
                      readOnly={viewAction}
                      defaultValue={DriverData?.last_name}
                      onChange={(e) => {
                        DriverData.last_name = e.target.value;
                        setDriverData({ ...DriverData });
                      }}
                    />
                  </Form.Group>
                </Col>
                <Col lg={6}>
                  <Form.Group className="mb-3" controlId="">
                    <Form.Label>Email</Form.Label>
                    <Form.Control
                      type="name"
                      placeholder="Email  Here"
                      value={DriverData?.email}
                      readOnly={viewAction}
                      defaultValue={DriverData?.email}
                      onChange={(e) => {
                        DriverData.email = e.target.value;
                        setDriverData({ ...DriverData });
                      }}
                    />
                  </Form.Group>
                </Col>
                <Col lg={6}>
                  <Form.Group className="mb-3" controlId="">
                    <Form.Label>Phone</Form.Label>
                    <Form.Control
                      type="name"
                      placeholder="Phone Here"
                      value={DriverData?.phone}
                      readOnly={viewAction}
                      defaultValue={DriverData?.phone}
                      onChange={(e) => {
                        DriverData.phone = e.target.value;
                        setDriverData({ ...DriverData });
                      }}
                    />
                  </Form.Group>
                </Col>
                <Col lg={6}>
                  <Form.Group className="mb-3" controlId="">
                    <Form.Label>Work Status</Form.Label>
                    <Form.Select
                      onChange={(e) => {
                        DriverData.work_status = e.target.value;
                        setDriverData({ ...DriverData });
                      }}
                      value={DriverData?.work_status}
                    >
                      <option value="">Select status</option>
                      <option value="Off Work">Off Work</option>
                      <option value="On Duty">On Duty</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Row>
                  {!viewAction && editAction ? (
                    <Col lg={6}>
                      <Form.Group className="" controlId="">
                        <Form.Label>Assign Vehicle(s)</Form.Label>
                        <div className="custom-search">
                          <Multiselect
                            options={Vehicles}
                            displayValue="name"
                            selectedValues={DriverVehicle}
                            onSelect={(data) => setDriverVehicle(data)}
                            onRemove={(data) => setDriverVehicle(data)}
                          />
                          <button className="add-location-btn">
                            {" "}
                            <img src={addLocation} />
                            {console.log(
                              DriverVehicle,
                              "DriverVehicle",
                              DriverVehicle.vehicle
                            )}
                          </button>
                        </div>
                      </Form.Group>
                      {CheckIsItAccessible("assignCustomer", "zone_group") && (<><br/>
                                  <Form.Group className="" controlId="">
                                    <Form.Label>Assign Customer(s)</Form.Label>
                                    <Multiselect
                                      options={CustomersOptions}
                                      displayValue="name"
                                      selectedValues={EditDriverCustomer}
                                      onSelect={(data) => setEditDriverCustomer(data)}
                                      onRemove={(data) => setEditDriverCustomer(data)}
                                      disable={viewAction}
                                    />
                                  </Form.Group></>
                                )}
                    </Col>
                  ) : (
                    ""
                  )}
                  <Col lg={viewAction && !editAction ? 12 : 6}>
                    <Form.Group className="mb-3 zone-type-created" controlId="">
                      <Form.Label>Assigned Vehicles</Form.Label>
                      <div className="grouped-locations-box">
                        {DriverVehicle.length > 0 &&
                          DriverVehicle.map((drive) => (
                            <div className="grouped-locations-list">
                              <h3>Vehicle 1</h3>
                              <p>Vehicle Type</p>
                              <a
                                href="#"
                                className="location-list-close-icon"
                                onClick={() =>
                                  handleRemoveGroupedLocation(drive.id)
                                }
                              >
                                <img src={closeIcon} alt="" />
                              </a>
                            </div>                                                      
                          ))}
                          {DriverVehicle.length > 0 &&
                          DriverVehicle.map((drive) => (
                            <div className="grouped-locations-list">
                              <h3>Vehicle 2</h3>
                              <p>Vehicle Type</p>
                              <a
                                href="#"
                                className="location-list-close-icon"
                                onClick={() =>
                                  handleRemoveGroupedLocation(drive.id)
                                }
                              >
                                <img src={closeIcon} alt="" />
                              </a>
                            </div>                                                      
                          ))}
                          {DriverVehicle.length > 0 &&
                          DriverVehicle.map((drive) => (
                            <div className="grouped-locations-list">
                              <h3>Vehicle 3</h3>
                              <p>Vehicle Type</p>
                              <a
                                href="#"
                                className="location-list-close-icon"
                                onClick={() =>
                                  handleRemoveGroupedLocation(drive.id)
                                }
                              >
                                <img src={closeIcon} alt="" />
                              </a>
                            </div>                                                      
                          ))}
                      </div>
                    </Form.Group>
                  </Col>
                </Row>
                {/* {viewAction && CheckIsItAccessible("assignCustomer", "zone_group") && (
                <Col lg={6}>
                  <Form.Label>Assign Customer(s)</Form.Label>
                  <Multiselect
                    options={CustomersOptions}
                    displayValue="name"
                    selectedValues={EditDriverCustomer}
                    onSelect={(data) => setEditDriverCustomer(data)}
                    onRemove={(data) => setEditDriverCustomer(data)}
                    disable={viewAction}
                  />
                </Col>
                )} */}
                {/* {viewAction && !editAction ? (
                  <Col lg={6}>
                    <Form.Group className="mt-3" controlId="">
                      <Form.Label>Created by</Form.Label>
                      <Form.Control
                        type="name"
                        placeholder=""
                        value={singleDriver?.created_by?.username}
                        defaultValue={singleDriver?.created_by?.username}              
                      />
                    </Form.Group>
                  </Col>
                ) : (
                  ""
                )} */}
                <Col lg={6}>
                  <Form.Group className="mb-3" controlId="">
                    <Form.Label>Created by</Form.Label>
                    <Form.Control
                      className="custom-input"
                      type="name"
                      placeholder="Admin 23-08-2022"
                      readOnly
                      value={CreatedByVal}
                    />
                  </Form.Group>
                </Col>
              </Row>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <div className="model-footer-left">
              <Button
                className="btn-null"
                variant=""
                onClick={() => {
                  viewAction && !editAction
                    ? setViewDriverModalShow(false)
                    : setEditDriverModalShow(false);
                }}
              >
                {" "}
                Cancel{" "}
              </Button>
            </div>
            <div className="model-footer-right">
            {CheckIsItAccessible("delete", "driver") && (
              <Button
                className="btn-outline"
                variant=""
                onClick={() => {
                  setDeleteDriverModalShow(true);
                  // setViewDriverModalShow(false);
                }}
              >
                {" "}
                Delete{" "}
              </Button>)}
              {viewAction && !editAction && CheckIsItAccessible("edit", "driver") ? (
                <Button
                  className="btn-fill"
                  variant=""
                  onClick={() => {
                    setviewAction(false);
                    EditViewGroup("edit", DriverID);
                  }}
                >
                  {" "}
                  Edit{" "}
                </Button>
              ) : (
                ""
              )}
              {!viewAction && editAction ? (
                <Button
                  className="btn-fill"
                  variant=""
                  onClick={() => {
                    editDriver(DriverID, DriverData);
                  }}
                >
                  {" "}
                  Save{" "}
                </Button>
              ) : (
                ""
              )}
            </div>
          </Modal.Footer>
        </Modal>

        {/* delete modal */}
        <Modal
          className="delete-location"
          show={DeleteDriverModalShow}
          onHide={() => setDeleteDriverModalShow(false)}
        >
          <Modal.Header closeButton>
            <Modal.Title>Delete Driver Details</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {" "}
            Are you sure you want to delete this Driver?{" "}
          </Modal.Body>
          <Modal.Footer>
            <Button
              variant=""
              className="btn-null"
              onClick={() => setDeleteDriverModalShow(false)}
            >
              {" "}
              Cancel
            </Button>
            <Button
              variant=""
              className="delete"
              onClick={() => deleteDriver(DriverID)}
            >
              Delete
            </Button>
          </Modal.Footer>
        </Modal>

        <Modal
          className="delete-location"
          show={ShowMultipleDeleteModal}
          onHide={handleMultipleDeleteModalClose}
        >
          <Modal.Header closeButton>
            <Modal.Title>Delete Location</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            Are you sure you want to delete all selected Location groups?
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
              onClick={handleMultipleDriverDelete}
            >
              Delete
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </>
  );
}

export default Drivers;
