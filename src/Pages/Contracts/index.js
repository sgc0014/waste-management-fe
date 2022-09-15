import React, { useEffect, useState } from "react";
import {
  Col,
  Row,
  Form,
  Container,
  Button,
  Nav,
  Modal,
  Table,
  Alert,
} from "react-bootstrap";
import { useLocation } from "react-router-dom";

import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import { DataTable } from "../../Components";

import Header from "../../Components/Header";
import { RiBarChartLine } from "react-icons/ri";
import { IoNotificationsSharp } from "react-icons/io5";
import { MdOutlineAdd } from "react-icons/md";
import { BiSearch } from "react-icons/bi";
import { HiFilter } from "react-icons/hi";
import alertImage from "../../assets/images/alert.png";
import mapImage from "../../assets/images/map.png";
import closeIcon from "../../assets/images/close.svg";
import serviceIcon from "../../assets/images/service.svg";


import "../../Css/Contracts.css";

function Contracts(props) {
  const { show, handleClose, handleShow } = props;
  const location = useLocation();
  const [path, setPath] = useState("");
  useEffect(() => {
    setPath(location?.pathname);
  });

  return (
    <>
      <div className="getting-started-wrp">
        <div className="sidebar-view myContracts">
          <div className="sidebar-view-page-title">
            <h6>My <br /> Contracts</h6>
          </div>
          <div className="sidebar-view-sub-menu">
            <p>There are no contracts added yet.</p>
            <p>Kickstart your CRM by adding a your first customer</p>
            <Button className="btn btn-fill btn" variant="">
              <span>+</span> <span>Add New Contract</span>
            </Button>
          </div>
        </div>

        <div className="dashboard-view">
          <Container fluid>
            <Row>
              <Col lg={12}>
                <div className="dashboard-top-header">
                  <div className="header-left-items">
                    <div className="header-page-location">
                      <h3>Getting Started</h3>
                    </div>
                  </div>
                  <div className="header-right-items">
                    <div className="right-icons">
                      <Nav.Link>
                        <RiBarChartLine />
                      </Nav.Link>
                      <Nav.Link>
                        <IoNotificationsSharp />{" "}
                      </Nav.Link>
                      <Button variant="" className="add-btn">
                        <MdOutlineAdd />{" "}
                      </Button>
                    </div>
                  </div>
                </div>
              </Col>
            </Row>
            <Row>
              <Col lg={12}>
                <div className="welcome-user-alert">
                  <Alert className="alert-box mt-3" variant="">
                    <div className="alert-image">
                      <img src={alertImage} alt="" />
                    </div>
                    <div className="alert-text">
                      <Alert.Heading>
                        Welcome <span>User 1</span>
                      </Alert.Heading>
                      <p>
                        Start by adding all the details and preferences for
                        your contract
                      </p>
                    </div>
                    <div className="close-icon">
                      <a href="#"><img src={closeIcon} alt="" /></a>
                    </div>
                  </Alert>
                </div>
              </Col>
              <Col md={12}>
                <div className="contract-data">
                  <Tabs
                    defaultActiveKey="generalSettings"
                    id="uncontrolled-tab-example"
                    className="mb-3"
                  >
                    <Tab
                      eventKey="generalSettings"
                      title="Account Info"
                    >
                      <div className="tab-view">
                        <Row className="justify-content-center mt-3">
                          <Col lg={7}>
                            <div className="account-info">
                              <h3>Contract Details</h3>
                              <p>If you need more info, please check out <a href="#">Help Page</a> </p>
                            </div>
                          </Col>
                          <Col lg={7}>
                            <Form>
                              <Row>
                                <Col lg={12}>
                                  <Form.Group
                                    className="mb-4 align-items-center"
                                    controlId="">
                                    <Form.Label column sm="4">
                                      Contract Name
                                      <span className="require-star">*</span>
                                    </Form.Label>
                                    <Form.Control
                                      type="name"
                                      placeholder="Enter Name" />
                                    {/* <span className="error-msg">
                                    This field is require
                                  </span> */}
                                  </Form.Group>
                                </Col>
                                <Col lg={6}>
                                  <Form.Group className="mb-3" controlId="">
                                    <Form.Label>Contract Start Date <span className="require-star">*</span></Form.Label>
                                    <Form.Control type="date" placeholder="Set Start Date" />
                                  </Form.Group>
                                </Col>
                                <Col lg={6}>
                                  <Form.Group className="mb-3" controlId="">
                                    <Form.Label>Contract End Date <span className="require-star">*</span></Form.Label>
                                    <Form.Control type="date" placeholder="Set End Date" />
                                  </Form.Group>
                                </Col>
                                <Col lg={12}>
                                  <Form.Group className="mb-3" controlId="">
                                    <Form.Label>Select Number of Zones<span className="require-star">*</span></Form.Label>
                                    <div className="select-zone-number">
                                      <a href="#">
                                        <div className="zone-number-box">
                                          <p>1-3</p>
                                        </div>
                                      </a>
                                      <a href="#">
                                        <div className="zone-number-box">
                                          <p>1-3</p>
                                        </div>
                                      </a>
                                      <a href="#">
                                        <div className="zone-number-box">
                                          <p>1-3</p>
                                        </div>
                                      </a>
                                      <a href="#">
                                        <div className="zone-number-box">
                                          <p>1-3</p>
                                        </div>
                                      </a>
                                    </div>
                                    <p className="form-sub-text">Customers will see this shortened version of your statement descriptor</p>
                                  </Form.Group>
                                </Col>
                                <Col lg={12}>
                                  <Form.Group className="mb-3" controlId="">
                                    <Form.Label>Select Number of Zones<span className="require-star">*</span></Form.Label>
                                    <div className="select-zone-number">
                                      <a href="#">
                                        <div className="zone-number-box">
                                          <p>1-3</p>
                                        </div>
                                      </a>
                                      <a href="#">
                                        <div className="zone-number-box">
                                          <p>1-3</p>
                                        </div>
                                      </a>
                                      <a href="#">
                                        <div className="zone-number-box">
                                          <p>1-3</p>
                                        </div>
                                      </a>
                                      <a href="#">
                                        <div className="zone-number-box">
                                          <p>1-3</p>
                                        </div>
                                      </a>
                                    </div>
                                    <p className="form-sub-text">Customers will see this shortened version of your statement descriptor</p>
                                  </Form.Group>
                                </Col>
                                <Col lg={8}>
                                  <Form.Group className="mb-3" controlId="">
                                    <Form.Label>Number of Vehicles<span className="require-star">*</span></Form.Label>
                                    <Form.Control className="custom-input vehicles-number" type="text" placeholder="" />
                                  </Form.Group>
                                  <p className="form-sub-text">Set the accurate number of vehicles</p>
                                </Col>
                                <Col lg={12}>
                                  <Form.Group className="mb-3" controlId="">
                                    <Form.Label>Service Lever AGREEMENT (Single selection)<span className="require-star">*</span></Form.Label>
                                    <div className="services-agreement-box">
                                      <div className="services-agreement-box-left">
                                        <div className="services-image">
                                          <img src={serviceIcon} alt="" />
                                        </div>
                                        <div className="services-text">
                                          <h3>Selection 1</h3>
                                          <p>Use images to enhance your post flow</p>
                                        </div>
                                      </div>
                                      <div className="services-agreement-box-right">
                                        <Form.Check
                                          name="group1"
                                          type="radio"
                                          id="service"
                                        />
                                      </div>
                                    </div>
                                    <div className="services-agreement-box">
                                      <div className="services-agreement-box-left">
                                        <div className="services-image">
                                          <img src={serviceIcon} alt="" />
                                        </div>
                                        <div className="services-text">
                                          <h3>Selection 1</h3>
                                          <p>Use images to enhance your post flow</p>
                                        </div>
                                      </div>
                                      <div className="services-agreement-box-right">
                                        <Form.Check
                                          name="group1"
                                          type="radio"
                                          id="service"
                                        />
                                      </div>
                                    </div>
                                  </Form.Group>
                                </Col>
                                <Col lg={12}>
                                  <Form.Group className="mb-3" controlId="">
                                    <Form.Label>Select Services (multiple selection)<span className="require-star">*</span></Form.Label>
                                    <div className="services-agreement-box">
                                      <div className="services-agreement-box-left">
                                        <div className="services-image">
                                          <img src={serviceIcon} alt="" />
                                        </div>
                                        <div className="services-text">
                                          <h3>Trial</h3>
                                          <p>Use images to enhance your post flow</p>
                                        </div>
                                      </div>
                                      <div className="services-agreement-box-right">
                                        <Form.Check
                                          name="group1"
                                          type="radio"
                                          id="service"
                                        />
                                      </div>
                                    </div>
                                    <div className="services-agreement-box">
                                      <div className="services-agreement-box-left">
                                        <div className="services-image">
                                          <img src={serviceIcon} alt="" />
                                        </div>
                                        <div className="services-text">
                                          <h3>Basic</h3>
                                          <p>Use images to your post time</p>
                                        </div>
                                      </div>
                                      <div className="services-agreement-box-right">
                                        <Form.Check
                                          name="group1"
                                          type="radio"
                                          id="service"
                                        />
                                      </div>
                                    </div>
                                    <div className="services-agreement-box">
                                      <div className="services-agreement-box-left">
                                        <div className="services-image">
                                          <img src={serviceIcon} alt="" />
                                        </div>
                                        <div className="services-text">
                                          <h3>Premium</h3>
                                          <p>Use images to enhance time travel rivers</p>
                                        </div>
                                      </div>
                                      <div className="services-agreement-box-right">
                                        <Form.Check
                                          name="group1"
                                          type="radio"
                                          id="service"
                                        />
                                      </div>
                                    </div>
                                  </Form.Group>
                                </Col>
                                <Col lg={12}>
                                  <div className="tab-bottom-btn">

                                    <Button className="btn-null btn" variant="">
                                      Cancel
                                    </Button>
                                    <Button className="btn-fill btn" variant="">
                                      Continue {">"}
                                    </Button>
                                  </div>
                                </Col>
                              </Row>
                            </Form>
                          </Col>
                        </Row>
                      </div>
                    </Tab>
                    <Tab eventKey="mapAddress" title="Contract Members">
                      <div className="contract-members-tab">
                        <Row className="justify-content-center mt-3">
                          <Col lg={8}>
                            <div className="account-info">
                              <h3>Invite Contract Members</h3>
                              <p>If you need more info, please check out <a href="#">Help Page</a> </p>
                            </div>
                          </Col>
                          <Col lg={8}>
                            <Form>
                              <Row>
                                <Col lg={12}>
                                  <Form.Label column sm="4">
                                    Contact Member E mail
                                  </Form.Label>
                                </Col>
                              </Row>
                              <Row>

                                <Col lg={5}>
                                  <Form.Group
                                    className=" align-items-center"
                                    controlId="">

                                    <Form.Control
                                      type="email"
                                      placeholder="email" />
                                    {/* <span className="error-msg">
                                    This field is require
                                  </span> */}
                                  </Form.Group>
                                </Col>

                                <Col lg={5}>
                                  <Form.Select className="members-role-select" aria-label="Default select example">
                                    <option>Select Role</option>
                                    <option value="1">One</option>
                                    <option value="2">Two</option>
                                    <option value="3">Three</option>
                                  </Form.Select>
                                </Col>
                                <Col lg={2}>
                                  <div className="invite-btn">
                                    <Button className="btn" variant="">Invite</Button>
                                  </div>
                                </Col>
                                <Col lg={12}>
                                  <Form.Text className="text-muted my-2 d-block">
                                    <Nav.Link>+invite another member</Nav.Link>
                                  </Form.Text>
                                </Col>
                              </Row>
                              <Row>
                                <Col lg={12}>
                                  <div className="tab-bottom-btn">

                                    <Button className="btn-null btn" variant="">
                                      Cancel
                                    </Button>
                                    <Button className="btn-fill btn" variant="">
                                      Continue {">"}
                                    </Button>
                                  </div>
                                </Col>
                              </Row>
                            </Form>
                          </Col>
                        </Row>
                      </div>
                    </Tab>
                    <Tab
                      eventKey="placesManagement"
                      title="General Settings">
                      <div className="general-settings-tab">
                        <Row className="justify-content-center mt-3">
                          <Col lg={8}>
                            <div className="account-info">
                              <h3>General Settings</h3>
                              <p>If you need more info, please check out <a href="#">Help Page</a> </p>
                            </div>
                          </Col>
                          <Col lg={6}>
                            <Form>
                              <Form.Group as={Row} className="mb-3" controlId="formHorizontalEmail">
                                <Form.Label column sm={4}>
                                  Country <span className="require-star">*</span>
                                </Form.Label>
                                <Col sm={8}>
                                  <Form.Select aria-label="Default select example">
                                    <option>Open this select menu</option>
                                    <option value="1">One</option>
                                    <option value="2">Two</option>
                                    <option value="3">Three</option>
                                  </Form.Select>
                                </Col>
                              </Form.Group>

                              <Form.Group as={Row} className="mb-3" controlId="formHorizontalPassword">
                                <Form.Label column sm={4}>
                                  Timezone <span className="require-star">*</span>
                                </Form.Label>
                                <Col sm={8}>
                                  <Form.Select aria-label="Default select example">
                                    <option>(GMT+2:00) Athens</option>
                                    <option value="1">One</option>
                                    <option value="2">Two</option>
                                    <option value="3">Three</option>
                                  </Form.Select>
                                </Col>
                              </Form.Group>
                              <Form.Group as={Row} className="mb-3" controlId="formHorizontalPassword">
                                <Form.Label column sm={4}>
                                  Hour Format <span className="require-star">*</span>
                                </Form.Label>
                                <Col sm={8}>
                                  <Form.Select aria-label="Default select example">
                                    <option>24- hour clock</option>
                                    <option value="1">One</option>
                                    <option value="2">Two</option>
                                    <option value="3">Three</option>
                                  </Form.Select>
                                </Col>
                              </Form.Group>
                              <Form.Group as={Row} className="mb-3" controlId="formHorizontalPassword">
                                <Form.Label column sm={4}>
                                  Distance <span className="require-star">*</span>
                                </Form.Label>
                                <Col sm={8}>
                                  <Form.Select aria-label="Default select example">
                                    <option>Meters (m)</option>
                                    <option value="1">One</option>
                                    <option value="2">Two</option>
                                    <option value="3">Three</option>
                                  </Form.Select>
                                </Col>
                              </Form.Group>
                              <Form.Group as={Row} className="mb-3" controlId="formHorizontalPassword">
                                <Form.Label column sm={4}>
                                  Volume <span className="require-star">*</span>
                                </Form.Label>
                                <Col sm={8}>
                                  <Form.Select aria-label="Default select example">
                                    <option>Liter (L)</option>
                                    <option value="1">One</option>
                                    <option value="2">Two</option>
                                    <option value="3">Three</option>
                                  </Form.Select>
                                </Col>
                              </Form.Group>
                              <Form.Group as={Row} className="mb-3" controlId="formHorizontalPassword">
                                <Form.Label column sm={4}>
                                  Currency<span className="require-star">*</span>
                                </Form.Label>
                                <Col sm={8}>
                                  <Form.Select aria-label="Default select example">
                                    <option>Dollars ($)</option>
                                    <option value="1">One</option>
                                  </Form.Select>
                                </Col>
                              </Form.Group>
                              <Row>
                                <Col lg={12}>
                                  <div className="tab-bottom-btn">

                                    <Button className="btn-null btn" variant="">
                                      Cancel
                                    </Button>
                                    <Button className="btn-fill btn" variant="">
                                      Continue {">"}
                                    </Button>
                                  </div>
                                </Col>
                              </Row>
                            </Form>
                          </Col>
                        </Row>
                      </div>
                    </Tab>
                    <Tab
                      eventKey="usersManagement"
                      title="Contract Map Coverage"
                    >
                      <div className="contract-map-coverage tab-view">
                        <Row className="justify-content-center mt-3">
                          <Col lg={9}>
                            <Form>
                              <Col lg={12}>
                                <Form.Group
                                  className="mb-4 align-items-center"
                                  controlId="">
                                  <Form.Label column sm="4">
                                    Enter Adress
                                    <span className="require-star">*</span>
                                  </Form.Label>
                                  <Form.Control
                                    type="name"
                                    placeholder="Address 01, Area, City" />
                                  {/* <span className="error-msg">
                                    This field is require
                                  </span> */}
                                </Form.Group>
                              </Col>
                              <Col lg={12}>
                                <Form.Group
                                  className="align-items-center"
                                  controlId="">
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
                                    <img
                                      className="img-fluid"
                                      src={mapImage}
                                      alt=""
                                    />
                                  </div>
                                </Col>
                              </Form.Group>
                              <Row>
                                <Col lg={4}>
                                  <Form.Group
                                    className="mb-4 align-items-center"
                                    controlId="">
                                    <Form.Label column sm="4" className="w-100">
                                      Geofence Radius
                                      <span className="require-star">*</span>
                                    </Form.Label>
                                    <Form.Select aria-label="Default select example">
                                      <option>500 meters</option>
                                      <option value="1">One</option>
                                    </Form.Select>
                                  </Form.Group>
                                </Col>
                                <Col lg={5}>
                                  <p className="form-sub-text">The geofence radius is used to determine the location entries that are associated to this place.</p>
                                </Col>
                              </Row>
                              <Col lg={12}>
                              <div className="tab-bottom-btn">

                                <Button className="btn-null btn" variant="">
                                  Cancel
                                </Button>
                                <Button className="btn-fill btn" variant="">
                                  Continue {">"}
                                </Button>
                              </div>
                            </Col>
                            </Form>
                          </Col>
                           
                        </Row>
                      </div>
                    </Tab>
                    <Tab
                      eventKey="fleetManagement"
                      title="Review"
                    >
                      <div className="tab-view">

                        <div className="top-bar">
                          <ul>
                            <li className="active">
                              <Nav.Link>Location</Nav.Link>
                            </li>
                            <li>
                              <Nav.Link>Zones</Nav.Link>
                            </li>
                            <li>
                              <Nav.Link>Cites</Nav.Link>
                            </li>
                          </ul>
                        </div>
                        <div className="tab-table">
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
                                    placeholder="Search"
                                  />
                                </Form.Group>
                              </div>
                              <div className="table-top-right">
                                <Button
                                  variant=""
                                  className="btn btn-opacity"
                                >
                                  <HiFilter /> Filter
                                </Button>
                                <Button variant="" className="btn btn-opacity">
                                  <MdOutlineAdd /> Add Group Type
                                </Button>
                                <Button variant="" className="btn btn-opacity">
                                  <MdOutlineAdd /> Add Type
                                </Button>
                                <Button variant="" className="btn btn-fill">
                                  <MdOutlineAdd /> Add Location 
                                </Button>
                              </div>
                            </div>
                            <div className="dashboard-table location-table">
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
                                    <th>Address</th>
                                    <th>Type</th>
                                    <th>Description(optional)</th>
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
                                    <td>Area A</td>
                                    <td>
                                      Address name 45 Israel, Tel Aviv
                                    </td>
                                    <td>Depot</td>
                                    <td>
                                      A description of the area can go here
                                      and of the trucks that work there.
                                    </td>
                                    <td>
                                      <Form.Select aria-label="Default select example">
                                        <option value="1">Action</option>
                                      </Form.Select>
                                    </td>
                                  </tr>
                                  <tr>
                                    <td>
                                      <Form.Check
                                        className="table-check-box"
                                        aria-label="option 1"
                                      />
                                    </td>
                                    <td>Area A</td>
                                    <td>
                                      Address name 45 Israel, Tel Aviv
                                    </td>
                                    <td>Depot</td>
                                    <td>
                                      A description of the area can go here
                                      and of the trucks that work there.
                                    </td>
                                    <td>
                                      <Form.Select aria-label="Default select example">
                                        <option value="1">Action</option>
                                      </Form.Select>
                                    </td>
                                  </tr>
                                </tbody>
                              </Table>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Tab>

                  </Tabs>
                </div>
              </Col>
            </Row>
          </Container>
        </div>

      </div>
    </>
  );
}

export default Contracts;
