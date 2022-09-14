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
import ImportCSV from "../../assets/images/Import-CSV.svg";

import "../../Css/Vehicles.css";

function Vehicles(props) {
  const { show, handleClose, handleShow } = props;
  const [showDeleteModal, deleteModaSetShow] = useState(false);

  const [viewVehicleShow, setViewShow] = useState(false);

  const viewVehicleHandleClose = () => setViewShow(false);
  const viewVehicleHandleShow = () => setViewShow(true);


  const deleteModalHandleClose = () => deleteModaSetShow(false);
  const deleteModalhandleShow = () => deleteModaSetShow(true);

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
                            Vehicle Identification Number (VIN)<span className="require-star">*</span>{" "}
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
                          <Form.Label>
                            Status
                          </Form.Label>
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
                              <Form.Label>
                                Link Location Type
                              </Form.Label>
                              <Form.Select>
                                <option>Default select</option>
                              </Form.Select>
                            </Form.Group>
                          </Col>
                          <Col lg={6}>
                            <Form.Group className="mb-3" controlId="">
                              <Form.Label>
                                Link Location

                              </Form.Label>
                              <Form.Select>
                                <option>Default select</option>
                              </Form.Select>
                            </Form.Group>
                          </Col>
                          <Col lg={6}>
                            <Form.Group className="mb-3" controlId="">
                              <Form.Label>
                                Link Zone
                              </Form.Label>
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
                          <Form.Group className="mb-3 
                          " controlId="">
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
                      className="btn invite-user-btn"

                    >
                      <img src={ImportCSV} alt="" /> Import from CSV
                    </Button>
                    <Button
                      variant=""
                      className="btn btn-fill"
                      onClick={handleShow}
                    >
                      <MdOutlineAdd /> Add Vehicle
                    </Button>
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
                          />
                        </th>
                        <th>Name</th>
                        <th>Type</th>
                        <th>Customer</th>
                        <th>Working Activity</th>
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
                          <p className="name-key">a7-326548a</p>
                        </td>
                        <td>Cyber truck</td>
                        <td>
                          <div className="customer-detail">
                            <p>London 41</p>
                            <p>Sub-contractor</p>
                          </div>
                        </td>
                        <td>
                          <div className="tableBadge">

                            <Badge className="tableBadge-schedule" bg="" onClick={schedule}>
                              See Schedule
                            </Badge>
                            {showText ? <div className="schedule-box">
                              <ul>
                                <li>Sat to Sun : <span>09:00-09:00</span>  </li>
                                <li>Wed : <span>09:00-12:00</span> </li>
                                <li>Thur : <span>09:00-12:00</span>
                                  <span>13:00-16:00</span></li>
                              </ul>
                            </div> : null}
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
                                className="new-wastemgmt-model view-vehicle-model"
                                show={viewVehicleShow}
                                onHide={viewVehicleHandleClose}>

                                <Modal.Header closeButton>
                                  <Modal.Title>View Vehicle</Modal.Title>
                                </Modal.Header>
                                <Modal.Body>
                                  <Form>
                                    <Row>
                                      <Col lg={6}>
                                        <Form.Group className="mb-3" controlId="">
                                          <Form.Label>
                                            Vehicle Name<span className="require-star">*</span>{" "}
                                          </Form.Label>
                                          <Form.Control className="custom-input" type="name" placeholder="" />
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
                                            License Plate{" "}
                                            <span className="require-star">*</span>{" "}
                                          </Form.Label>
                                          <Form.Control className="custom-input" type="name" placeholder="" />
                                        </Form.Group>
                                      </Col>
                                      <Col lg={6}>
                                        <Form.Group className="mb-3" controlId="">
                                          <Form.Label>
                                            Vehicle Identification Number (VIN)<span className="require-star">*</span>{" "}
                                          </Form.Label>
                                          <Form.Control className="custom-input" type="name" placeholder="" />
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
                                          <Form.Control className="custom-input" type="name" placeholder="" />
                                        </Form.Group>
                                      </Col>
                                      <Col lg={6}>
                                        <Form.Group className="mb-3" controlId="">
                                          <Form.Label>
                                            Status
                                          </Form.Label>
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
                                              <Form.Label>
                                                Link Location Type
                                              </Form.Label>
                                              <Form.Select className="custom-select">
                                                <option>Default select</option>
                                              </Form.Select>
                                            </Form.Group>
                                          </Col>
                                          <Col lg={6}>
                                            <Form.Group className="mb-3" controlId="">
                                              <Form.Label>
                                                Link Location

                                              </Form.Label>
                                              <Form.Select className="custom-select">
                                                <option>Default select</option>
                                              </Form.Select>
                                            </Form.Group>
                                          </Col>
                                          <Col lg={6}>
                                            <Form.Group className="mb-3" controlId="">
                                              <Form.Label>
                                                Link Zone
                                              </Form.Label>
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
                                                    <Button className="btn save-dark" variant="" disabled>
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

                              <Dropdown.Item href="#" >Edit</Dropdown.Item>
                              <Dropdown.Item href="#" onClick={deleteModalhandleShow}>Delete</Dropdown.Item>
                              <Modal
                                className="delete-location"
                                show={showDeleteModal}
                                onHide={deleteModalHandleClose}
                              >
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
                      <tr>
                        <td>
                          <Form.Check
                            className="table-check-box"
                            aria-label="option 1"
                          />
                        </td>
                        <td>
                          <p className="name-key">a7-326548a</p>
                        </td>
                        <td>Cyber truck</td>
                        <td>
                          <div className="customer-detail">
                            <p>London 41</p>
                            <p>Sub-contractor</p>
                          </div>
                        </td>
                        <td>
                          <div className="tableBadge">
                            <Badge className="tableBadge-schedule" bg="">
                              See Schedule
                            </Badge>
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
                              <Dropdown.Item href="#">View</Dropdown.Item>
                              <Dropdown.Item href="#" >Edit</Dropdown.Item>
                              <Dropdown.Item href="#" onClick={deleteModalhandleShow}>Delete</Dropdown.Item>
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

export default Vehicles;
