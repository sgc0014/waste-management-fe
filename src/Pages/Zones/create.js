import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import {
  Col,
  Row,
  Form,
  Container,
  Stack,
  Button,
  Nav,
  Navbar,
  NavLink,
  Modal,
  Pagination,
} from "react-bootstrap";
import Map from "../../Components/Map/index_last";
// import Mapleaflet from "../../Components/Map/Mapleaflet";
import MapboxMap from "../../Components/Map/MapboxMap";
import MapboxMapView from "../../Components/Map/MapboxMapView";
import { DisplayMapFC } from "../../Components/Map/DisplayMapFC";
import { IoNotificationsSharp } from "react-icons/io5";
import { MdOutlineAdd } from "react-icons/md";
import { RiBarChartLine } from "react-icons/ri";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import { BiSearch } from "react-icons/bi";
import { AiOutlineSetting } from "react-icons/ai";
import { RiDeleteBin6Line } from "react-icons/ri";
import { Wrapper } from "@googlemaps/react-wrapper";
import Header from "../../Components/Header";
import zoneIcon from "../../assets/images/activity_zone.svg";
import deleteIcon from "../../assets/images/delete.svg";
import zoneDeleteIcon from "../../assets/images/zone-delete.svg";
import activityZone from "../../assets/images/zone-polygon.svg";
import activityZoneDelete from "../../assets/images/zone-delete-polygon.svg";
import locationicon from "../../assets/images/locationicon.svg";
import zoneMap from "../../assets/images/zone-demo-map.png";
import "../../Css/create.css";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer, toast } from "react-toastify";
const AddZone = (props) => {
  const { show, handleClose, handleShow } = props;
  const baseURL = `http://132.145.149.69:8000/api/user/login/`;
  const allZoneTypesUrl = `http://132.145.149.69:8000/api/zone/allZones/`;
  const [getAccessTokenZoneTypes, setAccessTokenZoneTypes] = React.useState("");
  const [coordinates, setCoordinates] = useState([]);
  const [allZoneTypes, setallZoneTypes] = useState([]);
  const [zone, setZone] = React.useState(null);
  const [ZoneEdit, setZoneEdit] = React.useState(false);
  const [EditId, setEditId] = React.useState("");
  const [ModelShow, setShow] = useState(false);

  const saveModelHandleClose = () => setShow(false);
  const saveModelHandleShow = () => setShow(true);

  var Token = "";
  const demo = {
    gmap2:
      '<iframe src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d65364585.55409236!2d83.7740099433532!3d-0.6795618449940207!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1660046979989!5m2!1sen!2sin" width="300" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>',
    gmap: '<iframe src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d125155.04303516205!2d77.63299624541332!3d11.400639083320366!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1660045610978!5m2!1sen!2sin" width="470" height="400" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>',
  };
  function Iframe(props) {
    return (
      <div
        dangerouslySetInnerHTML={{ __html: props.iframe ? props.iframe : "" }}
      />
    );
  }

  useEffect(() => {
    axios
      .post(baseURL, {
        email: "admin@gmail.com",
        password: "admin@123",
      })
      .then((response) => {
        Token = response.data.token.access;

        setAccessTokenZoneTypes(Token);

        axios
          .get(`${allZoneTypesUrl}`, {
            headers: {
              Accept: "application/json",
              Authorization: `Bearer ${Token}`,
            },
          })
          .then((response) => {
            console.log("Results Zone  Types : ", response.data.results);
            setallZoneTypes([...response.data.results]);
            console.log("All Lcoation", response.data);
          });
        // getLocation();
      });
  }, [zone]);

  function handledeleteZone(deleteId) {
    console.log("Delete Button Activated : ");
    axios
      .delete(
        `http://132.145.149.69:8000/api/zone/accessSingleZones/${deleteId}`,
        config
        // {
        //   headers: {
        //     Accept: "application/json",
        //     Authorization: `Bearer ${getAccessToken}`,
        //   },
        // }
      )
      .then((response) => {
        // setLocationType(response.data);
        // setZoneTypes(response.data);

        toast.error("Location Type Deleted Successfully.");
        setZone(response.data);
        // handleDeleteModalClose();
      });
  }

  // ===============================Start Zone Add================================
  const baseZoneTypesurl = `http://132.145.149.69:8000/api/zone/addZone/`;
  const [zoneTypesName, setZoneTypesName] = useState("");
  let config = {
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${getAccessTokenZoneTypes}`,
    },
  };
  let cordinates_data = { data: coordinates };
  const usersData = {
    polygons: cordinates_data,
    name: zoneTypesName,
    type: 1,

    // description: zoneTypesDescription,
  };

  function createZoneTypes() {
    console.log("Polygon Cordinates: ", coordinates);
    console.log("Zone Data", usersData);

    axios
      .post(baseZoneTypesurl, usersData, config)
      .then((response) => {
        console.log("Response : ", response.data);
        setZone(response.data);
        toast.success("Zone sucessfully added.");
        handleClose();
      })
      .catch((error) => {
        toast.success("Please enter correct details.");
      });
  }

  const handleCoordinates = (val) => {
    setCoordinates(val);
  };

  const handleEditZone = (id) => {
    setZoneEdit(true);
    setEditId(id);
  };

  const handleEditZoneClose = () => {
    setZoneEdit(false);
    setEditId("");
  };

  // ===============================End Zone Add================================
  return (
    <div className="dashboard-view">
      <Container fluid>
        <Row>
          <Col lg={12}>
            <Header />
          </Col>
        </Row>
        <Row className="mt-3">
          <Col lg={5}>
            <div className="zone-list-wrp">
              <div className="zone-top">
                <Form.Group className="search-box" controlId="">
                  <BiSearch />
                  <Form.Control type="search" placeholder="Search" />
                </Form.Group>

                {/* <Button className="zone-btn" onClick={handleShow}> + Add Zone</Button> */}

                <Button className="zone-btn" onClick={handleShow}>
                  {" "}
                  + Add Zone
                </Button>

                <Modal
                  className="new-wastemgmt-model"
                  show={show}
                  onHide={handleClose}
                >
                  <Modal.Header closeButton>
                    <Modal.Title>Add New Zone</Modal.Title>
                  </Modal.Header>
                  <Modal.Body>
                    <Form>
                      <Row>
                        <Col lg={12}>
                          <Form.Group className="location-select" controlId="">
                            <Form.Label>
                              Address <span className="require-star">*</span>{" "}
                            </Form.Label>

                            <Form.Control type="" placeholder="" />

                            <Button
                              text="Allow access"
                              tone=""
                              className="locationicon"
                            >
                              <img src={locationicon} alt="" />
                            </Button>
                          </Form.Group>
                          <p className="location-sub-text">
                            Drag the map marker to point location. Address field
                            given above can be used to search location.
                          </p>
                        </Col>

                        <Col lg={6}>
                          <Form.Group className="mb-3" controlId="">
                            <Form.Label>
                              Zone Name <span className="require-star">*</span>{" "}
                            </Form.Label>
                            <Form.Control
                              type="name"
                              placeholder="Name Here"
                              onChange={(e) => setZoneTypesName(e.target.value)}
                            />
                          </Form.Group>
                        </Col>
                        <Col lg={6}>
                          <Form.Group className=" " controlId="">
                            <Form.Label>
                              Zone Type <span className="require-star">*</span>{" "}
                            </Form.Label>
                            <Form.Select aria-label="Default select example">
                              <option>Select Type</option>
                              <option value="1">One</option>
                              <option value="2">Two</option>
                              <option value="3">Three</option>
                            </Form.Select>
                          </Form.Group>
                        </Col>
                        <Col lg={9}>
                          <div className="button-polygon">
                            <Button variant="" className="btn-dark">
                              <img src={activityZone} alt="" /> Polygon Tool (P)
                            </Button>
                            <Button variant="" className="btn-dark">
                              <img src={activityZoneDelete} alt="" /> Delete
                              Polygon
                            </Button>
                          </div>
                        </Col>
                        <Row>
                          <Col lg={8}>
                            <div className="new-zone-map">
                              <MapboxMap onChange={handleCoordinates} />
                              {/* =======

                              <MapboxMap />
>>>>>>> 430c6bd96c9b23dc9d921776a6872b95fe7d7598 */}
                              {/* <img src={zoneMap} className="img-fluid" alt="" /> */}
                            </div>
                          </Col>
                          {/* <Col lg={4} className="p-0">
                            <div className="properties-selected">
                              <p>Properties Selected</p>
                            </div>
                          </Col> */}
                        </Row>
                      </Row>
                    </Form>
                  </Modal.Body>
                  <Modal.Footer className="modelfooter">
                    <div className="model-footer-left"></div>

                    <div className="model-footer-right">
                      <Button
                        className="btn-null"
                        variant=""
                        onClick={handleClose}
                      >
                        Cancel
                      </Button>
                      <Button
                        className="btn-fill"
                        variant=""
                        onClick={createZoneTypes}
                      >
                        Save
                      </Button>
                    </div>
                  </Modal.Footer>
                </Modal>
              </div>
              <div className="zone-list">
                <ul className="zone-list-data">
                  <li>
                    <div className="left-items">
                      {/* <Form.Check aria-label="option 1" /> */}
                      <p>Zone Name</p>
                    </div>
                    {/* <div className="right-items">
                    <Nav.Link>
                      <AiOutlineSetting />
                    </Nav.Link>
                    <Nav.Link>
                      <RiDeleteBin6Line />
                    </Nav.Link>
                  </div> */}
                  </li>
                  {allZoneTypes.map((data) => {
                    return (
                      <>
                        <li>
                          <div className="left-items">
                            {/* <Form.Check aria-label="option 1" /> */}

                            <p>{data.name}</p>
                          </div>
                          <div className="right-items">
                            <Nav.Link onClick={() => handleEditZone(data.id)}>
                              <AiOutlineSetting />
                            </Nav.Link>
                            <Nav.Link
                              onClick={() => {
                                handledeleteZone(data.id);
                              }}
                            >
                              <RiDeleteBin6Line />
                            </Nav.Link>
                          </div>
                        </li>
                      </>
                    );
                  })}
                  {/* <li>
                    <div className="left-items">
                      <Form.Check aria-label="option 1" />
                      <p></p>
                    </div>
                    <div className="right-items">
                      <Nav.Link>
                        <AiOutlineSetting />
                      </Nav.Link>
                      <Nav.Link>
                        <RiDeleteBin6Line />
                      </Nav.Link>
                    </div>
                  </li>
                  <li>
                    <div className="left-items">
                      <Form.Check aria-label="option 1" />
                      <p>Zone A</p>
                    </div>
                    <div className="right-items">
                      <Nav.Link>
                        <AiOutlineSetting />
                      </Nav.Link>
                      <Nav.Link>
                        <RiDeleteBin6Line />
                      </Nav.Link>
                    </div>
                  </li>
                  <li>
                    <div className="left-items">
                      <Form.Check aria-label="option 1" />
                      <p>Zone A</p>
                    </div>
                    <div className="right-items">
                      <Nav.Link>
                        <AiOutlineSetting />
                      </Nav.Link>
                      <Nav.Link>
                        <RiDeleteBin6Line />
                      </Nav.Link>
                    </div>
                  </li>
                  <li>
                    <div className="left-items">
                      <Form.Check aria-label="option 1" />
                      <p>Zone A</p>
                    </div>
                    <div className="right-items">
                      <Nav.Link>
                        <AiOutlineSetting />
                      </Nav.Link>
                      <Nav.Link>
                        <RiDeleteBin6Line />
                      </Nav.Link>
                    </div>
                  </li>
                  <li>
                    <div className="left-items">
                      <Form.Check aria-label="option 1" />
                      <p>Zone A</p>
                    </div>
                    <div className="right-items">
                      <Nav.Link>
                        <AiOutlineSetting />
                      </Nav.Link>
                      <Nav.Link>
                        <RiDeleteBin6Line />
                      </Nav.Link>
                    </div>
                  </li>
                  <li>
                    <div className="left-items">
                      <Form.Check aria-label="option 1" />
                      <p>Zone A</p>
                    </div>
                    <div className="right-items">
                      <Nav.Link>
                        <AiOutlineSetting />
                      </Nav.Link>
                      <Nav.Link>
                        <RiDeleteBin6Line />
                      </Nav.Link>
                    </div>
                  </li> */}
                </ul>
              </div>

              <div className="zone-pagination">
                <div className="pagination-left">
                  <p className="total-zone">23 Zones</p>
                </div>
                <div className="pagination-right">
                  <Pagination>
                    <Pagination.Item>Previous</Pagination.Item>
                    <Pagination.Item>{1}</Pagination.Item>
                    <Pagination.Item active>{2}</Pagination.Item>
                    <Pagination.Item>{3}</Pagination.Item>
                    <Pagination.Item>Next</Pagination.Item>
                  </Pagination>
                </div>
              </div>
            </div>
          </Col>
          <Col lg={7}>
            {ZoneEdit ? (
              <div className="zone-map">
                <div className="zone-map-top">
                  <div className="zone-map-left">
                    <Form.Group controlId="" className="selected-zone">
                      <img src={zoneIcon} alt="" />
                      <Form.Control type="text" placeholder="Zone A" />
                    </Form.Group>
                    <Form.Select aria-label="Default select example">
                      <option>Select Zone Type</option>
                      <option value="1">One</option>
                      <option value="2">Two</option>
                      <option value="3">Three</option>
                    </Form.Select>
                  </div>
                  <div className="zone-map-right">
                    <Button variant="" className="btn-null">
                      Edit Mode
                    </Button>
                    <div className="zone-map-save-cancel">
                      <Button
                        variant=""
                        className="zone-btn-cancel"
                        onClick={handleEditZoneClose}
                      >
                        Cancel
                      </Button>
                      <Button
                        variant=""
                        className="zone-btn-save"
                        onClick={saveModelHandleShow}
                      >
                        Save
                      </Button>
                      <Modal show={ModelShow} onHide={saveModelHandleClose}>
                        <Modal.Header closeButton>
                          <Modal.Title>Save Zone?</Modal.Title>
                        </Modal.Header>
                        <Modal.Body>Save zone before leaving?</Modal.Body>
                        <Modal.Footer>
                          <div className="model-footer-left"></div>
                          <div className="model-footer-right">
                            <Button className="btn-null" variant="">
                              Cancel
                            </Button>

                            <Button
                              className="zone-btn-save"
                              variant=""
                              onClick={saveModelHandleClose}
                            >
                              Save
                            </Button>
                          </div>
                        </Modal.Footer>
                      </Modal>
                    </div>
                  </div>
                </div>

                <div className="mt-3 map-view">
                  <div className="map-control">
                    <a href="#">
                      <img src={zoneIcon} alt="" />
                    </a>
                    <a href="#">
                      <img src={deleteIcon} alt="" />
                    </a>
                  </div>
                  <img src={zoneMap} className="img-fluid map-image" alt="" />
                  {/* map */}
                  {/* <div id="map"></div> */}

                  {/* <Mapleaflet /> */}
                  {/* <DisplayMapFC /> */}

                  {/* <MapboxMapView /> */}

                  {/* <Iframe iframe={demo["gmap"]} allow="autoplay" /> */}
                  {/* <Map /> */}
                  <Wrapper
                    apiKey={"Q390QS9ASUCs73oK0R_IwiOoAjQMk-U4mW396Np_XH4"}
                  ></Wrapper>
                </div>
              </div>
            ) : (
              ""
            )}
          </Col>
        </Row>
        <Row>
          <Col lg={12}>
            <div class="footer">
              <div class="footer-left">
                <p>
                  Created by <a href="">Projaix</a>{" "}
                </p>
              </div>
              <div class="footer-right">
                <a role="button" class="nav-link" tabindex="0" href="#">
                  About
                </a>
                <a role="button" class="nav-link" tabindex="0" href="#">
                  Support
                </a>
                <a role="button" class="nav-link" tabindex="0" href="#">
                  Purchase
                </a>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
      <ToastContainer />
    </div>
  );
};

export default AddZone;
