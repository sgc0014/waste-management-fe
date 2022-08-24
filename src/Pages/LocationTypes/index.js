import React, { useEffect, useMemo, useState } from "react";
// import { useEffect, useMemo, useState } from "react";
import {
  Col,
  Row,
  Form,
  Container,
  Button,
  Nav,
  Modal,
  Table,
  Pagination,
  Dropdown,
} from "react-bootstrap";
import AddressGoogleMap from "../../Components/Map/AddressGoogleMap";
import axios from "axios";
import LocationHereMap from "../../Components/Map/LocationHereMap";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import { DataTable } from "../../Components";
import { DisplayMapFC } from "../../Components/Map/DisplayMapFC";
import Header from "../../Components/Header";
import { BiSearch } from "react-icons/bi";
import { MdOutlineAdd } from "react-icons/md";
import { HiFilter } from "react-icons/hi";
import addIcon from "../../assets/images/add-icon.svg";
import addIconColor from "../../assets/images/add-iconColor.svg";
import autoLocation from "../../assets/images/autoLocation.svg";
import { ToastContainer, toast } from "react-toastify";
import CustomPagination from "../../CustomPagination";
import "react-toastify/dist/ReactToastify.css";
// import Snackbar from "@material-ui/core/Snackbar";
// import "../../Css/LocationTable.css";
import "../../Css/LocationTypes.css";

function LocationTypes(props) {
  // All Urls

  let SERVER_URL = "http://132.145.149.69:8000";
  console.log(process.env);
  const baseURL = `http://132.145.149.69:8000/api/user/login/`;
  const baseLocationTypeurl = `http://132.145.149.69:8000/api/location/addLocationType/`;
  // const baseURL = "http://132.145.149.69:8000/api/location/addLocationType/";
  const allLocationTypesUrl = `http://132.145.149.69:8000/api/location/allLocationTypes/`;
  // End All Urls
  let PageSize = 10;
  const [CurrentPageLocationTypes, setCurrentPageLocationTypes] = useState(1);
  const { show, handleClose, handleShow } = props;
  const [showPopup, setshowPopup] = useState(false);
  const [showDeleteModal, setshowDeleteModal] = useState(false);
  const [showEditModal, setshowEditModal] = useState(false);
  const [showFilterModal, setshowFilterModal] = useState(false);
  const [LocationTy, setLcoationTy] = React.useState(null);
  const [getAccessToken, setAccessToken] = React.useState("");
  const [descriptionLocationType, setdescriptionLoationType] = useState("");
  const [nameLocationType, setnameLocationType] = useState("");
  const [locationTypeAttribute, setlocationTypeAttribute] = useState("");
  const visiblePopup = (val) => {
    setshowPopup(val);
  };

  function notifyError() {
    console.log("Hello");
    toast.error("Wow so easy!");
  }

  function notifySuccess() {
    console.log("Hello");
    toast.error("Wow so easy!");
  }
  var Token = "";
  const [openAlert, setOpenAlert] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [allLocationType, setallLocationType] = useState([]);
  const [errors, setErrors] = useState({});
  const handleFilterModalClose = () => setshowFilterModal(false);
  const handleEditModalClose = () => setshowEditModal(false);
  const handleDeleteModalClose = () => setshowDeleteModal(false);

  // var session_url = "http://132.145.149.69:8000/api/user/login/";
  // var uname = "admin@gmail.com";
  // var pass = "admin@123";
  // axios
  //   .post(session_url, {
  //     email: uname,
  //     password: pass,
  //   })
  //   .then(function (response) {
  //     console.log("Authenticated");

  //     console.log("Token : ", response.data);
  //   })
  //   .catch(function (error) {
  //     console.log("Error on Authentication");
  //   });

  useEffect(() => {
    axios
      .post(baseURL, {
        email: "admin@gmail.com",
        password: "admin@123",
      })
      .then((response) => {
        Token = response.data.token.access;
        setAccessToken(Token);
        console.log("Token --> ", Token);

        axios
          .get(`${allLocationTypesUrl}`, {
            headers: {
              Accept: "application/json",
              Authorization: `Bearer ${Token}`,
            },
          })
          .then((response) => {
            console.log("Results : ", response.data.results);
            setallLocationType([...response.data.results]);
            console.log("All Lcoation", response.data);
          });
        // getLocation();
      });
  }, []);

  let config = {
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${getAccessToken}`,
    },
  };

  // Get All Location Types API

  const usersData = {
    name: nameLocationType,
    attribute: locationTypeAttribute,
    description: descriptionLocationType,
  };

  function createLocationTypes() {
    if (
      nameLocationType === "" ||
      descriptionLocationType === "" ||
      locationTypeAttribute === ""
    ) {
      toast.error("Enter Require Value.");
      setErrors({ ...errors, nameLocationType: null });
    } else {
      axios
        .post(baseLocationTypeurl, usersData, config)
        .then((response) => {
          console.log("Response : ", response.data);
          notifySuccess();
          handleClose();
        })
        .catch((error) => {
          notifyError();
        });
    }
    let token = `Bearer ${getAccessToken}`;
    axios.get(`${allLocationTypesUrl}`, config).then((response) => {
      setallLocationType([...response.data]);

      console.log("All Location Types From Save Places", response.data);
    });
  }

  const currentTableData = useMemo(() => {
    const firstPageIndex = (CurrentPageLocationTypes - 1) * PageSize;
    const lastPageIndex = firstPageIndex + PageSize;
    return allLocationType.slice(firstPageIndex, lastPageIndex);
  }, [CurrentPageLocationTypes, allLocationType]);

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
                className="new-wastemgmt-model"
                show={show}
                onHide={handleClose}
              >
                <Modal.Header closeButton>
                  <Modal.Title>Add First LocationType</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Form>
                    <Row>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Location Type Name{" "}
                            <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Control
                            type="text"
                            name="nameLocationType"
                            placeholder="Name Here"
                            onChange={(e) =>
                              setnameLocationType(e.target.value)
                            }
                            value={nameLocationType}
                          />
                          <Form.Control.Feedback type="invalid">
                            {errors.nameLocationType}
                          </Form.Control.Feedback>
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className=" " controlId="">
                          <Form.Label>
                            Location Type Attribute{" "}
                            <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Select
                            aria-label="Default select example"
                            onChange={(e) =>
                              setlocationTypeAttribute(e.target.value)
                            }
                          >
                            <option>Select Attribute </option>

                            <option value="STARTING POINT">
                              STARTING POINT
                            </option>
                            <option value="ENDING POINT">ENDING POINT</option>
                            <option value="DUMPING STATION">
                              DUMPING STATION
                            </option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col lg={12}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Description <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <FloatingLabel controlId="floatingTextarea2">
                            <Form.Control
                              as="textarea"
                              placeholder="Short Description Here (50 words)"
                              style={{ height: "150px" }}
                              onChange={(e) =>
                                setdescriptionLoationType(e.target.value)
                              }
                            />
                          </FloatingLabel>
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
                      onClick={handleClose}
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
                      onClick={createLocationTypes}
                    >
                      {/* Same as */}
                      Save Place
                    </Button>
                  </div>
                </Modal.Footer>
              </Modal>

              <Modal
                show={showEditModal}
                className="new-wastemgmt-model"
                onHide={handleEditModalClose}
              >
                <Modal.Header closeButton>
                  <Modal.Title>Edit Location 01</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Form>
                    <Row>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Name <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Control type="name" placeholder="Name Here" />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className=" " controlId="">
                          <Form.Label>
                            Location Type{" "}
                            <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Select aria-label="Default select example">
                            <option>Select Type</option>
                            <option value="1">One</option>
                            <option value="2">Two</option>
                            <option value="3">Three</option>
                          </Form.Select>
                        </Form.Group>
                        <Form.Text className="text-muted my-2 d-block">
                          <Nav.Link>+ Create New Type</Nav.Link>
                        </Form.Text>
                      </Col>
                      <Col lg={12}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Description <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <FloatingLabel controlId="floatingTextarea2">
                            <Form.Control
                              as="textarea"
                              placeholder="Short Description Here (50 words)"
                              style={{ height: "150px" }}
                            />
                          </FloatingLabel>
                        </Form.Group>
                      </Col>

                      <Col lg={12}>
                        <div className="add-location">
                          <Form.Label>
                            Address <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <img
                            className="auto-location"
                            src={autoLocation}
                            alt=""
                          />
                          <Form.Control type="name" placeholder="" />
                        </div>
                      </Col>

                      {/* <Col lg={12}>
                        
                        <LocationMap />
                      </Col> */}
                      <Col lg={12}>
                        {/* Here  Map Component */}
                        {/* <LocationSearch /> */}
                        <div className="map-control" s>
                          <LocationHereMap />
                          Google Map
                          <AddressGoogleMap />
                        </div>
                        {/* <DisplayMapFC /> */}
                      </Col>
                      <Col lg={6} className="my-3">
                        <Form.Label>
                          Geofence radius{" "}
                          <span className="require-star">*</span>{" "}
                        </Form.Label>
                        <Form.Select>
                          <option>500 meters</option>
                          <option>600 meters</option>
                          <option>700 meters</option>
                        </Form.Select>
                      </Col>
                      <Col lg={6} className="my-3">
                        <p className="model-text-details">
                          The geofence radius is used to determine the location
                          entries that are associated to this place.
                        </p>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>Created by</Form.Label>
                          <Form.Control
                            type="text"
                            placeholder="Supervisor 13-02-2021"
                          />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>Customer(s)</Form.Label>
                          <div className="model-customer-box">
                            <ul>
                              <li>
                                <span class="customer-list mb-1">
                                  Customer 1
                                </span>
                              </li>
                              <li>
                                <span class="customer-list mb-1">
                                  Customer 1
                                </span>
                              </li>
                            </ul>
                          </div>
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
                      onClick={handleEditModalClose}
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
                      onClick={handleClose}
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
                    <Button
                      variant=""
                      className="btn btn-filter ms-2"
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
                            onClick={handleFilterModalClose}
                          >
                            Reset
                          </Button>
                          <Button
                            className="btn-fill"
                            variant=""
                            onClick={handleClose}
                          >
                            Apply
                          </Button>
                        </div>
                      </Modal.Footer>
                    </Modal>
                  </div>
                  <div className="table-top-right">
                    <Button
                      variant=""
                      className="btn btn-opacity"
                      onClick={handleShow}
                    >
                      <img src={addIconColor} alt="" /> Add Group Type
                    </Button>
                    <Button
                      variant=""
                      className="btn btn-opacity"
                      onClick={handleShow}
                    >
                      <img src={addIconColor} alt="" /> Add Location
                    </Button>
                    <Button
                      variant=""
                      className="btn btn-fill"
                      onClick={handleShow}
                    >
                      <img src={addIconColor} alt="" /> Add Location Type
                    </Button>
                  </div>
                </div>
                <div className="dashboard-table location-type">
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
                        <th>Location Type Name</th>
                        <th>Attribute(opt.)</th>
                        <th>DESCRIPTION</th>
                        <th>CREATED BY</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentTableData.map((data, index) => {
                        return (
                          <>
                            <tr>
                              <td>
                                <Form.Check
                                  className="table-check-box"
                                  aria-label="option 1"
                                />
                              </td>
                              {console.log("Data In Table : ", data)}
                              <td>{data.name}</td>
                              <td>{data.attribute}</td>
                              <td>{data.description}</td>
                              <td>{data.created_by.username}</td>
                              <td>
                                <Dropdown className="action-dropdown">
                                  <Dropdown.Toggle
                                    variant=""
                                    id="dropdown-basic"
                                  >
                                    Action
                                  </Dropdown.Toggle>
                                  <Dropdown.Menu>
                                    <Dropdown.Item href="#">View</Dropdown.Item>
                                    <Dropdown.Item
                                      href="#"
                                      onClick={() => setshowEditModal(true)}
                                    >
                                      Edit
                                    </Dropdown.Item>
                                    <Dropdown.Item
                                      href="#"
                                      onClick={() => setshowDeleteModal(true)}
                                    >
                                      Delete
                                    </Dropdown.Item>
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
                        totalCount={allLocationType.length}
                        pageSize={PageSize}
                        onPageChange={(page) => CurrentPageLocationTypes(page)}
                      />
                    </Col>
                    {/* <Col lg={12}>
                      <Pagination>
                        <Pagination.Item>Previous</Pagination.Item>
                        <Pagination.Item>{1}</Pagination.Item>
                        <Pagination.Item active>{2}</Pagination.Item>
                        <Pagination.Item>{3}</Pagination.Item>
                        <Pagination.Item>Next</Pagination.Item>
                      </Pagination>
                    </Col> */}
                  </Row>
                </div>
              </div>
            </Col>
          </Row>
          <Row>
            <Col lg={12}>
              <div className="footer">
                <div className="footer-left">
                  <p>
                    Created by <a href="">Projaix</a>{" "}
                  </p>
                </div>
                <div className="footer-right">
                  <Nav.Link>About</Nav.Link>
                  <Nav.Link>Support</Nav.Link>
                  <Nav.Link>Purchase</Nav.Link>
                </div>
              </div>
            </Col>
          </Row>
          {/* <Snackbar
            open={openAlert}
            autoHideDuration={6000}
            onClose={() => {
              setOpenAlert(true);
            }}
            anchorOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
          >
            <Alert
              onClose={() => {
                setOpenAlert(false);
              }}
              severity={"error"}
            >
              {errorMessage}
            </Alert>
          </Snackbar> */}
          {/* <ToastContainer
            position="top-right"
            autoClose={5000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
          /> */}
          <ToastContainer />
        </Container>
      </div>
    </>
  );
}

export default LocationTypes;
