import React, { useEffect, useState } from "react";

import "../../App.css";

import "bootstrap/dist/css/bootstrap.min.css";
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
} from "react-bootstrap";

// sidebarimport { useNavigate} from 'react-router-dom'
import logoImage from "../../../src/assets/images/logo.png";
import listicon1 from "../../../src/assets/images/fin006.svg";
import listicon2 from "../../../src/assets/images/gen025.svg";
import listicon3 from "../../../src/assets/images/gen032.svg";
import listicon4 from "../../../src/assets/images/user-shield.svg";
import listicon5 from "../../../src/assets/images/location.svg";
import listicon6 from "../../../src/assets/images/groups.svg";
import listicon7 from "../../../src/assets/images/car.svg";
import listicon8 from "../../../src/assets/images/objects.svg";
import listicon9 from "../../../src/assets/images/cities.svg";
import userImage from "../../../src/assets/images/user.png";
import userIcon from "../../../src/assets/images/userIcon.svg";
import chevronRight from "../../../src/assets/images/chevron_right.svg";
import backArrow from "../../../src/assets/images/back-arrow.svg";

import { MdOutlineWork, MdDashboard } from "react-icons/md";
import { RiBarChartLine } from "react-icons/ri";
import { useHistory, useLocation, useNavigate } from "react-router-dom";

// sidebar-view
import Accordion from "react-bootstrap/Accordion";
import { MdLocationOn } from "react-icons/md";
import { TiGroup } from "react-icons/ti";
import { AiFillCar } from "react-icons/ai";
import { FaTruckMoving, FaCity } from "react-icons/fa";
import { RiDeleteBin7Fill } from "react-icons/ri";
import { IoNotificationsSharp } from "react-icons/io5";
import { MdOutlineAdd } from "react-icons/md";
import Homescreen from "../HomeScreen";
// import Table from "./Components/Table";

// model
import FloatingLabel from "react-bootstrap/FloatingLabel";
import Routes from "../../Routes";
import Location from "../../Pages/Location";
import Zones from "../../Pages/Zones";
import AddZone from "../../Pages/Zones/create";
import Customers from "../../Pages/Customers";
import Vehicles from "../../Pages/Vehicles";
import Drivers from "../../Pages/Drivers";
import Places from "../../Pages/Places";
import Contracts from "../../Pages/Contracts";
import Bins from "../../Pages/Bins";
import Cities from "../../Pages/Cities";
import Login from "../../Pages/Login";
import LocationTypes from "../../Pages/LocationTypes";
import LocationTypeGroup from "../../Pages/LocationTypeGroup";
import ZoneTypes from "../../Pages/ZoneTypes";

const SideBar = () => {
  const history = useHistory();
  const location = useLocation();
  const [show, setShow] = useState(false);
  const [path, setPath] = useState("");
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  useEffect(() => {
    setPath(location?.pathname);
  });
  return (
    <>
      <Container fluid>
        <div className="dashboard">
          <Row>
            <Col md={1} className="p-0">
              <div className="sidebar">
                <Navbar bg="" variant=" " className="sidebar-nav">
                  <Navbar.Brand href="/" className="logoImage">
                    <img src={logoImage} alt="" />
                  </Navbar.Brand>
                  <Nav className="">
                    <Nav.Link href="/contracts">
                      <img src={listicon2} alt="" />
                      {/* <MdOutlineWork /> */}
                    </Nav.Link>
                    <Nav.Link href="#features">
                      <img src={listicon1} alt="" />
                      {/* <MdDashboard />{" "} */}
                    </Nav.Link>
                    <Nav.Link href="#userRole">
                      <img src={listicon3} alt="" />
                      {/* <RiBarChartLine />{" "} */}
                    </Nav.Link>
                    <Nav.Link href="#services">
                      <img src={listicon4} alt="" />
                      {/* <RiBarChartLine />{" "} */}
                    </Nav.Link>
                  </Nav>
                </Navbar>
              </div>
            </Col>
            {path !== "/contracts" && (
              <Col md={3} className="p-0">
                <div className="sidebar-view">
                  <div className="sidebar-view-page-title">
                    <h6>Configuration</h6>
                  </div>

                  <div className="sidebar-view-sub-menu">
                    <p>Fleet & Customers Management </p>
                    <div className="subMenu-List">
                      <Accordion defaultActiveKey="0">
                        <Accordion.Item eventKey="0">
                          <Accordion.Header>
                            {/* <MdLocationOn /> */}
                            <img src={listicon5} alt="" />
                            <Nav.Link
                              className={
                                path === "/location" ||
                                path === "/zones" ||
                                path === "/zones/add"
                                  ? "active"
                                  : ""
                              }
                            >
                              Places
                            </Nav.Link>
                          </Accordion.Header>
                          <Accordion.Body>
                            <Nav className="">
                              <Nav.Link
                                onClick={() => history.push("/location")}
                                className={path === "/location" ? "active" : ""}
                              >
                                Location
                              </Nav.Link>

                              <Nav.Link
                                onClick={() => history.push("/locationtypes")}
                                className={
                                  path === "/locationtypes" ? "active" : ""
                                }
                              >
                                Location Types
                              </Nav.Link>

                              <Nav.Link
                                onClick={() =>
                                  history.push("/locationtypegroup")
                                }
                                className={
                                  path === "/locationtypegroup" ? "active" : ""
                                }
                              >
                                Location Type Groups
                              </Nav.Link>

                              <Nav.Link
                                onClick={() => history.push("/zones/add")}
                                className={
                                  path === "/zones/add" || path === "/zones/add"
                                    ? "active"
                                    : ""
                                }
                              >
                                Zones{" "}
                              </Nav.Link>

                              <Nav.Link
                                onClick={() => history.push("/zonetypes")}
                                className={
                                  path === "/zonetypes" ? "active" : ""
                                }
                              >
                                Zone Types
                              </Nav.Link>
                            </Nav>
                          </Accordion.Body>
                        </Accordion.Item>
                        <Accordion.Item eventKey="1">
                          <Accordion.Header>
                            {/* <TiGroup /> */}
                            <img src={listicon6} alt="" />
                            <Nav.Link
                              onClick={() => history.push("/customers")}
                            >
                              Customers
                            </Nav.Link>
                          </Accordion.Header>
                          <Accordion.Body>
                            <Nav className="">
                              <Nav.Link>Customers Type</Nav.Link>
                            </Nav>
                          </Accordion.Body>
                        </Accordion.Item>
                        <Accordion.Item eventKey="2">
                          <Accordion.Header>
                            <img src={listicon7} alt="" />
                            Fleet
                          </Accordion.Header>
                          <Accordion.Body>
                            <Nav className="">
                              <Nav.Link
                                onClick={() => history.push("/vehicles")}
                              >
                                Vehicles
                              </Nav.Link>
                              <Nav.Link
                                onClick={() => history.push("/drivers")}
                              >
                                Drivers
                              </Nav.Link>
                            </Nav>
                          </Accordion.Body>
                        </Accordion.Item>
                      </Accordion>
                    </div>

                    <p>Objects & Fields Properties</p>
                    <div className="subMenu-List">
                      <Accordion>
                        <Accordion.Item eventKey="3">
                          <Accordion.Header>
                            <img src={listicon8} alt="" /> Objects
                          </Accordion.Header>
                        </Accordion.Item>
                        <Accordion.Item eventKey="4">
                          <Accordion.Header>
                            <RiDeleteBin7Fill />
                            <Nav.Link onClick={() => history.push("/bins")}>
                              Bins
                            </Nav.Link>
                          </Accordion.Header>
                        </Accordion.Item>
                        <Accordion.Item eventKey="5">
                          <Accordion.Header>
                            <img src={listicon9} alt="" />
                            <Nav.Link onClick={() => history.push("/cities")}>
                              Cities
                            </Nav.Link>
                          </Accordion.Header>
                        </Accordion.Item>
                      </Accordion>
                    </div>
                  </div>

                  <div className="account-box">
                    <div className="user-image">
                      <img src={userImage} alt="" />
                    </div>
                    <div className="user-account">
                      <img src={userIcon} alt="" />
                      <h6>Supervisor Account</h6>
                      <img src={chevronRight} alt="" />
                    </div>
                    <div className="back-arrow">
                      <img src={backArrow} alt="" />
                    </div>
                  </div>
                </div>
              </Col>
            )}
            {path === "/location" && (
              <Col lg={8} className="p-0">
                <Location
                  show={show}
                  handleClose={handleClose}
                  handleShow={handleShow}
                />
              </Col>
            )}
            {path === "/locationtypes" && (
              <Col lg={8} className="p-0">
                <LocationTypes
                  show={show}
                  handleClose={handleClose}
                  handleShow={handleShow}
                />
              </Col>
            )}
            {path === "/locationtypegroup" && (
              <Col lg={8} className="p-0">
                <LocationTypeGroup
                  show={show}
                  handleClose={handleClose}
                  handleShow={handleShow}
                />
              </Col>
            )}
            {path === "/zonetypes" && (
              <Col lg={8} className="p-0">
                <ZoneTypes
                  show={show}
                  handleClose={handleClose}
                  handleShow={handleShow}
                />
              </Col>
            )}
            {path === "/zones" && (
              <Col lg={8} className="p-0">
                <Zones
                  show={show}
                  handleClose={handleClose}
                  handleShow={handleShow}
                />
              </Col>
            )}
            {path === "/zones/add" && (
              <Col lg={8} className="p-0">
                <AddZone
                  show={show}
                  handleClose={handleClose}
                  handleShow={handleShow}
                />
              </Col>
            )}
            {path === "/contracts" && (
              <Col lg={11} className="p-0">
                <Contracts
                  show={show}
                  handleClose={handleClose}
                  handleShow={handleShow}
                />
              </Col>
            )}

            {path === "/bins" && (
              <Col lg={8} className="p-0">
                <Bins
                  show={show}
                  handleClose={handleClose}
                  handleShow={handleShow}
                />
              </Col>
            )}

            {path === "/cities" && (
              <Col lg={8} className="p-0">
                <Cities
                  show={show}
                  handleClose={handleClose}
                  handleShow={handleShow}
                />
              </Col>
            )}

            {path === "/customers" && (
              <Col lg={8} className="p-0">
                <Customers
                  show={show}
                  handleClose={handleClose}
                  handleShow={handleShow}
                />
              </Col>
            )}
            {path === "/vehicles" && (
              <Col lg={8} className="p-0">
                <Vehicles
                  show={show}
                  handleClose={handleClose}
                  handleShow={handleShow}
                />
              </Col>
            )}
            {path === "/places" && (
              <Col lg={8} className="p-0">
                <Places
                  show={show}
                  handleClose={handleClose}
                  handleShow={handleShow}
                />
              </Col>
            )}
            {path === "/drivers" && (
              <Col lg={8} className="p-0">
                <Drivers
                  show={show}
                  handleClose={handleClose}
                  handleShow={handleShow}
                />
              </Col>
            )}
            {path === "/login" && (
              <Login
                show={show}
                handleClose={handleClose}
                handleShow={handleShow}
              />
            )}
            {path === "/" && (
              <Homescreen
                show={show}
                handleClose={handleClose}
                handleShow={handleShow}
              />
            )}

            {/* <Routes/> */}
          </Row>
        </div>
      </Container>
    </>
  );
};

export default SideBar;
