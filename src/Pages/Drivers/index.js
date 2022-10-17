import React, { useEffect, useState } from "react";
import { Col, Row, Form, Container, Button, Nav, Modal, Table, Badge, Dropdown, } from "react-bootstrap";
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
import "../../Css/Drivers.css";
import { useDispatch, useSelector } from "react-redux";
import { saveDriver, getDrivers, setInitialVal, getSingleDriver, deleteSingleDriver, updateSingleDriver } from "../../Redux/Action/driverAction";
import { getAllVehicles } from "../../Redux/Action/fleetAction.js";

function Drivers(props) {
  const dispatch = useDispatch()
  const { show, handleClose, handleShow } = props;
  const [viewAction, setviewAction] = useState(false);
  const [editAction, seteditAction] = useState(false);
  const [showFilterModal, setshowFilterModal] = useState(false);
  const handleFilterModalClose = () => setshowFilterModal(false);

  const [addDriverShow, addDriverSetShow] = useState(false);

  const addDriverHandleClose = () => addDriverSetShow(false);
  const addDriverHandleShow = () => addDriverSetShow(true);

  const [showDeleteModal, deleteModaSetShow] = useState(false);

  const deleteModalHandleClose = () => deleteModaSetShow(false);
  const deleteModalhandleShow = () => deleteModaSetShow(true);

  const [EditDriverModalShow, setEditDriverModalShow] = useState(false);
  const [ViewDriverModalShow, setViewDriverModalShow] = useState(false);
  const [DeleteDriverModalShow, setDeleteDriverModalShow] = useState(false);

  const [DriverID, setDriverID] = useState("")

  const [buttonType, setbuttonType] = useState("")
  const [DriverVehicle, setDriverVehicle] = useState([]);
  const [Vehicles, setVehicles] = useState([]);
  const { allVehicle } = useSelector(
    (state) => state.fleetReducer
  );
  const { allDrivers, AddedDriver, singleDriver, deletedDriver, updatedDriver } = useSelector((state) => state.driverReducer);

  useEffect(() => {
    dispatch(getDrivers())
    dispatch(getAllVehicles())
  }, [])
  // start update driver
  const editDriver = (id, DriverData) => {
    console.log("######DriverData", DriverData)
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
    setEditDriverModalShow(false)
    setViewDriverModalShow(false)
    dispatch(updateSingleDriver(id, DriverData))
  }
  useEffect(() => {
    console.log('#######updatedDriver', updatedDriver)
    if (updatedDriver === 200) {
      toast.success("Driver Updated Successfully");
      dispatch(getDrivers())
      setEditDriverModalShow(false);
      setDeleteDriverModalShow(false)
      setViewDriverModalShow(false)
      setDriverID("")
      dispatch(setInitialVal());
      setDriverData({
        email: "", first_name: "", last_name: "", phone: "", work_status: "Off Work", vehicle: []
      })
    }
    console.log("updatedDriver", updatedDriver)
  }, [updatedDriver]);
  // end update driver


  //delete driver
  const deleteDriver = (id) => {
    setDeleteDriverModalShow(false);
    dispatch(deleteSingleDriver(id))
  }

  useEffect(() => {
    if (deletedDriver === 204) {
      toast.success("Driver Deleted Successfully");
      dispatch(getDrivers())
      setEditDriverModalShow(false);
      setDeleteDriverModalShow(false)
      setViewDriverModalShow(false)
      setDriverID("")
      dispatch(setInitialVal());
      dispatch(getDrivers())
      setDriverData({
        email: "", first_name: "", last_name: "", phone: "", work_status: "Off Work", vehicle: []
      })
    }
  }, [deletedDriver]);

  // delete driver

  const EditViewGroup = (type, driver_id) => {
    seteditAction(false);
    setviewAction(false);
    if (type == "edit") {
      setEditDriverModalShow(true)
      setViewDriverModalShow(false)
      setDeleteDriverModalShow(false)
      seteditAction(true)
      setviewAction(false)
    }
    if (type == "view") {
      setEditDriverModalShow(false)
      setViewDriverModalShow(true)
      setDeleteDriverModalShow(false)
      seteditAction(false)
      setviewAction(true)
    }
    if (type == "delete") {
      setDeleteDriverModalShow(true)
      setEditDriverModalShow(false)
      setViewDriverModalShow(false)
    }

    setDriverID(driver_id);
    dispatch(getSingleDriver(driver_id));
    dispatch(getDrivers());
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
      let temp = [];
      singleDriver?.vehicle &&
        singleDriver?.vehicle.map((vehicledata) => {
          allVehicle?.results?.map((data) => {
            if (data.id == vehicledata.id) {
              temp.push({
                id: data?.id,
                name: data?.name,
              });
            }
          });
        });
      DriverData.vehicle = temp;
      setDriverData({ ...DriverData })
    }
  }, [singleDriver]);

  //Input Form Fields
  const [DriverData, setDriverData] = useState({ email: "", first_name: "", last_name: "", phone: "", work_status: "Off Work", vehicle: [] })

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
    setbuttonType(ButtonType)
    let tempVehicle = [];
    DriverVehicle &&
      DriverVehicle?.map((data) => tempVehicle.push(data.id));

    DriverData.vehicle = tempVehicle;
    // if (AssignVehicle === []) {
    //   toast.error("Please Select Assign Vehicle!");
    //   requiredCheck = true;
    // }
    // if (GroupVehicle === []) {work_status: "Off Work",
    //   toast.error("Please Select Group Vehicle!");
    //   requiredCheck = true;
    // }
    dispatch(saveDriver(DriverData))

    // addDriverHandleClose()
  }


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
      setDriverVehicle([]);
      setDriverData({ ...DriverData });
      dispatch(getDrivers());
      dispatch(setInitialVal());
    }
  }, [AddedDriver]);

  const handleRemoveGroupedVehicle = (id) => {
    setDriverVehicle((locationTypeGroupLocation) =>
      locationTypeGroupLocation.filter((locationGroupLoc) => {
        return locationGroupLoc.id !== id;
      })
    );
  };
  // End Add Driver function
  return (
    <>
      <div className="dashboard-view">
        <Container fluid>
          <Row>
            <Col lg={12}>
              <Header />
            </Col>
            <Col lg={12}>
              <Modal className="new-wastemgmt-model" show={show} onHide={handleClose} >
                <Modal.Header closeButton>
                  <Modal.Title>New Location</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Form>
                    <Row>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Name <span className="require-star">*</span>
                          </Form.Label>
                          <Form.Control type="firstname" placeholder="" />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Address <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Control type="name" placeholder="" />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Description <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <FloatingLabel controlId="floatingTextarea2">
                            <Form.Control as="textarea" placeholder="Leave a comment here" style={{ height: "150px" }} />
                          </FloatingLabel>
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Label>
                          Type <span className="require-star">*</span>{" "}
                        </Form.Label>
                        <Form.Select>
                          <option>Default select</option>
                        </Form.Select>
                      </Col>
                      <Col lg={6}>
                        <Form.Label>
                          Geofence radius{" "}
                          <span className="require-star">*</span>{" "}
                        </Form.Label>
                        <Form.Select>
                          <option>500 meters</option>
                          <option>600 meters</option>
                          <option>700 meters</option>
                        </Form.Select>
                        <Form.Text className="text-muted">
                          <Nav.Link>Manual set Radius</Nav.Link>
                        </Form.Text>
                      </Col>
                      <Col lg={6}>
                        <p className="model-text-details">
                          The geofence radius is used to determine the location
                          entries that are associated to this place.
                        </p>
                      </Col>
                      <Col lg={12}>map</Col>
                    </Row>
                  </Form>
                </Modal.Body>
                <Modal.Footer>
                  <div className="model-footer-left">
                    <Button className="btn-null" variant="" onClick={handleClose} >
                      Cancel
                    </Button>
                  </div>
                  <div className="model-footer-right">
                    <Button className="btn-outline" variant="">
                      Save & Add Another
                    </Button>
                    <Button className="btn-fill" variant="" onClick={handleClose} >
                      Save Place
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
                    <Form.Group className="search-box" controlId="formBasicEmail" >
                      <BiSearch />
                      <Form.Control type="search" placeholder="Search Location Types" />
                    </Form.Group>
                    <Button variant="" className="btn btn-filter" onClick={() => setshowFilterModal(true)}>
                      <HiFilter /> Filter
                    </Button>

                    <Modal show={showFilterModal}
                      className="new-wastemgmt-model filter"
                      onHide={handleFilterModalClose}>
                      <Modal.Header closeButton>
                        <Modal.Title>Filter Options</Modal.Title>
                      </Modal.Header>
                      <Modal.Body>
                        <Form>
                          <Row>

                            <Col lg={12}>
                              <Form.Group className=" " controlId="">
                                <Form.Label>
                                  Location Type
                                </Form.Label>
                                <Form.Select aria-label="Default select example">
                                  <option>Select Type</option>
                                  <option value="1">One</option>
                                  <option value="2">Two</option>
                                  <option value="3">Three</option>
                                </Form.Select>
                              </Form.Group>
                            </Col>

                            <Col lg={12} className="my-3">
                              <Form.Label>
                                Created By
                              </Form.Label>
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

                    <Button variant="" className="btn btn-fill"
                      onClick={() => {
                        addDriverHandleShow(); setDriverData({
                          email: "", first_name: "", last_name: "", phone: "", work_status: "Off Work", vehicle: []
                        }); dispatch(getAllVehicles())
                      }}>
                      <MdOutlineAdd /> Add Driver
                    </Button>

                    <Modal className="new-wastemgmt-model" show={addDriverShow} onHide={addDriverHandleClose}                    >
                      <Modal.Header closeButton>
                        <Modal.Title>Add New Driver</Modal.Title>
                      </Modal.Header>
                      <Modal.Body>
                        <Form>
                          <Row>
                            <Col lg={6}>
                              <Form.Group className="mb-3" controlId="">
                                <Form.Label>
                                  First Name
                                </Form.Label>
                                <Form.Control type="name" placeholder="First Name Here" value={DriverData.first_name} onChange={(e) => setDriverData({ ...DriverData, first_name: e.target.value })} />
                              </Form.Group>
                            </Col>
                            <Col lg={6}>
                              <Form.Group className="mb-3" controlId="">
                                <Form.Label>
                                  Last Name
                                </Form.Label>
                                <Form.Control type="name" placeholder="Last Name Here" value={DriverData.last_name} onChange={(e) => setDriverData({ ...DriverData, last_name: e.target.value })} />
                              </Form.Group>
                            </Col>
                            <Col lg={6}>
                              <Form.Group className="mb-3" controlId="">
                                <Form.Label>
                                  Email
                                </Form.Label>
                                <Form.Control type="name" placeholder="Email  Here" value={DriverData.email} onChange={(e) => setDriverData({ ...DriverData, email: e.target.value })} />
                              </Form.Group>
                            </Col>
                            <Col lg={6}>
                              <Form.Group className="mb-3" controlId="">
                                <Form.Label>
                                  Phone
                                </Form.Label>
                                <Form.Control type="name" placeholder="Phone Here" value={DriverData.phone} onChange={(e) => setDriverData({ ...DriverData, phone: e.target.value })} />
                              </Form.Group>
                            </Col>
                            <Col lg={6}>
                              <Form.Group className="mb-3" controlId="">
                                <Form.Label>Work Status</Form.Label>
                                <Form.Select
                                  onChange={(e) => setDriverData({ ...DriverData, work_status: e.target.value })}
                                  value={DriverData?.work_status}
                                >
                                  <option disabled value="">Select status</option>
                                  <option value="Off Work">Off Work</option>
                                  <option value="On Duty">On Duty</option>
                                </Form.Select>
                              </Form.Group>
                            </Col>
                            <Row>
                              <Col lg={6}>
                                <Form.Group className="" controlId="">
                                  <Form.Label>
                                    Assign Vehicle(s)
                                  </Form.Label>
                                  <div className="custom-search">
                                    <Multiselect options={Vehicles}
                                      displayValue="name"
                                      selectedValues={DriverVehicle}
                                      onSelect={(data) => setDriverVehicle(data)}
                                      onRemove={(data) => setDriverVehicle(data)} />
                                    <button className="add-location-btn"> <img src={addLocation} /></button>
                                  </div>
                                </Form.Group>
                              </Col>
                              <Col lg={6}>
                                <Form.Group className="mb-3 zone-type-created" controlId="">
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
                                              handleRemoveGroupedVehicle(locadata.id)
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
                          <Button className="btn-outline" variant="" onClick={() => createDriver("saveandadd")}>
                            Save & Add Another
                          </Button>
                          <Button
                            className="btn-fill" variant="" onClick={() => createDriver("save")}>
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
                        <th><Form.Check className="table-check-box" aria-label="option 1" />  </th>
                        <th>Driver Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Work Status</th>
                        <th>CREATED BY</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {allDrivers?.results?.map((data) => {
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
                                <p className="driver-name">{data?.first_name}</p>
                              </td>
                              <td>{data?.email}</td>
                              <td>{data?.phone}</td>
                              <td>
                                <span className={data?.work_status === "Off Work" ? "work-status-badge work-off" : "work-status-badge work-on"}>{data?.work_status}</span>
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
                                    <Dropdown.Item onClick={() => { EditViewGroup("view", data.id) }}>View</Dropdown.Item>
                                    <Dropdown.Item onClick={() => { EditViewGroup("edit", data.id) }}>Edit</Dropdown.Item>
                                    <Dropdown.Item onClick={() => { EditViewGroup("delete", data.id) }}>Delete</Dropdown.Item>
                                  </Dropdown.Menu>
                                </Dropdown>
                              </td>
                            </tr>
                          </>
                        )
                      })}
                    </tbody>
                  </Table>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
        <ToastContainer />
        {/* View Modal */}
        <Modal className="new-wastemgmt-model model-outline"
          show={viewAction ? ViewDriverModalShow : EditDriverModalShow}
          onHide={() => { setEditDriverModalShow(false); setViewDriverModalShow(false) }}
        >
          <Modal.Header closeButton>
            <Modal.Title>{viewAction && !editAction ? "Driver Details" : "Edit Details"}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Row>
                <Col lg={6}>
                  <Form.Group className="mb-3" controlId="">
                    <Form.Label>
                      First Name
                    </Form.Label>
                    <Form.Control type="name"
                      placeholder="First Name Here"
                      value={DriverData?.first_name}
                      readOnly={viewAction}
                      defaultValue={DriverData?.first_name}
                      onChange={(e) => { DriverData.first_name = e.target.value; setDriverData({ ...DriverData }) }}
                    />
                  </Form.Group>
                </Col>
                <Col lg={6}>
                  <Form.Group className="mb-3" controlId="">
                    <Form.Label>
                      Last Name
                    </Form.Label>
                    <Form.Control type="name"
                      placeholder="Last Name Here"
                      value={DriverData?.last_name}
                      readOnly={viewAction}
                      defaultValue={DriverData?.last_name}
                      onChange={(e) => { DriverData.last_name = e.target.value; setDriverData({ ...DriverData }) }} />
                  </Form.Group>
                </Col>
                <Col lg={6}>
                  <Form.Group className="mb-3" controlId="">
                    <Form.Label>
                      Email
                    </Form.Label>
                    <Form.Control type="name" placeholder="Email  Here" value={DriverData?.email}
                      readOnly={viewAction}
                      defaultValue={DriverData?.email}
                      onChange={(e) => { DriverData.email = e.target.value; setDriverData({ ...DriverData }) }} />
                  </Form.Group>
                </Col>
                <Col lg={6}>
                  <Form.Group className="mb-3" controlId="">
                    <Form.Label>
                      Phone
                    </Form.Label>
                    <Form.Control type="name" placeholder="Phone Here" value={DriverData?.phone}
                      readOnly={viewAction}
                      defaultValue={DriverData?.phone}
                      onChange={(e) => { DriverData.phone = e.target.value; setDriverData({ ...DriverData }) }} />
                  </Form.Group>
                </Col>
                <Col lg={6}>
                  <Form.Group className="mb-3" controlId="">
                    <Form.Label>Work Status</Form.Label>
                    <Form.Select
                      onChange={(e) => { DriverData.work_status = e.target.value; setDriverData({ ...DriverData }) }}
                      value={DriverData?.work_status}
                    >
                      <option value="">Select status</option>
                      <option value="Off Work">Off Work</option>
                      <option value="On Duty">On Duty</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Row>
                  <Col lg={6}>
                    <Form.Group className="" controlId="">
                      <Form.Label>
                        Assign Vehicle(s)
                      </Form.Label>
                      <div className="custom-search">
                        <Multiselect options={Vehicles}
                          displayValue="name"
                          selectedValues={DriverVehicle}
                          onSelect={(data) => setDriverVehicle(data)}
                          onRemove={(data) => setDriverVehicle(data)} />
                        <button className="add-location-btn"> <img src={addLocation} />{console.log(DriverVehicle, "DriverVehicle", DriverVehicle.vehicle)}</button>
                      </div>
                    </Form.Group>
                  </Col>
                  <Col lg={6}>
                    <Form.Group className="mb-3 zone-type-created" controlId="">
                      <Form.Label>Grouped Vehicles</Form.Label>
                      <div className="grouped-locations-box">
                        {DriverVehicle.length > 0 &&
                          DriverVehicle.map((drive) => (
                            <div className="grouped-locations-list">
                              <h3>{drive.name}</h3>
                              {/* <Tooltip title={locadata.address}>
                                <div className="grouped-address-cite">
                                  <span>{locadata.address}</span>
                                </div>
                              </Tooltip> */}

                              {/* <a href="#" className="location-list-close-icon">
                                    <img src={LocationClose} alt="" />
                                  </a> */}
                            </div>
                          ))}
                      </div>
                    </Form.Group>
                  </Col>
                </Row>
                <Col lg={6}>
                  <Form.Group className="mt-3" controlId="">
                    <Form.Label>
                      Created by
                    </Form.Label>
                    <Form.Control type="name" placeholder="" value={singleDriver?.created_by?.username}
                      defaultValue={singleDriver?.created_by?.username}
                      readOnly={true} />
                  </Form.Group>
                </Col>

              </Row>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <div className="model-footer-left">
              <Button className="btn-null" variant="" onClick={() => { viewAction && !editAction ? setViewDriverModalShow(false) : setEditDriverModalShow(false) }}> Cancel </Button>
            </div>
            <div className="model-footer-right">
              <Button className="btn-outline" variant="" onClick={() => { setDeleteDriverModalShow(true), setViewDriverModalShow(false) }}>  Delete  </Button>
              <Button className="btn-fill" variant="" onClick={() => { setviewAction(false); editAction ? editDriver(DriverID, DriverData) : null }} > Edit </Button>
            </div>
          </Modal.Footer>
        </Modal >

        {/* delete modal */}
        <Modal className="delete-location" show={DeleteDriverModalShow} onHide={() => setDeleteDriverModalShow(false)}>
          <Modal.Header closeButton>
            <Modal.Title>Delete Driver Details</Modal.Title>
          </Modal.Header>
          <Modal.Body> Are you sure you want to delete this Driver?  </Modal.Body>
          <Modal.Footer>
            <Button variant="" className="btn-null" onClick={() => setDeleteDriverModalShow(false)}>  Cancel</Button>
            <Button variant="" className="delete" onClick={() => deleteDriver(DriverID)}>Delete</Button>
          </Modal.Footer>
        </Modal>
      </div >
    </>
  );
}

export default Drivers;
