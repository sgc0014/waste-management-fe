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
} from "react-bootstrap";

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

import addLocation from "../../assets/images/add_location.svg";
import LocationClose from "../../assets/images/close.svg";

import "../../Css/VehicleGroups.css";

function VehicleGroups(props) {
  const { show, handleClose, handleShow } = props;
  const [showDeleteModal, deleteModaSetShow] = useState(false);

  const deleteModalHandleClose = () => deleteModaSetShow(false);
  const deleteModalhandleShow = () => deleteModaSetShow(true);



  const [viewVehicleShow, setViewShow] = useState(false);

  const viewVehicleHandleClose = () => setViewShow(false);
  const viewVehicleHandleShow = () => setViewShow(true);



  const [showText, setShowText] = useState(false);
  const schedule = () => setShowText(!false)
  console.log(schedule)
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

                      <p class="model-fields-title mt-4">Driver Information</p>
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
                      </Col>
                      <Row className="mb-3">
                        <Col lg={6}>
                          <div className="working-schedule-text mt-3">
                            <p>Schedule - Working Days/ Hours</p>
                          </div>
                        </Col>
                        <Col lg={6}>
                          <Form.Group className="mb-3 
                          " controlId="">
                            <Form.Select className="custom-select">
                              <option>Default select</option>
                            </Form.Select>
                          </Form.Group>
                        </Col>
                      </Row>
                      <Row>
                        <Col lg={7}>
                          <Form.Group className="mb-3 inherit-schedule">
                            <Form.Check
                               reverse
                              aria-label="option 1"
                              label="Inherit Schedule from single vehicle"
                            />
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
                      onClick={handleShow}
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

                                      <p class="model-fields-title mt-4">Driver Information</p>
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
                                      </Col>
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
                      </tr>
                    </tbody>
                  </Table>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
}

export default VehicleGroups;
