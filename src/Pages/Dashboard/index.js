import React, { useState } from "react";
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
  SplitButton,
} from "react-bootstrap";
import type from 'react-bootstrap/Form';
import bellIcon from "../../assets/images/bell.svg";
import chart from "../../../src/assets/images/chart.svg";
import addIcon from "../../../src/assets/images/add.svg";
import mapFilter from "../../assets/images/map-filter.svg";
import avtimer from "../../assets/images/avtimer.svg";
import mapImage from "../../assets/images/map-img.png";
import widgets from "../../assets/images/widgets.svg";
import insert from "../../assets/images/insert_charts.png";

import colorimg from "../../assets/images/color-img.png"
import position from "../../assets/images/position-img.png"
import capacity from "../../assets/images/capacity-img.png"
import bookmarks from "../../assets/images/bookmarks.svg"
import bookmarkadd from "../../assets/images/bookmarkadd.svg"
import workingChart from "../../assets/images/working-hours.png";
import upArrow from "../../assets/images/up-arrow.svg";
import moreView from "../../assets/images/more_vert.svg";
import searchIcon from "../../assets/images/search_icon.svg";

import taskNav from "../../assets/images/dashboard-task-nav.svg";
import taskGroup from "../../assets/images/task-groups.svg";
import taskCar from "../../assets/images/task-car.svg";
import taskLine from "../../assets/images/task-line.svg";
import taskClock from "../../assets/images/task-clock.svg";
import rightArrow from "../../assets/images/right-arrow.svg";
import statusChart from "../../assets/images/status-chart.svg";
import workingHoursChart from "../../assets/images/Working-hours-chart.svg";
import chartIcon from "../../assets/images/chart-icon.svg";
import settingIcon from "../../assets/images/settings.svg";

import FloatingLabel from "react-bootstrap/FloatingLabel";
import { DataTable } from "../../Components";

import Header from "../../Components/Header";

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
// import { PowerBIEmbed } from "powerbi-client-react";
// import { models } from "powerbi-client";

import "../../Css/Dashboard.css";
import { colors } from "@material-ui/core";

function Dashboard(props) {
  const { show, handleClose, handleShow } = props;
  const [showDeleteModal, deleteModaSetShow] = useState(false);

  const [viewVehicleShow, setViewShow] = useState(false);

  const viewVehicleHandleClose = () => setViewShow(false);
  const viewVehicleHandleShow = () => setViewShow(true);

  const deleteModalHandleClose = () => deleteModaSetShow(false);
  const deleteModalhandleShow = () => deleteModaSetShow(true);

  const [showText, setShowText] = useState(false);
  const schedule = () => setShowText(!false);
  console.log(schedule);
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
                          <Form.Control type="name" placeholder="" />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Type <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Select>
                            <option>Default select</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            License Plate{" "}
                            <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Control type="name" placeholder="" />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Vehicle Identification Number (VIN)
                            <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Control type="name" placeholder="" />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Link City <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Select>
                            <option>Default select</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>Assign to Customer</Form.Label>
                          <Form.Control type="name" placeholder="" />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>Status</Form.Label>
                          <Form.Select>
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
                          <Form.Select>
                            <option>Default select</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <div className="custom-input-box">
                        <Row>
                          <Col lg={6}>
                            <Form.Group className="mb-3" controlId="">
                              <Form.Label>Link Location Type</Form.Label>
                              <Form.Select>
                                <option>Default select</option>
                              </Form.Select>
                            </Form.Group>
                          </Col>
                          <Col lg={6}>
                            <Form.Group className="mb-3" controlId="">
                              <Form.Label>Link Location</Form.Label>
                              <Form.Select>
                                <option>Default select</option>
                              </Form.Select>
                            </Form.Group>
                          </Col>
                          <Col lg={6}>
                            <Form.Group className="mb-3" controlId="">
                              <Form.Label>Link Zone</Form.Label>
                              <Form.Select>
                                <option>Default select</option>
                              </Form.Select>
                            </Form.Group>
                          </Col>
                        </Row>
                      </div>
                      <p class="model-fields-title">Driver Information</p>
                      <Col lg={6}>
                        <Form.Group className="my-4" controlId="">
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
                                    <Button
                                      className="btn save-dark"
                                      variant=""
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
                      onClick={handleClose}
                    >
                      Save Place
                    </Button>
                  </div>
                </Modal.Footer>
              </Modal>
            </Col>
          </Row>

          <div className="dashboard-header">
            <div className="overview-box">
              <div className="overview-box-title">
                {/* <h3>Overview</h3> */}
              </div>
              <div className="left-dropdown">
                <Dropdown>
                  <Dropdown.Toggle variant="" id="dropdown-basic">
                    <span>Total Collected Bins</span>
                    <p>Updated 21/9/2022</p>
                  </Dropdown.Toggle>

                  <Dropdown.Menu>
                    <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                    <Dropdown.Item href="#/action-2">
                      Another action
                    </Dropdown.Item>
                    <Dropdown.Item href="#/action-3">
                      Something else
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
                <Dropdown>
                  <Dropdown.Toggle variant="" id="dropdown-basic">
                    <span>Dashboard </span>
                    <p>Default </p>
                  </Dropdown.Toggle>

                  <Dropdown.Menu>
                    <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                    <Dropdown.Item href="#/action-2">
                      Another action
                    </Dropdown.Item>
                    <Dropdown.Item href="#/action-3">
                      Something else
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>

                <Dropdown className="favorite">
                  <Dropdown.Toggle variant="" id="dropdown-basic" >
                    <img src={bookmarks} atl="" />
                  </Dropdown.Toggle>

                  <Dropdown.Menu >
                    <Dropdown.Item href="#/action-1"><h3>Favorite Dashboard</h3></Dropdown.Item>
                    <div className="my-dropdown sub-dropdown d-flex align-items-center">
                      <img src={insert} alt="" className="me-3" />
                      {/* Show Favorite Dashboards */}
                      {['.'].map((direction) => (
                        <SplitButton
                          key={direction}
                          id={`dropdown-button-drop-${direction}`}
                          drop={direction}
                          variant={bookmarks}
                          title={`My Dashboard ${direction}`}
                        >


                          <Dropdown.Item className="under">
                            <Dropdown.Item eventKey="1">
                              Clear Default</Dropdown.Item>
                            <Dropdown.Item eventKey="2">
                              Rename</Dropdown.Item>
                            <Dropdown.Item eventKey="3">
                              Delete</Dropdown.Item>
                          </Dropdown.Item>
                        </SplitButton>
                      ))}
                    </div>
                    <Dropdown.Item href="#/action-3">
                      <img src={bookmarks} atl="" className="me-2" />
                      Add to Favorite Dashboard
                      <span></span>
                    </Dropdown.Item>

                    <Dropdown.Item href="#/action-3">
                      <img src={bookmarkadd} atl="" className="me-2" />
                      <input placeholder="My Dashboard"></input>
                      <Button variant="primary" className="favorite-btn">Save</Button>{' '}


                    </Dropdown.Item>
                
                    <div className="sub-dropdown d-flex align-item-center">
                      <img src={bookmarks} alt="" className="me-3" />
                      {/* Show Favorite Dashboards */}
                      {['.'].map((direction) => (
                        <SplitButton
                          key={direction}
                          id={`dropdown-button-drop-${direction}`}
                          drop={direction}
                          variant={bookmarks}
                          title={`Show Favorite Dashboards ${direction}`}
                        >
                          <Dropdown.Item className="under">
                            <Dropdown.Item eventKey="1">
                              <img src={bookmarks} alt="" className="me-3" />
                              Dashboard 1</Dropdown.Item>
                            <Dropdown.Item eventKey="2">
                              <img src={bookmarks} alt="" className="me-3" />
                              Dashboard 2</Dropdown.Item>
                            <Dropdown.Item eventKey="3">
                              <img src={bookmarks} alt="" className="me-3" />
                              Dashboard 3</Dropdown.Item>
                          </Dropdown.Item>
                        </SplitButton>
                      ))}
                    </div>
                  </Dropdown.Menu>
                </Dropdown>
                {/* <MDBContainer className="d-flex justify-content-center mt-5 basic">
                  <MDBDropdown>
                    <MDBDropdownToggle>Dropdown button</MDBDropdownToggle>
                    <MDBDropdownMenu>
                      <MDBDropdownItem>
                        <MDBDropdownLink href="#">Action</MDBDropdownLink>
                      </MDBDropdownItem>
                      <MDBDropdownItem>
                        <MDBDropdownLink href="#">Another action</MDBDropdownLink>
                      </MDBDropdownItem>
                      <MDBDropdownItem>
                        <MDBDropdownLink href="#">Submenu &raquo;</MDBDropdownLink>
                        <ul className="dropdown-menu dropdown-submenu">
                          <MDBDropdownItem>
                            <MDBDropdownLink href="#">Submenu item 1</MDBDropdownLink>
                          </MDBDropdownItem>
                          <MDBDropdownItem>
                            <MDBDropdownLink href="#">Submenu item 2</MDBDropdownLink>
                          </MDBDropdownItem>
                          <MDBDropdownItem>
                            <MDBDropdownLink href="#">Submenu item 3 &raquo;</MDBDropdownLink>
                            <ul className="dropdown-menu dropdown-submenu">
                              <MDBDropdownItem>
                                <MDBDropdownLink href="#">Multi level 1</MDBDropdownLink>
                              </MDBDropdownItem>
                              <MDBDropdownItem>
                                <MDBDropdownLink href="#">Multi level 2</MDBDropdownLink>
                              </MDBDropdownItem>
                            </ul>
                          </MDBDropdownItem>
                          <MDBDropdownItem>
                            <MDBDropdownLink href="#">Submenu item 4</MDBDropdownLink>
                          </MDBDropdownItem>
                          <MDBDropdownItem>
                            <MDBDropdownLink href="#">Submenu item 5</MDBDropdownLink>
                          </MDBDropdownItem>
                        </ul>
                      </MDBDropdownItem>
                    </MDBDropdownMenu>
                  </MDBDropdown>
                </MDBContainer> */}
              </div>
            </div>
          </div>
          {/* 
          <div className="right-sidebar">
            <div className="sidebar-top">
              <img src={chartIcon} />
              <h6>Select Dashboards</h6>
            </div>
            <div className="dashboard-type">
              <div className="dashboard-type-radio">
                <Form.Check
                  type="radio"
                  name="dashboardType"
                  label="General Dashboard"
                  id="generalDashboard"
                  aria-label="radio1"
                />

                <img src={moreView} alt="" />
              </div>
              <div className="dashboard-type-radio">
                <Form.Check
                  type="radio"
                  name="dashboardType"
                  label="Dashboard 1"
                  id="dashboardOne"
                  aria-label="radio1"
                />
                <img src={moreView} alt="" />
              </div>
              <div className="dashboard-type-radio">
                <Form.Check
                  type="radio"
                  name="dashboardType"
                  label="Dashboard 1"
                  id="dashboardTwo"
                  aria-label="radio1"
                />
                <img src={moreView} alt="" />
              </div>
              <div className="manage-dashboards">
                <a href="#">
                  <img src={settingIcon} alt="" />
                  <p>Manage Dashboards</p>
                </a>
              </div>
              <div className="add-dashboards">
                <button className="btn-outline-green">+ New Dashboard</button>
              </div>
              <div className="update-box">
                <button className="btn btn-blue">Update</button>
              </div>
            </div>
              </div> */}
          <Row className="mt-3">
            <Col lg={12}>
              <div className="map-filter-box">

                <div className="map-box">
                  <div className="map-box-header">
                    <div className="d-sm-flex align-items-center">
                      <h3>Map</h3>
                      <Dropdown>
                        <Dropdown.Toggle variant="" id="dropdown-basic">
                          <span>City</span>
                        </Dropdown.Toggle>

                        <Dropdown.Menu>
                          <Dropdown.Item href="#/action-1">City</Dropdown.Item>
                          <Dropdown.Item href="#/action-2">
                            City
                          </Dropdown.Item>
                          <Dropdown.Item href="#/action-3">
                            City
                          </Dropdown.Item>
                        </Dropdown.Menu>
                      </Dropdown>
                      <Dropdown>
                        <Dropdown.Toggle variant="" id="dropdown-basic">
                          <span>Zone</span>
                        </Dropdown.Toggle>

                        <Dropdown.Menu>
                          <Dropdown.Item href="#/action-1">Zone</Dropdown.Item>
                          <Dropdown.Item href="#/action-2">
                            Zone
                          </Dropdown.Item>
                          <Dropdown.Item href="#/action-3">
                            Zone
                          </Dropdown.Item>
                        </Dropdown.Menu>
                      </Dropdown>
                      <Dropdown>

                        <Dropdown.Toggle variant="" id="dropdown-basic">
                          <span>Location</span>
                        </Dropdown.Toggle>

                        <Dropdown.Menu>
                          <Dropdown.Item href="#/action-1">Location</Dropdown.Item>
                          <Dropdown.Item href="#/action-2">
                            Location
                          </Dropdown.Item>
                          <Dropdown.Item href="#/action-3">
                            Location
                          </Dropdown.Item>
                        </Dropdown.Menu>
                      </Dropdown>

                      <button className="map-filter-btn">
                        <img src={mapFilter} alt="" />
                      </button>
                    </div>

                    <button className="widgets-btn">
                      <img src={widgets} alt="" />
                    </button>
                  </div>

                  <div className="map-view text-center">
                    <img src={mapImage} className="img-fluid" alt="" />
                  </div>
                </div>
              </div>
            </Col>
            <Col lg={6}>
              <div className="dashboard-right-box">
                <div className="bottom-number-boxes">
                  <div className="number-boxes">
                    <h6>Total Bins</h6>
                    <h3>3407</h3>
                  </div>
                  <div className="number-boxes">
                    <h6>Total Lifts</h6>
                    <h3>3407</h3>
                  </div>
                  <div className="number-boxes">
                    <h6>Total Lifts</h6>
                    <h3>3407</h3>
                  </div>
                </div>
                <div className="d-sm-flex">
                  <div className="">
                    <div className="first-lift">
                      <h6>First Lift</h6>
                      <h3>2022-09-21  21:30:56</h3>
                    </div>
                    <div className="first-lift">
                      <h6>Last Lift</h6>
                      <h3>2022-09-21  21:30:56</h3>
                    </div>
                  </div>
                  <div className="first-lift average-time">
                    <img src={avtimer} alt="" />
                    <h6>Average Lift Time</h6>
                    <h3>34 : 07</h3>
                  </div>
                </div>
              </div>
            </Col>
            <Col lg={6}>
              <div className="d-flex my-3">
                <div className="bin me-3">
                  <div className="color-box d-flex align-items-center justify-content-between">
                    <h5>Bin Color</h5>
                    <Dropdown>
                      <Dropdown.Toggle variant="" id="dropdown-basic">
                        <button className="map-filter-btn">
                          <img src={mapFilter} alt="" />
                        </button>
                      </Dropdown.Toggle>

                      <Dropdown.Menu >
                        <Dropdown.Item href="#/action-1"><h6>Filter Options</h6></Dropdown.Item>
                        <hr></hr>
                        <h6 className="ms-3">Color</h6>
                        <Form.Select >
                          <option>Select Color</option>
                          <option value="1">Red</option>
                          <option value="2">Green</option>
                          <option value="3">Blue</option>
                        </Form.Select>
                        <div className="text-end mt-5">
                          <Button variant="primary reset-btn me-2">Reset</Button>{' '}
                          <Button variant="primary apply-btn me-2">Apply</Button>{' '}
                        </div>
                        <Dropdown.Item href="#/action-2">

                        </Dropdown.Item>
                      </Dropdown.Menu>
                    </Dropdown>
                  </div>
                  <div className="color-img">
                    <img src={capacity} alt="" />
                  </div>
                </div>
                <div className="bin">
                  <div className="color-box d-flex align-items-center justify-content-between">
                    <h5>Bin Color</h5>
                    <Dropdown>
                      <Dropdown.Toggle variant="" id="dropdown-basic">
                        <button className="map-filter-btn">
                          <img src={mapFilter} alt="" />
                        </button>
                      </Dropdown.Toggle>

                      <Dropdown.Menu >
                        <Dropdown.Item href="#/action-1"><h6>Filter Options</h6></Dropdown.Item>
                        <hr></hr>
                        <h6 className="ms-3">Color</h6>
                        <Form.Select >
                          <option>Select Color</option>
                          <option value="1">Red</option>
                          <option value="2">Green</option>
                          <option value="3">Blue</option>
                        </Form.Select>
                        <div className="text-end mt-5">
                          <Button variant="primary reset-btn me-2">Reset</Button>{' '}
                          <Button variant="primary apply-btn me-2">Apply</Button>{' '}
                        </div>
                        <Dropdown.Item href="#/action-2">

                        </Dropdown.Item>
                      </Dropdown.Menu>
                    </Dropdown>
                  </div>
                  <div className="color-img">
                    <img src={capacity} alt="" />
                  </div>
                </div>
              </div>
              <div className="d-flex">
                <div className="bin me-3">
                  <div className="color-box d-flex align-items-center justify-content-between">
                    <h5>Bin Color</h5>
                    <Dropdown>
                      <Dropdown.Toggle variant="" id="dropdown-basic">
                        <button className="map-filter-btn">
                          <img src={mapFilter} alt="" />
                        </button>
                      </Dropdown.Toggle>

                      <Dropdown.Menu >
                        <Dropdown.Item href="#/action-1"><h6>Filter Options</h6></Dropdown.Item>
                        <hr></hr>
                        <h6 className="ms-3">Color</h6>
                        <Form.Select >
                          <option>Select Color</option>
                          <option value="1">Red</option>
                          <option value="2">Green</option>
                          <option value="3">Blue</option>
                        </Form.Select>
                        <div className="text-end mt-5">
                          <Button variant="primary reset-btn me-2">Reset</Button>{' '}
                          <Button variant="primary apply-btn me-2">Apply</Button>{' '}
                        </div>
                        <Dropdown.Item href="#/action-2">

                        </Dropdown.Item>
                      </Dropdown.Menu>
                    </Dropdown>
                  </div>
                  <div className="color-img">
                    <img src={capacity} alt="" />
                  </div>
                </div>
                <div className="bin">
                  <div className="color-box d-flex align-items-center justify-content-between">
                    <h5>Bin Color</h5>
                    <Dropdown>
                      <Dropdown.Toggle variant="" id="dropdown-basic">
                        <button className="map-filter-btn">
                          <img src={mapFilter} alt="" />
                        </button>
                      </Dropdown.Toggle>

                      <Dropdown.Menu >
                        <Dropdown.Item href="#/action-1"><h6>Filter Options</h6></Dropdown.Item>
                        <hr></hr>
                        <h6 className="ms-3">Color</h6>
                        <Form.Select >
                          <option>Select Color</option>
                          <option value="1">Red</option>
                          <option value="2">Green</option>
                          <option value="3">Blue</option>
                        </Form.Select>
                        <div className="text-end mt-5">
                          <Button variant="primary reset-btn me-2">Reset</Button>{' '}
                          <Button variant="primary apply-btn me-2">Apply</Button>{' '}
                        </div>
                        <Dropdown.Item href="#/action-2">

                        </Dropdown.Item>
                      </Dropdown.Menu>
                    </Dropdown>
                  </div>
                  <div className="color-img">
                    <img src={capacity} alt="" />
                  </div>
                </div>
              </div>
            </Col>

          </Row>
          {/* <div className="PowerBiContainer">
            <PowerBIEmbed
              className="PowerBiContainer"
              embedConfig={{
                type: "report", // Supported types: report, dashboard, tile, visual and qna
                id: "c833e41e-633d-4050-8bc6-f9209178548f",
                embedUrl:
                  "https://app.powerbi.com/reportEmbed?reportId=c833e41e-633d-4050-8bc6-f9209178548f&config=eyJjbHVzdGVyVXJsIjoiaHR0cHM6Ly9XQUJJLVVTLUNFTlRSQUwtQi1QUklNQVJZLXJlZGlyZWN0LmFuYWx5c2lzLndpbmRvd3MubmV0IiwiZW1iZWRGZWF0dXJlcyI6eyJtb2Rlcm5FbWJlZCI6dHJ1ZSwidXNhZ2VNZXRyaWNzVk5leHQiOnRydWUsInNraXBRdWVyeURhdGFTYWFTRW1iZWQiOnRydWUsInNraXBRdWVyeURhdGFQYWFTRW1iZWQiOnRydWUsInNraXBRdWVyeURhdGFFeHBvcnRUbyI6dHJ1ZX19",
                accessToken:
                  "eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsIng1dCI6IjJaUXBKM1VwYmpBWVhZR2FYRUpsOGxWMFRPSSIsImtpZCI6IjJaUXBKM1VwYmpBWVhZR2FYRUpsOGxWMFRPSSJ9.eyJhdWQiOiJodHRwczovL2FuYWx5c2lzLndpbmRvd3MubmV0L3Bvd2VyYmkvYXBpIiwiaXNzIjoiaHR0cHM6Ly9zdHMud2luZG93cy5uZXQvNGRlODI3ODctMTQxMS00MWUyLTg0ZTUtNWI4MDdjODQ5OTlkLyIsImlhdCI6MTY2MzkxMzEyNywibmJmIjoxNjYzOTEzMTI3LCJleHAiOjE2NjM5MTgxMjksImFjY3QiOjAsImFjciI6IjEiLCJhaW8iOiJBVlFBcS84VEFBQUFBbUwvZCtkL1hIa0Jwd0tOTDJUWjcvcDZTUitKN0NlVG1LSTh2ZXNzNDNRenh6N0tjdXZGUEF2bTR2aVNNVm9kMmFSQW9xemlpNTVCdi9mM3JuYit3RXlLUjN2RUpMZURyOVNVSmdTOXFORT0iLCJhbXIiOlsicHdkIiwibWZhIl0sImFwcGlkIjoiMThmYmNhMTYtMjIyNC00NWY2LTg1YjAtZjdiZjJiMzliM2YzIiwiYXBwaWRhY3IiOiIwIiwiZ2l2ZW5fbmFtZSI6IlBvd2VyQkkiLCJpcGFkZHIiOiIxNjMuNTMuMTc3LjYzIiwibmFtZSI6IlBvd2VyQkkiLCJvaWQiOiI5NTNhNjgzZS1kMmNkLTRjZDYtYjM3OC00Y2QzNmVmZGYxMTMiLCJwdWlkIjoiMTAwMzIwMDIyNUM4NkZDQiIsInJoIjoiMC5BVmtBaHlmb1RSRVU0a0dFNVZ1QWZJU1puUWtBQUFBQUFBQUF3QUFBQUFBQUFBQ2RBTzguIiwic2NwIjoiQXBwLlJlYWQuQWxsIENhcGFjaXR5LlJlYWQuQWxsIENhcGFjaXR5LlJlYWRXcml0ZS5BbGwgQ29udGVudC5DcmVhdGUgRGFzaGJvYXJkLlJlYWQuQWxsIERhc2hib2FyZC5SZWFkV3JpdGUuQWxsIERhdGFmbG93LlJlYWQuQWxsIERhdGFmbG93LlJlYWRXcml0ZS5BbGwgRGF0YXNldC5SZWFkLkFsbCBEYXRhc2V0LlJlYWRXcml0ZS5BbGwgR2F0ZXdheS5SZWFkLkFsbCBHYXRld2F5LlJlYWRXcml0ZS5BbGwgUGlwZWxpbmUuRGVwbG95IFBpcGVsaW5lLlJlYWQuQWxsIFBpcGVsaW5lLlJlYWRXcml0ZS5BbGwgUmVwb3J0LlJlYWQuQWxsIFJlcG9ydC5SZWFkV3JpdGUuQWxsIFN0b3JhZ2VBY2NvdW50LlJlYWQuQWxsIFN0b3JhZ2VBY2NvdW50LlJlYWRXcml0ZS5BbGwgVGVuYW50LlJlYWQuQWxsIFRlbmFudC5SZWFkV3JpdGUuQWxsIFVzZXJTdGF0ZS5SZWFkV3JpdGUuQWxsIFdvcmtzcGFjZS5SZWFkLkFsbCBXb3Jrc3BhY2UuUmVhZFdyaXRlLkFsbCIsInNpZ25pbl9zdGF0ZSI6WyJrbXNpIl0sInN1YiI6IlE3WnlHc1hOLWF0YWZRdWExNWhxMGp6Y1dnbnREU1djTkFSRF9iYVBENDgiLCJ0aWQiOiI0ZGU4Mjc4Ny0xNDExLTQxZTItODRlNS01YjgwN2M4NDk5OWQiLCJ1bmlxdWVfbmFtZSI6InBvd2VyYmlAUHJvakFJWC5vbm1pY3Jvc29mdC5jb20iLCJ1cG4iOiJwb3dlcmJpQFByb2pBSVgub25taWNyb3NvZnQuY29tIiwidXRpIjoiMEhUQkFRUFhFa0NCanJIUkxMMGtBQSIsInZlciI6IjEuMCIsIndpZHMiOlsiYTllYTg5OTYtMTIyZi00Yzc0LTk1MjAtOGVkY2QxOTI4MjZjIiwiMTE2NDg1OTctOTI2Yy00Y2YzLTljMzYtYmNlYmIwYmE4ZGNjIiwiYjc5ZmJmNGQtM2VmOS00Njg5LTgxNDMtNzZiMTk0ZTg1NTA5Il19.hQNX69u7HmhutKEWLcJnoFCv9sHFeuj0o3ibJcLYD4l9uA9x8m9B28Z4xon84h4qsncWhb-pSmPbx13XnjgiSEeSHVGUqfPE7hsdup4KJaGPTEOH3tsWjMKyOIS9nrp6oeDQCulw3TlIu3rksExCz-B0puqD_NrWGg40EIeXBFk7vGs66gCA7kXapeJJ_aNXhST-D7eFtPG8-PdSPWM1w4SswkGRFlIoH2ATpyOYDSTMaNyEUlZU9iI7qwNSgjVePVxviKy2uoRd610t42Ud_lwpBN6oGSNhc0NoHZOHHrukjytwtfj8sJL65l3MmCc0UDmELXE0VQgPu2iFg0lMXQ",
                tokenType: models.TokenType.Aad,
                settings: {
                  panes: {
                    filters: {
                      expanded: false,
                      visible: true,
                    },
                  },
                },
              }}
              eventHandlers={
                new Map([
                  [
                    "loaded",
                    function () {
                      console.log("Report loaded");
                    },
                  ],
                  [
                    "rendered",
                    function () {
                      console.log("Report rendered");
                    },
                  ],
                  [
                    "error",
                    function (event) {
                      console.log(event.detail);
                    },
                  ],
                ])
              }
              cssClassName={"Embed-container"}
              getEmbeddedComponent={(embeddedReport) => {
                window.report = embeddedReport;
              }}
            />
          </div> */}
          {/* dashboard-search */}
          <div className="dashboard-header my-3 d-none">
            <div className="overview-box">
              <div className="overview-box-title">
                <h3>Overview</h3>
                <p>General Dashboard</p>
              </div>
              <div className="left-search">
                <Form.Group className="search-bar" controlId="formBasicEmail">
                  <Form.Control
                    type="search"
                    placeholder="Search Contract, customer, fleet etc..."
                  />
                  <img src={searchIcon} alt="" />
                  <div className="search-bar-items">
                    <p>Search by</p>
                    <div className="search-items-box">
                      <span className="search-items organization">
                        Organization
                      </span>
                      <span className="search-items project">Project</span>
                      <span className="search-items vehicles">Vehicles</span>
                      <span className="search-items eventType">Event Type</span>
                      <span className="search-items date">Date</span>
                      <span className="search-items rangeDate">
                        Range of date
                      </span>
                    </div>
                  </div>
                </Form.Group>
              </div>
            </div>
          </div>
          {/* dashboard-search-over */}
          {/* dashboard seach 3 */}
          <Row className="d-none">
            <Col lg={4}>
              <div className="task-dashboard">
                <div className="dashboard-task-nav">
                  <img src={taskNav} alt="" />
                </div>
                <h4>Hello, Tyler</h4>
                <p>
                  You have <a href="#">4 tasks</a> to comlete
                </p>
              </div>
              <div className="task-card-box">
                <div className="task-card">
                  <img src={taskGroup} alt="" />
                  <h2>06</h2>
                  <p>Customers</p>
                </div>
                <div className="task-card">
                  <img src={taskCar} alt="" />
                  <h2>06</h2>
                  <p>Customers</p>
                </div>
                <div className="task-card">
                  <img src={taskLine} alt="" />
                  <h2>06</h2>
                  <p>Customers</p>
                </div>
                <div className="task-card">
                  <img src={taskClock} alt="" />
                  <h2>822</h2>
                  <p>Customers</p>
                </div>
              </div>
            </Col>
            <Col lg={8}>
              <Row>
                <Col lg={6}>
                  <div className="status-box">
                    <div className="status-box-header">
                      <h6>Vehicle Status</h6>
                      <div className="status-box-header-left">
                        <Form.Select aria-label="Default select example">
                          <option selected>Last Week</option>
                          <option value="1">One</option>
                          <option value="2">Two</option>
                          <option value="3">Three</option>
                        </Form.Select>
                        <button className="status-filter">
                          <img src={mapFilter} alt="" />
                        </button>
                      </div>
                    </div>
                    <div className="status-box-body">
                      <div className="items-status-wrp">
                        <div className="items-status-box">
                          <div className="items-status-left">
                            <div className="status-view active">05</div>
                            <h6>Active</h6>
                          </div>
                          <div className="items-status-right">
                            <img src={rightArrow} alt="" />
                          </div>
                        </div>
                        <div className="items-status-box">
                          <div className="items-status-left">
                            <div className="status-view inactive">05</div>
                            <h6>inactive</h6>
                          </div>
                          <div className="items-status-right">
                            <img src={rightArrow} alt="" />
                          </div>
                        </div>
                        <div className="items-status-box">
                          <div className="items-status-left">
                            <div className="status-view under-maintenance">
                              05
                            </div>
                            <h6>Active</h6>
                          </div>
                          <div className="items-status-right">
                            <img src={rightArrow} alt="" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Col>
                <Col lg={6}>
                  <div className="status-box">
                    <div className="status-box-header">
                      <h6>Bin Status</h6>
                      <div className="status-box-header-left">
                        <Form.Select aria-label="Default select example">
                          <option selected>Last Week</option>
                          <option value="1">One</option>
                          <option value="2">Two</option>
                          <option value="3">Three</option>
                        </Form.Select>
                        <button className="status-filter">
                          <img src={mapFilter} alt="" />
                        </button>
                      </div>
                    </div>
                    <div className="status-box-body">
                      <div className="items-status-wrp">
                        <div className="items-status-box">
                          <div className="items-status-left">
                            <div className="status-view active">05</div>
                            <h6>Collected</h6>
                          </div>
                          <div className="items-status-right">
                            <img src={rightArrow} alt="" />
                          </div>
                        </div>
                        <div className="items-status-box">
                          <div className="items-status-left">
                            <div className="status-view inactive">05</div>
                            <h6>Not Collected</h6>
                          </div>
                          <div className="items-status-right">
                            <img src={rightArrow} alt="" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Col>
                <Col lg={6} className="mt-4">
                  <div className="status-box">
                    <div className="status-box-header">
                      <h6>Active Vehicles</h6>
                      <div className="status-box-header-left">
                        <Form.Select aria-label="Default select example">
                          <option selected>Last Week</option>
                          <option value="1">One</option>
                          <option value="2">Two</option>
                          <option value="3">Three</option>
                        </Form.Select>
                        <button className="status-filter">
                          <img src={mapFilter} alt="" />
                        </button>
                      </div>
                    </div>
                    <div className="status-box-body">
                      <div className="chart-box">
                        <div className="chart-left">
                          <img src={statusChart} alt="" />
                        </div>
                        <div className="chart-left"></div>
                      </div>
                    </div>
                  </div>
                </Col>
                <Col lg={6} className="mt-4">
                  <div className="status-box">
                    <div className="status-box-header">
                      <h6>Total Lifts</h6>
                      <div className="status-box-header-left">
                        <Form.Select aria-label="Default select example">
                          <option selected>Last Week</option>
                          <option value="1">One</option>
                          <option value="2">Two</option>
                          <option value="3">Three</option>
                        </Form.Select>
                        <button className="status-filter">
                          <img src={mapFilter} alt="" />
                        </button>
                      </div>
                    </div>
                    <div className="status-box-body"></div>
                  </div>
                </Col>
                <Col lg={6} className="mt-4">
                  <div className="status-box">
                    <div className="status-box-header">
                      <h6>Total Collected Lifts</h6>
                      <div className="status-box-header-left">
                        <Form.Select aria-label="Default select example">
                          <option selected>Last Week</option>
                          <option value="1">One</option>
                          <option value="2">Two</option>
                          <option value="3">Three</option>
                        </Form.Select>
                        <button className="status-filter">
                          <img src={mapFilter} alt="" />
                        </button>
                      </div>
                    </div>
                    <div className="status-box-body">
                      <div className="chart-box">
                        <div className="chart-left">
                          <img src={statusChart} alt="" />
                        </div>
                        <div className="chart-left"></div>
                      </div>
                    </div>
                  </div>
                </Col>
              </Row>
            </Col>
          </Row>
          {/* dashboard seach 3 over */}
          {/* 15 01 dashboard seach 4 */}
          <Row className="mt-3 d-none">
            <Col lg={6}>
              <div className="status-box working-status-box">
                <div className="status-box-header">
                  <h6>Total Working Hours</h6>
                  <div className="status-box-header-left">
                    <Form.Select aria-label="Default select example">
                      <option selected>Last Week</option>
                      <option value="1">One</option>
                      <option value="2">Two</option>
                      <option value="3">Three</option>
                    </Form.Select>
                    <button className="status-filter">
                      <img src={mapFilter} alt="" />
                    </button>
                  </div>
                </div>
                <div className="status-box-body">
                  <div>
                    <img src={workingHoursChart} alt="" />
                  </div>
                </div>
              </div>
            </Col>
          </Row>
          {/* 15 01 dashboard seach over */}
        </Container>
      </div>
    </>
  );
}

export default Dashboard;
