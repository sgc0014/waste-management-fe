import React, { useState } from "react";

import {
  Col,
  Row,
  Form,
  Container,
  Nav,
  Button,
  Modal,
  FloatingLabel,
} from "react-bootstrap";
import Header from "../../Components/Header";
import "../../Css/AdminDashboard.css";
import { ToastContainer } from "react-toastify";
import leftArrow from "../../assets/images/left-arrow-nav.svg";
import GoogleCityPolygonMap from "../../Components/Map/GoogleCityPolygonMap";
import serviceIcon from "../../assets/images/service.svg";
import LayoutContainer from "../../Containers/LayoutContainer";

const AdminContract = () => {
  const [showEditModal, setshowEditModal] = useState(false);
  const handleEditModalClose = () => setshowEditModal(false);
  const [showViewModal, setshowViewModal] = useState(false);
  const handleViewModalClose = () => setshowViewModal(false);

  return (
    <LayoutContainer>
      <div className="dashboard-view">
        <Container fluid>
          <Row>
            <Col lg={12}>
              <Header />
            </Col>
          </Row>
          <Row>
            <div className="admin-dashboard-box">
              <div className="edit-contract-box">
                <div className="edit-contract-top-nav">
                  <Nav.Link href="/admin/sla">
                    {" "}
                    <img src={leftArrow} alt="" /> Contract List
                  </Nav.Link>
                  <Nav.Link href="#">Contract 1</Nav.Link>
                </div>
                <div className="contract-data-box">
                  <div className="contract-box-one">
                    <Row>
                      <Col lg={8}>
                        <Form>
                          <Row>
                            <Col lg={8}>
                              <div className="contract-title">
                                <h3>Contract Details</h3>
                              </div>
                            </Col>
                            <Col lg={8}>
                              <Form.Group
                                className="mb-3 align-items-center"
                                controlId=""
                              >
                                <Form.Label column sm="5">
                                  Contract Name - Client
                                  <span className="require-star">*</span>
                                </Form.Label>
                                <Form.Control
                                  type="name"
                                  placeholder="Name Here"
                                />
                              </Form.Group>
                            </Col>
                            <Col lg={8}>
                              <Form.Group className="mb-3">
                                <Form.Label column sm="5">
                                  Contract Type
                                  <span className="require-star">*</span>
                                </Form.Label>
                                <Form.Select aria-label="Default select example">
                                  <option value="">Select Type</option>
                                  <option value="service_provider">
                                    Service Provider
                                  </option>
                                  <option value="customer">Customer</option>
                                </Form.Select>
                              </Form.Group>
                            </Col>
                            <Row>
                              <Col lg={4}>
                                <Form.Group className="mb-3" controlId="">
                                  <Form.Label>
                                    Contract Start Date{" "}
                                    <span className="require-star">*</span>
                                  </Form.Label>
                                  <Form.Control
                                    type="date"
                                    placeholder="Set Start Date"
                                  />
                                </Form.Group>
                              </Col>
                              <Col lg={4}>
                                <Form.Group className="mb-3" controlId="">
                                  <Form.Label>
                                    Contract End Date{" "}
                                    <span className="require-star">*</span>
                                  </Form.Label>
                                  <Form.Control
                                    type="date"
                                    placeholder="Set End Date"
                                  />
                                </Form.Group>
                              </Col>
                            </Row>
                            <Col lg={8}>
                              <p className="contract-details-title">
                                Status <span className="require-star">*</span>
                              </p>
                              <div className="mb-3 contract-status-box">
                                <Form.Check
                                  inline
                                  label="Active"
                                  name="group1"
                                  type="checkbox"
                                  id="active"
                                />
                                <Form.Check
                                  inline
                                  label="Default"
                                  name="group1"
                                  type="checkbox"
                                  id="default"
                                />
                              </div>
                            </Col>
                            <Col lg={8}>
                              <p className="contract-details-title">Tax</p>
                              <div className="mb-3 contract-tax-box">
                                <Form.Check
                                  inline
                                  label="Active"
                                  name="group1"
                                  type="checkbox"
                                  id="active"
                                />
                                <Form.Control
                                  type="text"
                                  placeholder="New York State, 4% tax"
                                />
                              </div>
                            </Col>
                            <Col lg={8}>
                              <Form.Group className="mb-3">
                                <Form.Label column sm="5">
                                  Subscription
                                  <span className="require-star">*</span>
                                </Form.Label>
                                <Form.Control type="text" placeholder="" />
                              </Form.Group>
                            </Col>
                            <Col lg={8}>
                              <Form.Group className="mb-3">
                                <Form.Label column sm="5">
                                  Point of Interest
                                </Form.Label>
                                <Form.Control
                                  type="text"
                                  placeholder="Point of interest"
                                />
                              </Form.Group>
                            </Col>
                            <Col lg={8}>
                              <Form.Group className="mb-3">
                                <Form.Label column sm="5">
                                  Area of cover
                                  <span className="require-star">*</span>
                                </Form.Label>
                                <Form.Control type="text" placeholder="" />
                              </Form.Group>
                            </Col>
                            <Col lg={8}>
                              <Form.Group className="mb-3" controlId="">
                                <Form.Label>Notes</Form.Label>
                                <FloatingLabel controlId="floatingTextarea2">
                                  <Form.Control
                                    as="textarea"
                                    placeholder="Short Description Here (50 words)"
                                    style={{ height: "150px" }}
                                  />
                                </FloatingLabel>
                              </Form.Group>
                            </Col>
                          </Row>
                        </Form>
                      </Col>
                    </Row>
                  </div>
                  <div className="contact-box-two">
                    <Row>
                      <Col lg={8}>
                        <Form>
                          <Row>
                            <Col lg={8}>
                              <Form.Group className="mb-4" controlId="">
                                <Form.Label>
                                  Select Number of Zones
                                  <span className="require-star">*</span>
                                </Form.Label>
                                <div className="select-zone-number">
                                  <button type="button">
                                    <div className="zone-number-box">
                                      <p>1-3</p>
                                    </div>
                                  </button>
                                  <button type="button">
                                    <div className="zone-number-box">
                                      <p>3-10</p>
                                    </div>
                                  </button>
                                  <button type="button">
                                    <div className="zone-number-box">
                                      <p>10-50</p>
                                    </div>
                                  </button>
                                  <button type="button">
                                    <div className="zone-number-box">
                                      <p>50+</p>
                                    </div>
                                  </button>
                                </div>
                                <p className="form-sub-text">
                                  Customers will see this shortened version of
                                  your statement descriptor
                                </p>
                              </Form.Group>
                            </Col>
                            <Col lg={8}>
                              <Form.Group className="mb-3" controlId="">
                                <Form.Label>
                                  Select Number of Cities
                                  <span className="require-star">*</span>
                                </Form.Label>
                                <div className="select-zone-number">
                                  <button type="button">
                                    <div className="zone-number-box">
                                      <p>1-3</p>
                                    </div>
                                  </button>
                                  <button type="button">
                                    <div className="zone-number-box">
                                      <p>3-10</p>
                                    </div>
                                  </button>
                                  <button type="button">
                                    <div className="zone-number-box">
                                      <p>10-50</p>
                                    </div>
                                  </button>
                                  <button type="button">
                                    <div className="zone-number-box">
                                      <p>50+</p>
                                    </div>
                                  </button>
                                </div>
                                <p className="form-sub-text">
                                  Customers will see this shortened version of
                                  your statement descriptor
                                </p>
                              </Form.Group>
                            </Col>
                            <Col lg={8}>
                              <Form.Group className="mb-1" controlId="">
                                <Form.Label>
                                  Number of Vehicles
                                  <span className="require-star">*</span>
                                </Form.Label>
                                <Form.Control
                                  className="custom-input vehicles-number"
                                  type="number"
                                  placeholder=""
                                />
                              </Form.Group>
                              <p className="form-sub-text">
                                Set the accurate number of vehicles
                              </p>
                            </Col>
                            <Col lg={8}>
                              <Form.Group
                                className="mb-5 services-box"
                                controlId=""
                              >
                                <Form.Label>
                                  Service Level AGREEMENT (Single selection)
                                  <span className="require-star">*</span>
                                </Form.Label>

                                <div className="services-agreement-box">
                                  <div className="services-agreement-box-left">
                                    <div className="services-image">
                                      <img src={serviceIcon} alt="" />
                                    </div>
                                    <div className="services-text">
                                      <h3 className="active">Selection 1</h3>
                                      <p>
                                        Use images to enhance your post flow
                                      </p>
                                    </div>
                                  </div>
                                  <div className="services-agreement-box-right single single-selection-radio">
                                    <Form.Check
                                      name="group1"
                                      type="checkbox"
                                      id="service"
                                    />
                                  </div>
                                </div>
                              </Form.Group>
                            </Col>
                            <Col lg={8}>
                              <Form.Group className="mb-3" controlId="">
                                <Form.Label>
                                  Select Services (multiple selection)
                                  <span className="require-star">*</span>
                                </Form.Label>

                                <div className="services-agreement-box">
                                  <div className="services-agreement-box-left">
                                    <div className="services-image">
                                      <img src={serviceIcon} alt="" />
                                    </div>
                                    <div className="services-text">
                                      <h3 className="active">Trial</h3>
                                      <p>
                                        Use images to enhance your post flow
                                      </p>
                                    </div>
                                  </div>
                                  <div className="services-agreement-box-right single single-selection-radio">
                                    <Form.Check
                                      name="group1"
                                      type="checkbox"
                                      id="service"
                                    />
                                  </div>
                                </div>
                              </Form.Group>
                            </Col>
                          </Row>
                        </Form>
                      </Col>
                    </Row>
                  </div>
                  <div className="contact-box-three">
                    <Row>
                      <Col lg={8}>
                        <Form>
                          <Row>
                            <Col lg={10}>
                              <div className="account-info">
                                <h3>
                                  Invite Contract Members{" "}
                                  <span>(1 invited)</span>{" "}
                                </h3>
                                <p>
                                  If you need more info, please check out{" "}
                                  <button>Help Page</button>{" "}
                                </p>
                              </div>
                              <Form.Group
                                className="mb-1"
                                controlId="formBasicEmail"
                              >
                                <Form.Label>Contact Member E mail</Form.Label>
                              </Form.Group>
                            </Col>

                            <Col lg={4}>
                              <Form.Group
                                className=" align-items-center"
                                controlId=""
                              >
                                <Form.Control
                                  type="email"
                                  placeholder="info@email.com"
                                />
                              </Form.Group>
                            </Col>
                            <Col lg={4}>
                              <Form.Control
                                type="text"
                                placeholder="role"
                                value="Admin"
                              />
                            </Col>
                            <Col lg={4}>
                              <div className="password-btn-box">
                                <Button className="btn resent" variant="">
                                  Resent
                                </Button>
                                <Button
                                  className="btn reset-password"
                                  variant=""
                                >
                                  Reset Password
                                </Button>
                              </div>
                            </Col>
                          </Row>
                        </Form>
                      </Col>
                    </Row>
                  </div>
                  <div className="contact-box-four">
                    <Row>
                      <Col lg={8}>
                        <Form>
                          <Row>
                            <Col lg={10}>
                              <div className="account-info">
                                <h3>General Settings</h3>
                                <p>
                                  If you need more info, please check out{" "}
                                  <button>Help Page</button>{" "}
                                </p>
                              </div>
                            </Col>
                            <Col lg={6}>
                              <Form.Group
                                as={Row}
                                className="mb-4"
                                controlId="formHorizontalEmail"
                              >
                                <Form.Label column sm={4}>
                                  Country{" "}
                                  <span className="require-star">*</span>
                                </Form.Label>
                                <Col sm={8}>
                                  <Form.Control
                                    type="text"
                                    placeholder="country"
                                  />
                                </Col>
                              </Form.Group>
                            </Col>
                            <Col lg={6}>
                              <Form.Group
                                as={Row}
                                className="mb-4"
                                controlId="formHorizontalPassword"
                              >
                                <Form.Label column sm={4}>
                                  Timezone{" "}
                                  <span className="require-star">*</span>
                                </Form.Label>
                                <Col sm={8}>
                                  <Form.Control
                                    type="text"
                                    placeholder="timezone"
                                  />
                                </Col>
                              </Form.Group>
                            </Col>
                            <Col lg={6}>
                              <Form.Group
                                as={Row}
                                className="mb-4"
                                controlId="formHorizontalPassword"
                              >
                                <Form.Label column sm={4}>
                                  Hour Format{" "}
                                  <span className="require-star">*</span>
                                </Form.Label>
                                <Col sm={8}>
                                  <Form.Control
                                    type="text"
                                    placeholder="timezone"
                                  />
                                </Col>
                              </Form.Group>
                            </Col>
                            <Col lg={6}>
                              <Form.Group
                                as={Row}
                                className="mb-4"
                                controlId="formHorizontalPassword"
                              >
                                <Form.Label column sm={4}>
                                  Distance{" "}
                                  <span className="require-star">*</span>
                                </Form.Label>
                                <Col sm={8}>
                                  <Form.Control
                                    type="text"
                                    placeholder="timezone"
                                  />
                                </Col>
                              </Form.Group>
                            </Col>
                            <Col lg={6}>
                              <Form.Group
                                as={Row}
                                className="mb-4"
                                controlId="formHorizontalPassword"
                              >
                                <Form.Label column sm={4}>
                                  Weight <span className="require-star">*</span>
                                </Form.Label>
                                <Col sm={8}>
                                  <Form.Control
                                    type="text"
                                    placeholder="timezone"
                                  />
                                </Col>
                              </Form.Group>
                            </Col>
                            <Col lg={6}>
                              <Form.Group
                                as={Row}
                                className="mb-4"
                                controlId="formHorizontalPassword"
                              >
                                <Form.Label column sm={4}>
                                  Volume <span className="require-star">*</span>
                                </Form.Label>
                                <Col sm={8}>
                                  <Form.Control
                                    type="text"
                                    placeholder="timezone"
                                  />
                                </Col>
                              </Form.Group>
                            </Col>
                            <Col lg={6}>
                              <Form.Group
                                as={Row}
                                className="mb-4"
                                controlId="formHorizontalPassword"
                              >
                                <Form.Label column sm={4}>
                                  Currency
                                  <span className="require-star">*</span>
                                </Form.Label>
                                <Col sm={8}>
                                  <Form.Control
                                    type="text"
                                    placeholder="timezone"
                                  />
                                </Col>
                              </Form.Group>
                            </Col>
                          </Row>
                        </Form>
                      </Col>
                    </Row>
                  </div>
                  <div className="contact-box-five">
                    <Row>
                      <Col lg={8}>
                        <Form>
                          <Row>
                            <Col lg={10}>
                              <div className="account-info">
                                <h3>Contract map coverage</h3>
                              </div>
                            </Col>
                            <Form className="contract-map-coverage-form">
                              <Col lg={12}>
                                <Form.Group
                                  className="mb-4 align-items-center"
                                  controlId=""
                                >
                                  <Form.Label column sm="4">
                                    Enter Adress
                                  </Form.Label>
                                  <Form.Control
                                    type="name"
                                    placeholder="Address 01, Area"
                                  />
                                </Form.Group>
                              </Col>
                              <Col lg={12}>
                                <Form.Group
                                  className="align-items-center"
                                  controlId=""
                                >
                                  <Form.Label column sm="3">
                                    Location on Map
                                    <span className="require-star">*</span>
                                  </Form.Label>
                                </Form.Group>
                              </Col>
                              <Form.Group
                                as={Row}
                                className="mb-2"
                                controlId=""
                              >
                                <Col sm="12">
                                  <div className="map-box">
                                    <div className="map-view">
                                      <div
                                        className="map-control"
                                        style={{ height: "350px" }}
                                      >
                                        <GoogleCityPolygonMap />
                                      </div>
                                    </div>
                                  </div>
                                </Col>
                              </Form.Group>
                              <Row>
                                <Col lg={4}>
                                  <Form.Group
                                    className="mb-4 align-items-center"
                                    controlId=""
                                  >
                                    <Form.Label column sm="4" className="w-100">
                                      Geofence Radius
                                      <span className="require-star">*</span>
                                    </Form.Label>
                                    <Form.Select aria-label="Default select example">
                                      <option value={500} selected>
                                        500 meters
                                      </option>
                                      <option value={1000}>1000 meters</option>
                                      <option value={1500}>1500 meters</option>
                                    </Form.Select>
                                  </Form.Group>
                                </Col>
                                <Col lg={5}>
                                  <p className="form-sub-text">
                                    The geofence radius is used to determine the
                                    location entries that are associated to this
                                    place.
                                  </p>
                                </Col>
                              </Row>
                            </Form>
                          </Row>
                        </Form>
                      </Col>
                    </Row>
                  </div>
                  <div className="contact-box-six">
                    <Row>
                      <Col lg={10}>
                        <Form>
                          <Row>
                            <Col lg={4}>
                              <Form.Group>
                                <Form.Label>Last Modified by</Form.Label>
                                <Form.Control
                                  className="custom-input"
                                  type="email"
                                  placeholder="Admin     23-08-2022"
                                />
                              </Form.Group>
                            </Col>
                            <Col lg={8} data-html2canvas-ignore="true">
                              <div className="tab-bottom-btn justify-content-end">
                                <Button className="btn-null btn " variant="">
                                  Back
                                </Button>
                                <Button
                                  className="btn-null btn pdf-btn mx-3"
                                  variant=""
                                  style={{ color: "white" }}
                                >
                                  Download as PDF
                                </Button>
                                <Button
                                  className="btn-fill btn save-btn"
                                  variant=""
                                >
                                  Save {">"}
                                </Button>
                              </div>
                            </Col>
                          </Row>
                        </Form>
                      </Col>
                    </Row>
                  </div>
                </div>
              </div>
            </div>
          </Row>
        </Container>
        <Modal
          show={showEditModal}
          className="new-wastemgmt-model sla-model"
          onHide={handleEditModalClose}
        >
          <Modal.Header closeButton>
            <Modal.Title>
              Edit <span> Default SLA </span>
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <div className="sla-model-box-top">
                <Row>
                  <Col lg={6}>
                    <Form.Group className="mb-3" controlId="">
                      <Form.Label>
                        {" "}
                        Name <span className="require-star">*</span>
                      </Form.Label>
                      <Form.Control type="name" placeholder="Default SLA" />
                    </Form.Group>
                  </Col>
                  <Col lg={6}>
                    <Form.Group className="mb-3" controlId="">
                      <Form.Label>
                        {" "}
                        Creation Date <span className="require-star">*</span>
                      </Form.Label>
                      <Form.Control type="name" placeholder="Name Here" />
                    </Form.Group>
                  </Col>
                  <Col lg={12}>
                    <Form.Group className="mb-3" controlId="">
                      <Form.Label>Description </Form.Label>
                      <FloatingLabel controlId="floatingTextarea2">
                        <Form.Control
                          as="textarea"
                          placeholder="Short Description Here (50 words)"
                          style={{ height: "100px" }}
                        />
                      </FloatingLabel>
                    </Form.Group>
                  </Col>
                  <Col lg={6}>
                    <Form.Group className=" " controlId="">
                      <Form.Label>
                        Calendar <span className="require-star">*</span>{" "}
                      </Form.Label>
                      <Form.Select aria-label="Default select example">
                        <option>Select Attribute </option>
                        <option value="">Calendar</option>
                        <option value="">Calendar</option>
                        <option value="">Calendar</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col lg={6}>
                    <Button className="btn edit-calendar-sla" variant="link">
                      Edit Calendar / Set new Calendar
                    </Button>
                  </Col>
                </Row>
                <Row>
                  <div className="edit-calendar">
                    <h6>Edit Default calendar or set a new one - Set Hours</h6>
                    <Form>
                      <Form.Group
                        className="edit-calendar-top-input mb-3"
                        controlId="formBasicEmail"
                      >
                        <Form.Control
                          type="text"
                          placeholder="Default Calendar"
                        />
                      </Form.Group>
                      <Form.Group className="edit-calendar-top-select mb-3">
                        <Form.Select id="disabledSelect">
                          <option>Disabled select</option>
                        </Form.Select>
                      </Form.Group>
                      <div className="edit-calendar-date-selection">
                        <Row>
                          <Col lg={10} className="mx-auto">
                            <div className="schedule-sheet">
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
                                      <Form.Control
                                        type="time"
                                        placeholder=""
                                      />
                                    </Form.Group>
                                    <Form.Group>
                                      <Form.Label>to</Form.Label>

                                      <Form.Control
                                        type="time"
                                        placeholder=" "
                                      />
                                    </Form.Group>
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
                                  </div>
                                </Col>
                              </Row>
                            </div>
                          </Col>
                          <Col lg={12}>
                            <div className="edit-calenda-bottom-btn">
                              <Button className="btn-outline" variant="">
                                {" "}
                                Cancel
                              </Button>
                              <Button className="btn-fill" variant="">
                                {" "}
                                Save
                              </Button>
                            </div>
                          </Col>
                        </Row>
                      </div>
                    </Form>
                  </div>
                </Row>
              </div>
              <div className="sla-model-box-center">
                <div className="sla-ticket-title-box">
                  <Row>
                    <Col lg={4}>
                      <h5>Impact</h5>
                    </Col>
                    <Col lg={4}>
                      <h5>First Response</h5>
                    </Col>
                    <Col lg={4}>
                      <h5>Closed Ticket</h5>
                    </Col>
                  </Row>
                </div>
                <div className="sla-ticket-list">
                  <Row>
                    <Col lg={4}>
                      <h5>No Impact</h5>
                    </Col>
                    <Col lg={4}>
                      <div className="sla-form-box">
                        <div className="sla-time-box">
                          <div className="time-inout-box">
                            <input placeholder="3" />
                          </div>
                          <Form.Group className="time-option" controlId="">
                            <Form.Select aria-label="Default select example">
                              <option>Select Attribute </option>
                              <option value="">Hours</option>
                            </Form.Select>
                          </Form.Group>
                        </div>
                        <Nav.Link className="reset-time">Reset</Nav.Link>
                      </div>
                    </Col>
                    <Col lg={4}>
                      <div className="sla-form-box">
                        <div className="sla-time-box">
                          <div className="time-inout-box">
                            <input placeholder="3" />
                          </div>
                          <Form.Group className="time-option" controlId="">
                            <Form.Select aria-label="Default select example">
                              <option>Select Attribute </option>
                              <option value="">Hours</option>
                            </Form.Select>
                          </Form.Group>
                        </div>
                        <Nav.Link className="reset-time">Reset</Nav.Link>
                      </div>
                    </Col>
                  </Row>
                  <Row>
                    <Col lg={4}>
                      <h5>Minor</h5>
                    </Col>
                    <Col lg={4}>
                      <div className="sla-form-box">
                        <div className="sla-time-box">
                          <div className="time-inout-box">
                            <input placeholder="3" />
                          </div>
                          <Form.Group className="time-option" controlId="">
                            <Form.Select aria-label="Default select example">
                              <option>Select Attribute </option>
                              <option value="">Hours</option>
                            </Form.Select>
                          </Form.Group>
                        </div>
                        <Nav.Link className="reset-time">Reset</Nav.Link>
                      </div>
                    </Col>
                    <Col lg={4}>
                      <div className="sla-form-box">
                        <div className="sla-time-box">
                          <div className="time-inout-box">
                            <input placeholder="3" />
                          </div>
                          <Form.Group className="time-option" controlId="">
                            <Form.Select aria-label="Default select example">
                              <option>Select Attribute </option>
                              <option value="">Hours</option>
                            </Form.Select>
                          </Form.Group>
                        </div>
                        <Nav.Link className="reset-time">Reset</Nav.Link>
                      </div>
                    </Col>
                  </Row>
                  <Row>
                    <Col lg={4}>
                      <h5>Major</h5>
                    </Col>
                    <Col lg={4}>
                      <div className="sla-form-box">
                        <div className="sla-time-box">
                          <div className="time-inout-box">
                            <input placeholder="3" />
                          </div>
                          <Form.Group className="time-option" controlId="">
                            <Form.Select aria-label="Default select example">
                              <option>Select Attribute </option>
                              <option value="">Hours</option>
                            </Form.Select>
                          </Form.Group>
                        </div>
                        <Nav.Link className="reset-time">Reset</Nav.Link>
                      </div>
                    </Col>
                    <Col lg={4}>
                      <div className="sla-form-box">
                        <div className="sla-time-box">
                          <div className="time-inout-box">
                            <input placeholder="3" />
                          </div>
                          <Form.Group className="time-option" controlId="">
                            <Form.Select aria-label="Default select example">
                              <option>Select Attribute </option>
                              <option value="">Hours</option>
                            </Form.Select>
                          </Form.Group>
                        </div>
                        <Nav.Link className="reset-time">Reset</Nav.Link>
                      </div>
                    </Col>
                  </Row>
                  <Row>
                    <Col lg={4}>
                      <h5>Minor</h5>
                    </Col>
                    <Col lg={4}>
                      <div className="sla-form-box">
                        <div className="sla-time-box">
                          <div className="time-inout-box">
                            <input placeholder="3" />
                          </div>
                          <Form.Group className="time-option" controlId="">
                            <Form.Select aria-label="Default select example">
                              <option>Select Attribute </option>
                              <option value="">Hours</option>
                            </Form.Select>
                          </Form.Group>
                        </div>
                        <Nav.Link className="reset-time">Reset</Nav.Link>
                      </div>
                    </Col>
                    <Col lg={4}>
                      <div className="sla-form-box">
                        <div className="sla-time-box">
                          <div className="time-inout-box">
                            <input placeholder="3" />
                          </div>
                          <Form.Group className="time-option" controlId="">
                            <Form.Select aria-label="Default select example">
                              <option>Select Attribute </option>
                              <option value="">Hours</option>
                            </Form.Select>
                          </Form.Group>
                        </div>
                        <Nav.Link className="reset-time">Reset</Nav.Link>
                      </div>
                    </Col>
                  </Row>
                  <Row>
                    <Col lg={4}>
                      <h5>Site Down</h5>
                    </Col>
                    <Col lg={4}>
                      <div className="sla-form-box">
                        <div className="sla-time-box">
                          <div className="time-inout-box">
                            <input placeholder="3" />
                          </div>
                          <Form.Group className="time-option" controlId="">
                            <Form.Select aria-label="Default select example">
                              <option>Select Attribute </option>
                              <option value="">Hours</option>
                            </Form.Select>
                          </Form.Group>
                        </div>
                        <Nav.Link className="reset-time">Reset</Nav.Link>
                      </div>
                    </Col>
                    <Col lg={4}>
                      <div className="sla-form-box">
                        <div className="sla-time-box">
                          <div className="time-inout-box">
                            <input placeholder="3" />
                          </div>
                          <Form.Group className="time-option" controlId="">
                            <Form.Select aria-label="Default select example">
                              <option>Select Attribute </option>
                              <option value="">Hours</option>
                            </Form.Select>
                          </Form.Group>
                        </div>
                        <Nav.Link className="reset-time">Reset</Nav.Link>
                      </div>
                    </Col>
                  </Row>
                  <Row>
                    <Col lg={4}>
                      <h5>Server Issue</h5>
                    </Col>
                    <Col lg={4}>
                      <div className="sla-form-box">
                        <div className="sla-time-box">
                          <div className="time-inout-box">
                            <input placeholder="3" />
                          </div>
                          <Form.Group className="time-option" controlId="">
                            <Form.Select aria-label="Default select example">
                              <option>Select Attribute </option>
                              <option value="">Hours</option>
                            </Form.Select>
                          </Form.Group>
                        </div>
                        <Nav.Link className="reset-time">Reset</Nav.Link>
                      </div>
                    </Col>
                    <Col lg={4}>
                      <div className="sla-form-box">
                        <div className="sla-time-box">
                          <div className="time-inout-box">
                            <input placeholder="3" />
                          </div>
                          <Form.Group className="time-option" controlId="">
                            <Form.Select aria-label="Default select example">
                              <option>Select Attribute </option>
                              <option value="">Hours</option>
                            </Form.Select>
                          </Form.Group>
                        </div>
                        <Nav.Link className="reset-time">Reset</Nav.Link>
                      </div>
                    </Col>
                  </Row>
                </div>
                <div className="sla-assigned-customer-list">
                  <Row>
                    {/* <Col lg={6} className="my-3">
                                        <Form.Group className=" " controlId="">
                                            <Form.Label>
                                                Assigned Customer(s) to SLA
                                                <span className="require-star">*</span>{' '}
                                            </Form.Label>
                                            <Multiselect
                                                options={CustomersOptions}
                                                displayValue="name"
                                                selectedValues={Customers}
                                                onSelect={(data) => setCustomers(data)}
                                                onRemove={(data) => setCustomers(data)}
                                            />
                                        </Form.Group>
                                        <div className="position-relative">
                                            <a href="#" className="add-location-icon">
                                                <img src={addLocation} className alt="" /> </a>
                                        </div>
                                    </Col> */}
                    <Col lg={6}>
                      <Form.Group className="custom-input mb-3" controlId="">
                        <Form.Label>
                          {" "}
                          Last Modified by{" "}
                          <span className="require-star">*</span>
                        </Form.Label>
                        <Form.Control type="name" placeholder="" />
                      </Form.Group>
                    </Col>
                  </Row>
                </div>
              </div>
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
                {" "}
                Delete
              </Button>
              <Button className="btn-fill" variant="">
                {" "}
                Save
              </Button>
            </div>
          </Modal.Footer>
        </Modal>
        <Modal
          show={showViewModal}
          className="new-wastemgmt-model sla-model"
          onHide={handleViewModalClose}
        >
          <Modal.Header closeButton>
            <Modal.Title>
              View <span> Default SLA </span>
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <div className="sla-model-box-top">
                <Row>
                  <Col lg={6}>
                    <Form.Group className="mb-3" controlId="">
                      <Form.Label>
                        {" "}
                        Name <span className="require-star">*</span>
                      </Form.Label>
                      <Form.Control type="name" placeholder="Default SLA" />
                    </Form.Group>
                  </Col>
                  <Col lg={6}>
                    <Form.Group className="mb-3" controlId="">
                      <Form.Label>
                        {" "}
                        Creation Date <span className="require-star">*</span>
                      </Form.Label>
                      <Form.Control type="name" placeholder="Name Here" />
                    </Form.Group>
                  </Col>
                  <Col lg={12}>
                    <Form.Group className="mb-3" controlId="">
                      <Form.Label>Description </Form.Label>
                      <FloatingLabel controlId="floatingTextarea2">
                        <Form.Control
                          as="textarea"
                          placeholder="Short Description Here (50 words)"
                          style={{ height: "100px" }}
                        />
                      </FloatingLabel>
                    </Form.Group>
                  </Col>
                  <Col lg={6}>
                    <Form.Group className=" " controlId="">
                      <Form.Label>
                        Calendar <span className="require-star">*</span>{" "}
                      </Form.Label>
                      <Form.Select aria-label="Default select example">
                        <option>Select Attribute </option>
                        <option value="">Calendar</option>
                        <option value="">Calendar</option>
                        <option value="">Calendar</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col lg={6}>
                    <Button className="btn edit-calendar-sla" variant="link">
                      Edit Calendar / Set new Calendar
                    </Button>
                  </Col>
                </Row>
                <Row>
                  <div className="edit-calendar">
                    <h6>Edit Default calendar or set a new one - Set Hours</h6>
                    <Form>
                      <Form.Group
                        className="edit-calendar-top-input mb-3"
                        controlId="formBasicEmail"
                      >
                        <Form.Control
                          type="text"
                          placeholder="Default Calendar"
                        />
                      </Form.Group>
                      <Form.Group className="edit-calendar-top-select mb-3">
                        <Form.Select id="disabledSelect">
                          <option>Disabled select</option>
                        </Form.Select>
                      </Form.Group>
                      <div className="edit-calendar-date-selection">
                        <Row>
                          <Col lg={10} className="mx-auto">
                            <div className="schedule-sheet">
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
                                      <Form.Control
                                        type="time"
                                        placeholder=""
                                      />
                                    </Form.Group>
                                    <Form.Group>
                                      <Form.Label>to</Form.Label>

                                      <Form.Control
                                        type="time"
                                        placeholder=" "
                                      />
                                    </Form.Group>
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
                                  </div>
                                </Col>
                              </Row>
                            </div>
                            <div className="contract-data-box">
                              <div className="contract-box-one">
                                <Row>
                                  <Col lg={8}>
                                    <Form>
                                      <Row>
                                        <Col lg={8}>
                                          <div className="contract-title">
                                            <h3>Contract Details</h3>
                                          </div>
                                        </Col>
                                        <Col lg={8}>
                                          <Form.Group
                                            className="mb-3 align-items-center"
                                            controlId=""
                                          >
                                            <Form.Label column sm="5">
                                              Contract Name - Client
                                              <span className="require-star">
                                                *
                                              </span>
                                            </Form.Label>
                                            <Form.Control
                                              type="name"
                                              placeholder="Name Here"
                                            />
                                          </Form.Group>
                                        </Col>
                                        <Col lg={8}>
                                          <Form.Group className="mb-3">
                                            <Form.Label column sm="5">
                                              Contract Type
                                              <span className="require-star">
                                                *
                                              </span>
                                            </Form.Label>
                                            <Form.Select aria-label="Default select example">
                                              <option value="">
                                                Select Type
                                              </option>
                                              <option value="service_provider">
                                                Service Provider
                                              </option>
                                              <option value="customer">
                                                Customer
                                              </option>
                                            </Form.Select>
                                          </Form.Group>
                                        </Col>
                                        <Row>
                                          <Col lg={4}>
                                            <Form.Group
                                              className="mb-3"
                                              controlId=""
                                            >
                                              <Form.Label>
                                                Contract Start Date{" "}
                                                <span className="require-star">
                                                  *
                                                </span>
                                              </Form.Label>
                                              <Form.Control
                                                type="date"
                                                placeholder="Set Start Date"
                                              />
                                            </Form.Group>
                                          </Col>
                                          <Col lg={4}>
                                            <Form.Group
                                              className="mb-3"
                                              controlId=""
                                            >
                                              <Form.Label>
                                                Contract End Date{" "}
                                                <span className="require-star">
                                                  *
                                                </span>
                                              </Form.Label>
                                              <Form.Control
                                                type="date"
                                                placeholder="Set End Date"
                                              />
                                            </Form.Group>
                                          </Col>
                                        </Row>
                                        <Col lg={8}>
                                          <p className="contract-details-title">
                                            Status{" "}
                                            <span className="require-star">
                                              *
                                            </span>
                                          </p>
                                          <div className="mb-3 contract-status-box">
                                            <Form.Check
                                              inline
                                              label="Active"
                                              name="group1"
                                              type="checkbox"
                                              id="active"
                                            />
                                            <Form.Check
                                              inline
                                              label="Default"
                                              name="group1"
                                              type="checkbox"
                                              id="default"
                                            />
                                          </div>
                                        </Col>
                                        <Col lg={8}>
                                          <p className="contract-details-title">
                                            Tax
                                          </p>
                                          <div className="mb-3 contract-tax-box">
                                            <Form.Check
                                              inline
                                              label="Active"
                                              name="group1"
                                              type="checkbox"
                                              id="active"
                                            />
                                            <Form.Control
                                              type="text"
                                              placeholder="New York State, 4% tax"
                                            />
                                          </div>
                                        </Col>
                                        <Col lg={8}>
                                          <Form.Group className="mb-3">
                                            <Form.Label column sm="5">
                                              Subscription
                                              <span className="require-star">
                                                *
                                              </span>
                                            </Form.Label>
                                            <Form.Control
                                              type="text"
                                              placeholder=""
                                            />
                                          </Form.Group>
                                        </Col>
                                        <Col lg={8}>
                                          <Form.Group className="mb-3">
                                            <Form.Label column sm="5">
                                              Point of Interest
                                            </Form.Label>
                                            <Form.Control
                                              type="text"
                                              placeholder="Point of interest"
                                            />
                                          </Form.Group>
                                        </Col>
                                        <Col lg={8}>
                                          <Form.Group className="mb-3">
                                            <Form.Label column sm="5">
                                              Area of cover
                                              <span className="require-star">
                                                *
                                              </span>
                                            </Form.Label>
                                            <Form.Control
                                              type="text"
                                              placeholder=""
                                            />
                                          </Form.Group>
                                        </Col>
                                        <Col lg={8}>
                                          <Form.Group
                                            className="mb-3"
                                            controlId=""
                                          >
                                            <Form.Label>Notes</Form.Label>
                                            <FloatingLabel controlId="floatingTextarea2">
                                              <Form.Control
                                                as="textarea"
                                                placeholder="Short Description Here (50 words)"
                                                style={{ height: "150px" }}
                                              />
                                            </FloatingLabel>
                                          </Form.Group>
                                        </Col>
                                      </Row>
                                    </Form>
                                  </Col>
                                </Row>
                              </div>
                              <div className="contact-box-two">
                                <Row>
                                  <Col lg={8}>
                                    <Form>
                                      <Row>
                                        <Col lg={8}>
                                          <Form.Group
                                            className="mb-4"
                                            controlId=""
                                          >
                                            <Form.Label>
                                              Select Number of Zones
                                              <span className="require-star">
                                                *
                                              </span>
                                            </Form.Label>
                                            <div className="select-zone-number">
                                              <button type="button">
                                                <div className="zone-number-box">
                                                  <p>1-3</p>
                                                </div>
                                              </button>
                                              <button type="button">
                                                <div className="zone-number-box">
                                                  <p>3-10</p>
                                                </div>
                                              </button>
                                              <button type="button">
                                                <div className="zone-number-box">
                                                  <p>10-50</p>
                                                </div>
                                              </button>
                                              <button type="button">
                                                <div className="zone-number-box">
                                                  <p>50+</p>
                                                </div>
                                              </button>
                                            </div>
                                            <p className="form-sub-text">
                                              Customers will see this shortened
                                              version of your statement
                                              descriptor
                                            </p>
                                          </Form.Group>
                                        </Col>
                                        <Col lg={8}>
                                          <Form.Group
                                            className="mb-3"
                                            controlId=""
                                          >
                                            <Form.Label>
                                              Select Number of Cities
                                              <span className="require-star">
                                                *
                                              </span>
                                            </Form.Label>
                                            <div className="select-zone-number">
                                              <button type="button">
                                                <div className="zone-number-box">
                                                  <p>1-3</p>
                                                </div>
                                              </button>
                                              <button type="button">
                                                <div className="zone-number-box">
                                                  <p>3-10</p>
                                                </div>
                                              </button>
                                              <button type="button">
                                                <div className="zone-number-box">
                                                  <p>10-50</p>
                                                </div>
                                              </button>
                                              <button type="button">
                                                <div className="zone-number-box">
                                                  <p>50+</p>
                                                </div>
                                              </button>
                                            </div>
                                            <p className="form-sub-text">
                                              Customers will see this shortened
                                              version of your statement
                                              descriptor
                                            </p>
                                          </Form.Group>
                                        </Col>
                                        <Col lg={8}>
                                          <Form.Group
                                            className="mb-1"
                                            controlId=""
                                          >
                                            <Form.Label>
                                              Number of Vehicles
                                              <span className="require-star">
                                                *
                                              </span>
                                            </Form.Label>
                                            <Form.Control
                                              className="custom-input vehicles-number"
                                              type="number"
                                              placeholder=""
                                            />
                                          </Form.Group>
                                          <p className="form-sub-text">
                                            Set the accurate number of vehicles
                                          </p>
                                        </Col>
                                        <Col lg={8}>
                                          <Form.Group
                                            className="mb-5 services-box"
                                            controlId=""
                                          >
                                            <Form.Label>
                                              Service Level AGREEMENT (Single
                                              selection)
                                              <span className="require-star">
                                                *
                                              </span>
                                            </Form.Label>

                                            <div className="services-agreement-box">
                                              <div className="services-agreement-box-left">
                                                <div className="services-image">
                                                  <img
                                                    src={serviceIcon}
                                                    alt=""
                                                  />
                                                </div>
                                                <div className="services-text">
                                                  <h3 className="active">
                                                    Selection 1
                                                  </h3>
                                                  <p>
                                                    Use images to enhance your
                                                    post flow
                                                  </p>
                                                </div>
                                              </div>
                                              <div className="services-agreement-box-right single single-selection-radio">
                                                <Form.Check
                                                  name="group1"
                                                  type="checkbox"
                                                  id="service"
                                                />
                                              </div>
                                            </div>
                                          </Form.Group>
                                        </Col>
                                        <Col lg={8}>
                                          <Form.Group
                                            className="mb-3"
                                            controlId=""
                                          >
                                            <Form.Label>
                                              Select Services (multiple
                                              selection)
                                              <span className="require-star">
                                                *
                                              </span>
                                            </Form.Label>

                                            <div className="services-agreement-box">
                                              <div className="services-agreement-box-left">
                                                <div className="services-image">
                                                  <img
                                                    src={serviceIcon}
                                                    alt=""
                                                  />
                                                </div>
                                                <div className="services-text">
                                                  <h3 className="active">
                                                    Trial
                                                  </h3>
                                                  <p>
                                                    Use images to enhance your
                                                    post flow
                                                  </p>
                                                </div>
                                              </div>
                                              <div className="services-agreement-box-right single single-selection-radio">
                                                <Form.Check
                                                  name="group1"
                                                  type="checkbox"
                                                  id="service"
                                                />
                                              </div>
                                            </div>
                                          </Form.Group>
                                        </Col>
                                      </Row>
                                    </Form>
                                  </Col>
                                </Row>
                              </div>
                              <div className="contact-box-three">
                                <Row>
                                  <Col lg={8}>
                                    <Form>
                                      <Row>
                                        <Col lg={10}>
                                          <div className="account-info">
                                            <h3>
                                              Invite Contract Members{" "}
                                              <span>(1 invited)</span>{" "}
                                            </h3>
                                            <p>
                                              If you need more info, please
                                              check out{" "}
                                              <a href="#">Help Page</a>{" "}
                                            </p>
                                          </div>
                                          <Form.Group
                                            className="mb-1"
                                            controlId="formBasicEmail"
                                          >
                                            <Form.Label>
                                              Contact Member E mail
                                            </Form.Label>
                                          </Form.Group>
                                        </Col>

                                        <Col lg={4}>
                                          <Form.Group
                                            className=" align-items-center"
                                            controlId=""
                                          >
                                            <Form.Control
                                              type="email"
                                              placeholder="info@email.com"
                                            />
                                          </Form.Group>
                                        </Col>
                                        <Col lg={4}>
                                          <Form.Control
                                            type="text"
                                            placeholder="role"
                                            value="Admin"
                                          />
                                        </Col>
                                        <Col lg={4}>
                                          <div className="password-btn-box">
                                            <Button
                                              className="btn resent"
                                              variant=""
                                            >
                                              Resent
                                            </Button>
                                            <Button
                                              className="btn reset-password"
                                              variant=""
                                            >
                                              Reset Password
                                            </Button>
                                          </div>
                                        </Col>
                                      </Row>
                                    </Form>
                                  </Col>
                                </Row>
                              </div>
                              <div className="contact-box-four">
                                <Row>
                                  <Col lg={8}>
                                    <Form>
                                      <Row>
                                        <Col lg={10}>
                                          <div className="account-info">
                                            <h3>General Settings</h3>
                                            <p>
                                              If you need more info, please
                                              check out{" "}
                                              <a href="#">Help Page</a>{" "}
                                            </p>
                                          </div>
                                        </Col>
                                        <Col lg={6}>
                                          <Form.Group
                                            as={Row}
                                            className="mb-4"
                                            controlId="formHorizontalEmail"
                                          >
                                            <Form.Label column sm={4}>
                                              Country
                                              <span className="require-star">
                                                *
                                              </span>
                                            </Form.Label>
                                            <Col sm={8}>
                                              <Form.Control
                                                type="text"
                                                placeholder="country"
                                              />
                                            </Col>
                                          </Form.Group>
                                        </Col>
                                        <Col lg={6}>
                                          <Form.Group
                                            as={Row}
                                            className="mb-4"
                                            controlId="formHorizontalPassword"
                                          >
                                            <Form.Label column sm={4}>
                                              Timezone{" "}
                                              <span className="require-star">
                                                *
                                              </span>
                                            </Form.Label>
                                            <Col sm={8}>
                                              <Form.Control
                                                type="text"
                                                placeholder="timezone"
                                              />
                                            </Col>
                                          </Form.Group>
                                        </Col>
                                        <Col lg={6}>
                                          <Form.Group
                                            as={Row}
                                            className="mb-4"
                                            controlId="formHorizontalPassword"
                                          >
                                            <Form.Label column sm={4}>
                                              Hour Format{" "}
                                              <span className="require-star">
                                                *
                                              </span>
                                            </Form.Label>
                                            <Col sm={8}>
                                              <Form.Control
                                                type="text"
                                                placeholder="timezone"
                                              />
                                            </Col>
                                          </Form.Group>
                                        </Col>
                                        <Col lg={6}>
                                          <Form.Group
                                            as={Row}
                                            className="mb-4"
                                            controlId="formHorizontalPassword"
                                          >
                                            <Form.Label column sm={4}>
                                              Distance{" "}
                                              <span className="require-star">
                                                *
                                              </span>
                                            </Form.Label>
                                            <Col sm={8}>
                                              <Form.Control
                                                type="text"
                                                placeholder="timezone"
                                              />
                                            </Col>
                                          </Form.Group>
                                        </Col>
                                        <Col lg={6}>
                                          <Form.Group
                                            as={Row}
                                            className="mb-4"
                                            controlId="formHorizontalPassword"
                                          >
                                            <Form.Label column sm={4}>
                                              Weight{" "}
                                              <span className="require-star">
                                                *
                                              </span>
                                            </Form.Label>
                                            <Col sm={8}>
                                              <Form.Control
                                                type="text"
                                                placeholder="timezone"
                                              />
                                            </Col>
                                          </Form.Group>
                                        </Col>
                                        <Col lg={6}>
                                          <Form.Group
                                            as={Row}
                                            className="mb-4"
                                            controlId="formHorizontalPassword"
                                          >
                                            <Form.Label column sm={4}>
                                              Volume{" "}
                                              <span className="require-star">
                                                *
                                              </span>
                                            </Form.Label>
                                            <Col sm={8}>
                                              <Form.Control
                                                type="text"
                                                placeholder="timezone"
                                              />
                                            </Col>
                                          </Form.Group>
                                        </Col>
                                        <Col lg={6}>
                                          <Form.Group
                                            as={Row}
                                            className="mb-4"
                                            controlId="formHorizontalPassword"
                                          >
                                            <Form.Label column sm={4}>
                                              Currency
                                              <span className="require-star">
                                                *
                                              </span>
                                            </Form.Label>
                                            <Col sm={8}>
                                              <Form.Control
                                                type="text"
                                                placeholder="timezone"
                                              />
                                            </Col>
                                          </Form.Group>
                                        </Col>
                                      </Row>
                                    </Form>
                                  </Col>
                                </Row>
                              </div>
                              <div className="contact-box-five">
                                <Row>
                                  <Col lg={8}>
                                    <Form>
                                      <Row>
                                        <Col lg={10}>
                                          <div className="account-info">
                                            <h3>Contract map coverage</h3>
                                          </div>
                                        </Col>
                                        <Form className="contract-map-coverage-form">
                                          <Col lg={12}>
                                            <Form.Group
                                              className="mb-4 align-items-center"
                                              controlId=""
                                            >
                                              <Form.Label column sm="4">
                                                Enter Adress
                                              </Form.Label>
                                              <Form.Control
                                                type="name"
                                                placeholder="Address 01, Area"
                                              />
                                            </Form.Group>
                                          </Col>
                                          <Col lg={12}>
                                            <Form.Group
                                              className="align-items-center"
                                              controlId=""
                                            >
                                              <Form.Label column sm="3">
                                                Location on Map
                                                <span className="require-star">
                                                  *
                                                </span>
                                              </Form.Label>
                                            </Form.Group>
                                          </Col>
                                          <Form.Group
                                            as={Row}
                                            className="mb-2"
                                            controlId=""
                                          >
                                            <Col sm="12">
                                              <div className="map-box">
                                                <div className="map-view">
                                                  <div
                                                    className="map-control"
                                                    style={{ height: "350px" }}
                                                  >
                                                    <GoogleCityPolygonMap />
                                                  </div>
                                                </div>
                                              </div>
                                            </Col>
                                          </Form.Group>
                                          <Row>
                                            <Col lg={4}>
                                              <Form.Group
                                                className="mb-4 align-items-center"
                                                controlId=""
                                              >
                                                <Form.Label
                                                  column
                                                  sm="4"
                                                  className="w-100"
                                                >
                                                  Geofence Radius
                                                  <span className="require-star">
                                                    *
                                                  </span>
                                                </Form.Label>
                                                <Form.Select aria-label="Default select example">
                                                  <option value={500} selected>
                                                    500 meters
                                                  </option>
                                                  <option value={1000}>
                                                    1000 meters
                                                  </option>
                                                  <option value={1500}>
                                                    1500 meters
                                                  </option>
                                                </Form.Select>
                                              </Form.Group>
                                            </Col>
                                            <Col lg={5}>
                                              <p className="form-sub-text">
                                                The geofence radius is used to
                                                determine the location entries
                                                that are associated to this
                                                place.
                                              </p>
                                            </Col>
                                          </Row>
                                        </Form>
                                      </Row>
                                    </Form>
                                  </Col>
                                </Row>
                              </div>
                              <div className="contact-box-six">
                                <Row>
                                  <Col lg={10}>
                                    <Form>
                                      <Row>
                                        <Col lg={4}>
                                          <Form.Group>
                                            <Form.Label>
                                              Last Modified by
                                            </Form.Label>
                                            <Form.Control
                                              className="custom-input"
                                              type="email"
                                              placeholder="Admin     23-08-2022"
                                            />
                                          </Form.Group>
                                        </Col>
                                        <Col
                                          lg={8}
                                          data-html2canvas-ignore="true"
                                        >
                                          <div className="tab-bottom-btn justify-content-end">
                                            <Button
                                              className="btn-null btn "
                                              variant=""
                                            >
                                              Back
                                            </Button>
                                            <Button
                                              className="btn-null btn pdf-btn mx-3"
                                              variant=""
                                              style={{ color: "white" }}
                                            >
                                              Download as PDF
                                            </Button>
                                            <Button
                                              className="btn-fill btn save-btn"
                                              variant=""
                                            >
                                              Save {">"}
                                            </Button>
                                          </div>
                                        </Col>
                                      </Row>
                                    </Form>
                                  </Col>
                                </Row>
                              </div>
                            </div>
                          </Col>
                        </Row>
                      </div>
                    </Form>
                  </div>
                </Row>
              </div>
              <div className="sla-model-box-center">
                <div className="sla-ticket-title-box">
                  <Row>
                    <Col lg={4}>
                      <h5>Impact</h5>
                    </Col>
                    <Col lg={4}>
                      <h5>First Response</h5>
                    </Col>
                    <Col lg={4}>
                      <h5>Closed Ticket</h5>
                    </Col>
                  </Row>
                </div>
                <div className="sla-ticket-list">
                  <Row>
                    <Col lg={4}>
                      <h5>No Impact</h5>
                    </Col>
                    <Col lg={4}>
                      <div className="sla-form-box">
                        <div className="sla-time-box">
                          <div className="time-inout-box">
                            <input placeholder="3" />
                          </div>
                          <Form.Group className="time-option" controlId="">
                            <Form.Select aria-label="Default select example">
                              <option>Select Attribute </option>
                              <option value="">Hours</option>
                            </Form.Select>
                          </Form.Group>
                        </div>
                        <Nav.Link className="reset-time">Reset</Nav.Link>
                      </div>
                    </Col>
                    <Col lg={4}>
                      <div className="sla-form-box">
                        <div className="sla-time-box">
                          <div className="time-inout-box">
                            <input placeholder="3" />
                          </div>
                          <Form.Group className="time-option" controlId="">
                            <Form.Select aria-label="Default select example">
                              <option>Select Attribute </option>
                              <option value="">Hours</option>
                            </Form.Select>
                          </Form.Group>
                        </div>
                        <Nav.Link className="reset-time">Reset</Nav.Link>
                      </div>
                    </Col>
                  </Row>
                  <Row>
                    <Col lg={4}>
                      <h5>Minor</h5>
                    </Col>
                    <Col lg={4}>
                      <div className="sla-form-box">
                        <div className="sla-time-box">
                          <div className="time-inout-box">
                            <input placeholder="3" />
                          </div>
                          <Form.Group className="time-option" controlId="">
                            <Form.Select aria-label="Default select example">
                              <option>Select Attribute </option>
                              <option value="">Hours</option>
                            </Form.Select>
                          </Form.Group>
                        </div>
                        <Nav.Link className="reset-time">Reset</Nav.Link>
                      </div>
                    </Col>
                    <Col lg={4}>
                      <div className="sla-form-box">
                        <div className="sla-time-box">
                          <div className="time-inout-box">
                            <input placeholder="3" />
                          </div>
                          <Form.Group className="time-option" controlId="">
                            <Form.Select aria-label="Default select example">
                              <option>Select Attribute </option>
                              <option value="">Hours</option>
                            </Form.Select>
                          </Form.Group>
                        </div>
                        <Nav.Link className="reset-time">Reset</Nav.Link>
                      </div>
                    </Col>
                  </Row>
                  <Row>
                    <Col lg={4}>
                      <h5>Major</h5>
                    </Col>
                    <Col lg={4}>
                      <div className="sla-form-box">
                        <div className="sla-time-box">
                          <div className="time-inout-box">
                            <input placeholder="3" />
                          </div>
                          <Form.Group className="time-option" controlId="">
                            <Form.Select aria-label="Default select example">
                              <option>Select Attribute </option>
                              <option value="">Hours</option>
                            </Form.Select>
                          </Form.Group>
                        </div>
                        <Nav.Link className="reset-time">Reset</Nav.Link>
                      </div>
                    </Col>
                    <Col lg={4}>
                      <div className="sla-form-box">
                        <div className="sla-time-box">
                          <div className="time-inout-box">
                            <input placeholder="3" />
                          </div>
                          <Form.Group className="time-option" controlId="">
                            <Form.Select aria-label="Default select example">
                              <option>Select Attribute </option>
                              <option value="">Hours</option>
                            </Form.Select>
                          </Form.Group>
                        </div>
                        <Nav.Link className="reset-time">Reset</Nav.Link>
                      </div>
                    </Col>
                  </Row>
                  <Row>
                    <Col lg={4}>
                      <h5>Minor</h5>
                    </Col>
                    <Col lg={4}>
                      <div className="sla-form-box">
                        <div className="sla-time-box">
                          <div className="time-inout-box">
                            <input placeholder="3" />
                          </div>
                          <Form.Group className="time-option" controlId="">
                            <Form.Select aria-label="Default select example">
                              <option>Select Attribute </option>
                              <option value="">Hours</option>
                            </Form.Select>
                          </Form.Group>
                        </div>
                        <Nav.Link className="reset-time">Reset</Nav.Link>
                      </div>
                    </Col>
                    <Col lg={4}>
                      <div className="sla-form-box">
                        <div className="sla-time-box">
                          <div className="time-inout-box">
                            <input placeholder="3" />
                          </div>
                          <Form.Group className="time-option" controlId="">
                            <Form.Select aria-label="Default select example">
                              <option>Select Attribute </option>
                              <option value="">Hours</option>
                            </Form.Select>
                          </Form.Group>
                        </div>
                        <Nav.Link className="reset-time">Reset</Nav.Link>
                      </div>
                    </Col>
                  </Row>
                  <Row>
                    <Col lg={4}>
                      <h5>Site Down</h5>
                    </Col>
                    <Col lg={4}>
                      <div className="sla-form-box">
                        <div className="sla-time-box">
                          <div className="time-inout-box">
                            <input placeholder="3" />
                          </div>
                          <Form.Group className="time-option" controlId="">
                            <Form.Select aria-label="Default select example">
                              <option>Select Attribute </option>
                              <option value="">Hours</option>
                            </Form.Select>
                          </Form.Group>
                        </div>
                        <Nav.Link className="reset-time">Reset</Nav.Link>
                      </div>
                    </Col>
                    <Col lg={4}>
                      <div className="sla-form-box">
                        <div className="sla-time-box">
                          <div className="time-inout-box">
                            <input placeholder="3" />
                          </div>
                          <Form.Group className="time-option" controlId="">
                            <Form.Select aria-label="Default select example">
                              <option>Select Attribute </option>
                              <option value="">Hours</option>
                            </Form.Select>
                          </Form.Group>
                        </div>
                        <Nav.Link className="reset-time">Reset</Nav.Link>
                      </div>
                    </Col>
                  </Row>
                  <Row>
                    <Col lg={4}>
                      <h5>Server Issue</h5>
                    </Col>
                    <Col lg={4}>
                      <div className="sla-form-box">
                        <div className="sla-time-box">
                          <div className="time-inout-box">
                            <input placeholder="3" />
                          </div>
                          <Form.Group className="time-option" controlId="">
                            <Form.Select aria-label="Default select example">
                              <option>Select Attribute </option>
                              <option value="">Hours</option>
                            </Form.Select>
                          </Form.Group>
                        </div>
                        <Nav.Link className="reset-time">Reset</Nav.Link>
                      </div>
                    </Col>
                    <Col lg={4}>
                      <div className="sla-form-box">
                        <div className="sla-time-box">
                          <div className="time-inout-box">
                            <input placeholder="3" />
                          </div>
                          <Form.Group className="time-option" controlId="">
                            <Form.Select aria-label="Default select example">
                              <option>Select Attribute </option>
                              <option value="">Hours</option>
                            </Form.Select>
                          </Form.Group>
                        </div>
                        <Nav.Link className="reset-time">Reset</Nav.Link>
                      </div>
                    </Col>
                  </Row>
                </div>
                <div className="sla-assigned-customer-list">
                  <Row>
                    {/* <Col lg={6} className="my-3">
                                        <Form.Group className=" " controlId="">
                                            <Form.Label>
                                                Assigned Customer(s) to SLA
                                                <span className="require-star">*</span>{' '}
                                            </Form.Label>
                                            <Multiselect
                                                options={CustomersOptions}
                                                displayValue="name"
                                                selectedValues={Customers}
                                                onSelect={(data) => setCustomers(data)}
                                                onRemove={(data) => setCustomers(data)}
                                            />
                                        </Form.Group>
                                        <div className="position-relative">
                                            <a href="#" className="add-location-icon">
                                                <img src={addLocation} className alt="" /> </a>
                                        </div>
                                    </Col> */}
                    <Col lg={6}>
                      <Form.Group className="custom-input mb-3" controlId="">
                        <Form.Label>
                          {" "}
                          Last Modified by{" "}
                          <span className="require-star">*</span>
                        </Form.Label>
                        <Form.Control type="name" placeholder="" />
                      </Form.Group>
                    </Col>
                  </Row>
                </div>
              </div>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <div className="model-footer-left">
              <Button
                className="btn-null"
                variant=""
                onClick={handleViewModalClose}
              >
                Cancel
              </Button>
            </div>
            <div className="model-footer-right">
              <Button className="btn-outline" variant="">
                {" "}
                Delete
              </Button>
              <Button className="btn-fill" variant="">
                {" "}
                Save
              </Button>
            </div>
          </Modal.Footer>
        </Modal>
        <ToastContainer />
      </div>
    </LayoutContainer>
  );
};

export default AdminContract;
