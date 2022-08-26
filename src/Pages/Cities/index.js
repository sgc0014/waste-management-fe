import React from "react";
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
  Pagination,
  Tab,
} from "react-bootstrap";

import Header from "../../Components/Header";
import { MdOutlineAdd } from "react-icons/md";
import { BiSearch } from "react-icons/bi";
import { AiOutlineSetting } from "react-icons/ai";
import { RiDeleteBin6Line } from "react-icons/ri";
import { FiChevronRight } from "react-icons/fi";
import { MdChevronLeft } from "react-icons/md";
import locationIcon from '../../assets/images/location-icon.svg'
import removeIcon from '../../assets/images/remove-icon.svg'
import mapImage from '../../assets/images/zone-demo-map.png'
import { HiFilter } from "react-icons/hi";
import addIconColor from "../../assets/images/add-iconColor.svg";


import "../../Css/Cities.css";

function Cities(props) {
  const { show, handleClose, handleShow } = props;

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
                  <Modal.Title>New Vehicle</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Form>
                    <Row>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Vehicle Name<span className="require-star">*</span>
                          </Form.Label>
                          <Form.Control type="name" placeholder="" />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Type <span className="require-star">*</span>
                          </Form.Label>
                          <Form.Select>
                            <option>Default select</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            License Plate
                            <span className="require-star">*</span>
                          </Form.Label>
                          <Form.Control type="name" placeholder="" />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Serial Number<span className="require-star">*</span>
                          </Form.Label>
                          <Form.Control type="name" placeholder="" />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Link City <span className="require-star">*</span>
                          </Form.Label>
                          <Form.Select>
                            <option>Default select</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>Link Customer</Form.Label>
                          <Form.Control type="name" placeholder="" />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Status <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Select>
                            <option>Default select</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Link Bin Type{" "}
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
                                Link Depots
                                <span className="require-star">*</span>{" "}
                              </Form.Label>
                              <Form.Select>
                                <option>Default select</option>
                              </Form.Select>
                            </Form.Group>
                          </Col>
                          <Col lg={6}>
                            <Form.Group className="mb-3" controlId="">
                              <Form.Label>
                                Link Waste Stations{" "}
                                <span className="require-star">*</span>{" "}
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
                            <span className="require-star">*</span>
                          </Form.Label>
                          <Form.Select className="custom-select">
                            <option>Default select</option>
                          </Form.Select>
                          <Form.Text className="text-muted">
                            <Nav.Link>
                              <MdOutlineAdd /> add new diver
                            </Nav.Link>
                          </Form.Text>
                        </Form.Group>
                      </Col>
                      <Row className="mb-3">
                        <Col lg={4}>
                          <div className="working-schedule-text">
                            <p>Schedule - Working Days/ Hours</p>
                          </div>
                        </Col>
                        <Col lg={8}>
                          <Form.Group className="mb-3 
                          " controlId="">
                            <Form.Select>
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
                                    Split Services <FiChevronRight />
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
                                    <MdChevronLeft /> continuous service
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
                                    Split Services <FiChevronRight />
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
                                    Split Services <FiChevronRight />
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
                                    Split Services <FiChevronRight />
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
                                    Split Services <FiChevronRight />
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
                                    Split Services <FiChevronRight />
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
                                    Split Services <FiChevronRight />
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
                              <Col lg={5}>
                                <div className="working-schedule-selected">
                                  <h6>Your Selection:</h6>
                                  <p>Sat to Sun: 09:00 - 17:00</p>
                                  <p>Mon: 09:00-12:00 and 15:00 - 17:00</p>

                                  <Button className="btn save-dark" variant="">
                                    Save
                                  </Button>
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
            <Col lg={3}>
              <div className="zone-list-wrp cities-list-wrp">
                <div className="zone-top">
                  <Form.Group className="search-box" controlId="">
                    <BiSearch />
                    <Form.Control type="search" placeholder="Search" />
                  </Form.Group>
                  <Button className="zone-btn" onClick={handleShow}>+ Add Zone</Button>

                </div>
                <div className="zone-list">
                  <ul className="zone-list-data">
                    <li>
                      <div className="left-items">
                        <Form.Check aria-label="option 1" />
                        <p>CITY Name</p>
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
                  </ul>
                </div>
                <div className="zone-pagination">
                  <div className="pagination-left">
                    <p className="total-zone"></p>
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
            <Col lg={9}>
              <Row>
                <Col lg={12}>
                  <div className="city-details-box">
                    <div className="city-details-wrp">
                      <div className="city-image">
                        <img src={mapImage} className="img-fluid" alt="" />
                      </div>
                      <div className="city-details-text">
                        <div className="city-location">
                          <div className="city-location-left">
                            <h3>London</h3>
                            <p><img src={locationIcon} alt="" /> London, UK</p>
                          </div>
                          <div className="city-location-right">
                            <Button className="city-location-btn-delete" variant="">Delete</Button>
                          </div>
                        </div>
                        <div className="city-data-box">
                          <div className="data-box">
                            <h5>2</h5>
                            <p>Contacts</p>
                          </div>
                          <div className="data-box">
                            <h5>75</h5>
                            <p>Customers</p>
                          </div>
                          <div className="data-box">
                            <h5>234</h5>
                            <p>Vehicles</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="city-details-tabs">
                      <Tab.Container id="left-tabs-example" defaultActiveKey="first">
                        <Row>
                          <Col sm={12}>
                            <Nav variant="pills" className="city-details-tabs-list" >
                              <Nav.Item>
                                <Nav.Link eventKey="overview">Overview</Nav.Link>
                              </Nav.Item>
                              <Nav.Item>
                                <Nav.Link eventKey="contacts">Contacts</Nav.Link>
                              </Nav.Item>
                              <Nav.Item>
                                <Nav.Link eventKey="customers">Customers</Nav.Link>
                              </Nav.Item>
                              <Nav.Item>
                                <Nav.Link eventKey="vehicles">Vehicles</Nav.Link>
                              </Nav.Item>
                            </Nav>
                          </Col>
                        </Row>


                        <Row>
                          <Col sm={12}>
                            <Tab.Content className="city-details-tabs-data">
                              <Tab.Pane eventKey="overview">
                                <Row className="overview-row">
                                  <Col lg={4}>
                                    <Form.Group className="" controlId="formBasicEmail">
                                      <Form.Label>Customers</Form.Label>
                                      <Form.Control type="text" className="custom-input" placeholder="" />
                                    </Form.Group>
                                  </Col>
                                  <Col lg={4}>
                                    <Form.Group className="" controlId="formBasicEmail">
                                      <Form.Label>Vehicles</Form.Label>
                                      <Form.Control type="text" className="custom-input" placeholder="" />
                                    </Form.Group>
                                  </Col>
                                  <Col lg={4}>
                                    <Button variant="light" className="city-location-btn-Show btn">Show</Button>
                                    <Button variant="light" className="city-location-btn-clear btn">Clear Map</Button>
                                  </Col>
                                </Row>
                                <Row>
                                  <Col lg={12}>
                                    <div className="city-map-box mt-5">
                                      <img src="https://iili.io/rU6GQj.png" className="img-fluid" alt="" />
                                    </div>
                                  </Col>
                                </Row>
                              </Tab.Pane>
                              <Tab.Pane eventKey="contacts">
                                <Row>
                                  <Col lg={12}>
                                    <div className="add-contact">
                                      <p>City Contacts</p>
                                      <Button className="btn-add-contact btn">
                                        + Add Contact
                                      </Button>
                                    </div>
                                  </Col>
                                  <Col lg={6}>
                                    <div className="contact-box">
                                      <div className="contact-profile-image">
                                        <img alt="" />
                                      </div>
                                      <div className="contact-profile-details">
                                        <h3>Max Smith</h3>
                                        <p>info@email.com</p>
                                        <p className="contact-email-id">info@email.cpm</p>
                                        <Button className="btn-remove"><img src={removeIcon} alt="" /> Remove</Button>
                                      </div>
                                    </div>
                                  </Col>
                                </Row>
                              </Tab.Pane>
                              <Tab.Pane eventKey="customers">
                                <Row>
                                  <Col lg={6}>
                                    <p className="tab-title">Customers</p>
                                  </Col>
                                </Row>
                                <Row>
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

                                          >
                                            <HiFilter /> Filter
                                          </Button>

                                        </div>
                                        <div className="table-top-right">

                                          <Button
                                            variant=""
                                            className="btn btn-fill"
                                            onClick={handleShow}
                                          >
                                            <img src={addIconColor} alt="" /> Add Customer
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
                                              <th>CUSTOMER Name</th>
                                              <th>TYPE</th>
                                              <th>ZONE</th>
                                              <th>Created by</th>
                                              <th>Actions</th>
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
                                              <td>London 41</td>
                                              <td>Sub-Contractor</td>
                                              <td><span className="table-badge">Zone A</span></td>
                                              <td>Supervisor</td>
                                              <td>
                                                <Dropdown className="action-dropdown">
                                                  <Dropdown.Toggle variant="" id="dropdown-basic">
                                                    Action
                                                  </Dropdown.Toggle>
                                                  <Dropdown.Menu>
                                                    <Dropdown.Item href="#">View</Dropdown.Item>
                                                    <Dropdown.Item href="#">
                                                      Edit
                                                    </Dropdown.Item>
                                                    <Dropdown.Item href="#" >
                                                      Delete
                                                    </Dropdown.Item>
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

                              </Tab.Pane>
                              <Tab.Pane eventKey="vehicles">
                              <Row>
                                  <Col lg={6}>
                                    <p className="tab-title">Customers</p>
                                  </Col>
                                </Row>
                                <Row className="mt-1">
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

                                          >
                                            <HiFilter /> Filter
                                          </Button>

                                        </div>
                                        <div className="table-top-right">

                                          <Button
                                            variant=""
                                            className="btn btn-fill"
                                            onClick={handleShow}
                                          >
                                            <img src={addIconColor} alt="" /> Add Customer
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
                                              <th>CUSTOMER Name</th>
                                              <th>TYPE</th>
                                              <th>ZONE</th>
                                              <th>Created by</th>
                                              <th>Actions</th>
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
                                              <td><p className="name-key">34-565756</p></td>
                                              <td>Sub-Contractor</td>
                                              <td><span className="table-badge">Zone A</span></td>
                                              <td>Supervisor</td>
                                              <td>
                                                <Dropdown className="action-dropdown">
                                                  <Dropdown.Toggle variant="" id="dropdown-basic">
                                                    Action
                                                  </Dropdown.Toggle>
                                                  <Dropdown.Menu>
                                                    <Dropdown.Item href="#">View</Dropdown.Item>
                                                    <Dropdown.Item href="#">
                                                      Edit
                                                    </Dropdown.Item>
                                                    <Dropdown.Item href="#" >
                                                      Delete
                                                    </Dropdown.Item>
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
                              </Tab.Pane>
                            </Tab.Content>
                          </Col>
                        </Row>
                      </Tab.Container>
                    </div>
                  </div>
                </Col>
              </Row>
            </Col>
          </Row>
        </Container>
      </div >
    </>
  );
}

export default Cities;







// import React from "react";
// import {
//   Col,
//   Row,
//   Form,
//   Container,
//   Button,
//   Nav,
//   Modal,
//   Table,
// } from "react-bootstrap";

// import FloatingLabel from "react-bootstrap/FloatingLabel";

// import { BiSearch } from "react-icons/bi";
// import { HiFilter } from "react-icons/hi";
// import { MdOutlineAdd } from "react-icons/md";

// import Header from "../../Components/Header";

// import "../../Css/Bins.css";

// function Cities(props) {
//   const { show, handleClose, handleShow } = props;

//   return (
//     <>
//       <div className="dashboard-view">
//         <Container fluid>
//           <Row>
//             <Col lg={12}>
//               <Header />
//             </Col>
//             <Col lg={12}>
//               <Modal
//                 className="new-wastemgmt-model"
//                 show={show}
//                 onHide={handleClose}
//               >
//                 <Modal.Header closeButton>
//                   <Modal.Title>New Bin Type</Modal.Title>
//                 </Modal.Header>
//                 <Modal.Body>
//                   <Form>
//                     <Row>
//                       <Col lg={6}>
//                         <Form.Group className="mb-3" controlId="">
//                           <Form.Label>
//                             Bin Type Name
//                             <span className="require-star">*</span>
//                           </Form.Label>
//                           <Form.Control type="name" placeholder="" />
//                         </Form.Group>
//                       </Col>
//                       <Col lg={6}>
//                         <Form.Group className="mb-3" controlId="">
//                           <Form.Label>
//                             Emplacement <span className="require-star">*</span>
//                           </Form.Label>
//                           <Form.Select>
//                             <option>Default select</option>
//                           </Form.Select>
//                         </Form.Group>
//                       </Col>

//                       <Col lg={6}>
//                         <Form.Group className="mb-3" controlId="">
//                           <Form.Label>
//                             Vehicle Coupling
//                             <span className="require-star">*</span>
//                           </Form.Label>
//                           <Form.Select>
//                             <option>Default select</option>
//                           </Form.Select>
//                         </Form.Group>
//                       </Col>
//                       <Col lg={6}>
//                         <Form.Group className="mb-3" controlId="">
//                           <Form.Label>
//                             Volume (L) <span className="require-star">*</span>
//                           </Form.Label>
//                           <Form.Control type="name" placeholder="" />
//                         </Form.Group>
//                       </Col>
//                       <Col lg={6}>
//                         <Form.Group className="mb-3" controlId="">
//                           <Form.Label>
//                             Waste Type <span className="require-star">*</span>
//                           </Form.Label>
//                           <Form.Select>
//                             <option>Default select</option>
//                           </Form.Select>
//                         </Form.Group>
//                       </Col>
//                       <Col lg={6}>
//                         <Form.Group className="mb-3" controlId="">
//                           <Form.Label>Waste Disposal Method</Form.Label>
//                           <Form.Select>
//                             <option>Default select</option>
//                           </Form.Select>
//                         </Form.Group>
//                       </Col>
//                     </Row>
//                   </Form>
//                 </Modal.Body>
//                 <Modal.Footer>
//                   <div className="model-footer-left">
//                     <Button
//                       className="btn-null"
//                       variant=""
//                       onClick={handleClose}
//                     >
//                       Cancel
//                     </Button>
//                   </div>
//                   <div className="model-footer-right">
//                     <Button className="btn-outline" variant="">
//                       Save & Add Another
//                     </Button>
//                     <Button
//                       className="btn-fill"
//                       variant=""
//                       onClick={handleClose}
//                     >
//                       Save Place
//                     </Button>
//                   </div>
//                 </Modal.Footer>
//               </Modal>
//             </Col>
//           </Row>

//           <Row className="mt-3">
//             <Col lg={12}></Col>
//           </Row>
//         </Container>
//       </div>
//     </>
//   );
// }

// export default Cities;
