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
      <Container fluid>
        <Row>
          <Col md={3} className="p-0">
            <div className="sidebar-view myContracts">
              <div className="sidebar-view-page-title">
                <h6>My Contracts</h6>
              </div>
              <div className="sidebar-view-sub-menu">
                <p>
                  There are no contracts added yet. Kick start your business by
                  adding your first contract.
                </p>

                <Button className="btn btn-fill btn" variant="">
                  <span>+</span> <span>Add New Contract</span>
                </Button>
              </div>
              {/* <br />
              <br />
              <br />
              <div>Contract City 1</div>
              <br />
              <br />
              <div>Contract City 2</div> */}
            </div>
          </Col>
          <Col md={9} className="p-0">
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
                          <Button className="add-btn">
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
                          title="General Settings"
                        >
                          <div className="tab-view">
                            <Row className="justify-content-center mt-3">
                              <Col lg={7}>
                                <Form>
                                  <Form.Group
                                    as={Row}
                                    className="mb-4 align-items-center"
                                    controlId=""
                                  >
                                    <Form.Label column sm="4">
                                      Contract Name
                                      <span className="require-star">
                                        *
                                      </span>{" "}
                                    </Form.Label>
                                    <Col sm="8">
                                      <Form.Control
                                        type="name"
                                        placeholder="Enter Name"
                                      />
                                      <span className="error-msg">
                                        This field is require
                                      </span>
                                    </Col>
                                  </Form.Group>
                                  <Form.Group
                                    as={Row}
                                    className="mb-4 align-items-center"
                                    controlId=""
                                  >
                                    <Form.Label column sm="4">
                                      Country
                                      <span className="require-star">
                                        *
                                      </span>{" "}
                                    </Form.Label>
                                    <Col sm="8">
                                      <Form.Select aria-label="Default select example">
                                        <option>UK</option>
                                        <option value="us">US</option>
                                      </Form.Select>
                                    </Col>
                                  </Form.Group>
                                  <Form.Group
                                    as={Row}
                                    className="mb-4 align-items-center"
                                    controlId=""
                                  >
                                    <Form.Label column sm="4">
                                      Time Zone
                                      <span className="require-star">
                                        *
                                      </span>{" "}
                                    </Form.Label>
                                    <Col sm="8">
                                      <Form.Select aria-label="">
                                        <option>(GMT + 2:00) Athens</option>
                                        <option>(GMT + 2:00) Athens</option>
                                      </Form.Select>
                                    </Col>
                                  </Form.Group>
                                  <Form.Group
                                    as={Row}
                                    className="mb-4 align-items-center"
                                    controlId=""
                                  >
                                    <Form.Label column sm="4">
                                      Hour Formate
                                      <span className="require-star">
                                        *
                                      </span>{" "}
                                    </Form.Label>
                                    <Col sm="8">
                                      <Form.Select aria-label="">
                                        <option value="">24-hour clock</option>
                                      </Form.Select>
                                    </Col>
                                  </Form.Group>
                                  <Form.Group
                                    as={Row}
                                    className="mb-4 align-items-center"
                                    controlId=""
                                  >
                                    <Form.Label column sm="4">
                                      Distance
                                      <span className="require-star">
                                        *
                                      </span>{" "}
                                    </Form.Label>
                                    <Col sm="8">
                                      <Form.Select aria-label="">
                                        <option value="">kilometer (KM)</option>
                                      </Form.Select>
                                    </Col>
                                  </Form.Group>
                                  <Form.Group
                                    as={Row}
                                    className="mb-4 align-items-center"
                                    controlId=""
                                  >
                                    <Form.Label column sm="4">
                                      Weight
                                      <span className="require-star">
                                        *
                                      </span>{" "}
                                    </Form.Label>
                                    <Col sm="8">
                                      <Form.Select aria-label="">
                                        <option value="">Kilogram (KG)</option>
                                      </Form.Select>
                                    </Col>
                                  </Form.Group>
                                  <Form.Group
                                    as={Row}
                                    className="mb-4 align-items-center"
                                    controlId=""
                                  >
                                    <Form.Label column sm="4">
                                      Volume
                                      <span className="require-star">
                                        *
                                      </span>{" "}
                                    </Form.Label>
                                    <Col sm="8">
                                      <Form.Select aria-label="">
                                        <option value="">Liter (L)</option>
                                      </Form.Select>
                                    </Col>
                                  </Form.Group>
                                </Form>
                              </Col>
                              <Col lg={12}>
                                <div className="tab-bottom-btn">
                                  <Button className="btn-fill btn" variant="">
                                    Save New Contract
                                  </Button>
                                  <Button className="btn-null btn" variant="">
                                    Cancel
                                  </Button>
                                </div>
                              </Col>
                            </Row>
                          </div>
                        </Tab>
                        <Tab eventKey="mapAddress" title="Map Address">
                          <div className="tab-view">
                            <Row className="justify-content-center mt-3">
                              <Col lg={9}>
                                <Form>
                                  <Form.Group
                                    as={Row}
                                    className="mb-4 align-items-center"
                                    controlId=""
                                  >
                                    <Form.Label column sm="3">
                                      Address
                                      <span className="require-star">
                                        *
                                      </span>{" "}
                                    </Form.Label>
                                    <Col sm="9">
                                      <Form.Control
                                        type="name"
                                        placeholder="Enter Address"
                                      />
                                      {/* <span className="error-msg">
                                        This field is require
                                      </span> */}
                                    </Col>
                                  </Form.Group>
                                  <Form.Group
                                    as={Row}
                                    className="mb-4"
                                    controlId=""
                                  >
                                    <Form.Label column sm="3">
                                      Location on Map
                                      <span className="require-star">
                                        *
                                      </span>{" "}
                                    </Form.Label>
                                    <Col sm="9">
                                      <img
                                        className="img-fluid"
                                        src={mapImage}
                                        alt=""
                                      />
                                      <p className="map-sub-text">
                                        Drag the map maker to point location.{" "}
                                        Address field give above can be user to
                                        search location.
                                      </p>
                                    </Col>
                                  </Form.Group>
                                </Form>
                              </Col>
                              <Col lg={12}>
                                <div className="tab-bottom-btn">
                                  <Button className="btn-fill btn" variant="">
                                    Save New Contract
                                  </Button>
                                  <Button className="btn-null btn" variant="">
                                    Cancel
                                  </Button>
                                </div>
                              </Col>
                            </Row>
                          </div>
                        </Tab>
                        <Tab
                          eventKey="placesManagement"
                          title="Places Management"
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
                        <Tab
                          eventKey="usersManagement"
                          title="Users Management"
                        ></Tab>
                        <Tab
                          eventKey="fleetManagement"
                          title="Fleet Management"
                        ></Tab>
                        <Tab
                          eventKey="assetsManagement"
                          title="Assets Management"
                        ></Tab>
                      </Tabs>
                    </div>
                  </Col>
                </Row>
              </Container>
            </div>
          </Col>
        </Row>
      </Container>
    </>
  );
}

export default Contracts;
