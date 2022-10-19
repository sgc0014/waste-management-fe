import React, { useEffect, useState } from "react";

import "../../App.css";

import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Button, Nav, Navbar, Offcanvas } from "react-bootstrap";

// sidebarimport { useNavigate} from 'react-router-dom'
import SidebarlogoImage from "../../../src/assets/images/Sidebarlogo.png";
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
import { useLocation, useNavigate } from "react-router-dom";

// sidebar-view
import Accordion from "react-bootstrap/Accordion";


const SideBar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [show, setShow] = useState(false);
  const [path, setPath] = useState("");
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  useEffect(() => {
    setPath(location?.pathname);
  });
  const [sidebarShow, setSidebarShow] = useState(false);

  const sidebarHandleClose = () => setSidebarShow(false);
  const sidebarHandleShow = () => setSidebarShow(true);
  return (
    <>
      <Container fluid className="p-0">
        <div className="dashboard">
          <div className="dashboard-data">
            <div>
              <Button
                variant="primary"
                id="sidebar-resp-btn"
                className="d-lg-none"
                onClick={sidebarHandleShow}
                style={{ display: "none" }}
              >
                Launch
              </Button>
            </div>
            <Offcanvas
              show={sidebarShow}
              onHide={sidebarHandleClose}
              responsive="lg"
              className="dashboard-sidebar-left"
            >
              <Offcanvas.Body className="">
                <div className="left-side-menu">
                  <div className="sidebar">
                    <Navbar bg="" variant=" " className="sidebar-nav">
                      <Navbar.Brand href="/dashboard" className="logoImage">
                        <img src={SidebarlogoImage} alt="" />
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
                        <Nav.Link href="/users">
                          <img src={listicon4} alt="" />
                          {/* <RiBarChartLine />{" "} */}
                        </Nav.Link>
                      </Nav>
                    </Navbar>
                  </div>

                  {path !== "/contracts" &&
                    path !== "/" &&
                    path !== "/register" &&
                    path !== "/users" &&
                    path !== "/roles" &&
                    path.indexOf("userdetail") === -1 ? (
                    <div>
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
                      <div className="sidebar-view">
                        <div className="sidebar-view-page-title">
                          <h6>Configuration</h6>
                        </div>

                        <div className="sidebar-view-sub-menu">
                          <p>Fleet & Customers Management</p>
                          <div className="subMenu-List">
                            <Accordion defaultActiveKey="0">
                              <Accordion.Item eventKey="0">
                                <Accordion.Header>
                                  <img src={listicon5} alt="" />
                                  <Nav.Link
                                    className={
                                      path === "/location" || path === "/zones"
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
                                      onClick={() => navigate("/location")}
                                      className={
                                        path === "/location" ? "active" : ""
                                      }
                                    >
                                      Location
                                    </Nav.Link>

                                    <Nav.Link
                                      onClick={() =>
                                        navigate("/locationtypes")
                                      }
                                      className={
                                        path === "/locationtypes"
                                          ? "active"
                                          : ""
                                      }
                                    >
                                      Location Types
                                    </Nav.Link>

                                    <Nav.Link
                                      onClick={() =>
                                        navigate("/locationtypegroup")
                                      }
                                      className={
                                        path === "/locationtypegroup"
                                          ? "active"
                                          : ""
                                      }
                                    >
                                      Location Groups
                                    </Nav.Link>

                                    <Nav.Link
                                      onClick={
                                        () => (window.location.href = "zones")
                                        // navigate("/zones")
                                      }
                                      className={
                                        path === "/zones" ? "active" : ""
                                      }
                                    >
                                      Zones{" "}
                                    </Nav.Link>

                                    <Nav.Link
                                      onClick={() => navigate("/zonetypes")}
                                      className={
                                        path === "/zonetypes" ? "active" : ""
                                      }
                                    >
                                      Zone Types
                                    </Nav.Link>
                                    <Nav.Link
                                      onClick={() =>
                                        navigate("/zonegroups")
                                      }
                                      className={
                                        path === "/zonegroups" ? "active" : ""
                                      }
                                    >
                                      Zones Groups
                                    </Nav.Link>
                                  </Nav>
                                </Accordion.Body>
                              </Accordion.Item>
                              <Accordion.Item eventKey="1">
                                <Accordion.Header>
                                  {/* <TiGroup /> */}
                                  <img src={listicon6} alt="" />
                                  <Nav.Link
                                    onClick={() => navigate("/customers")}
                                    className={
                                      path === "/customers" ? "active" : ""
                                    }
                                  >
                                    Customers
                                  </Nav.Link>
                                </Accordion.Header>
                                <Accordion.Body>
                                  <Nav className="">
                                    <Nav.Link
                                      onClick={() => navigate("/customers")}
                                      className={
                                        path === "/customers" ? "active" : ""
                                      }
                                    >
                                      Customers
                                    </Nav.Link>
                                  </Nav>
                                  <Nav className="">
                                    <Nav.Link
                                      onClick={() =>
                                        navigate("/customertypes")
                                      }
                                      className={
                                        path === "/customertypes"
                                          ? "active"
                                          : ""
                                      }
                                    >
                                      Customers Type
                                    </Nav.Link>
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
                                      onClick={() => navigate("/vehicles")}
                                    >
                                      Vehicles
                                    </Nav.Link>
                                    <Nav.Link
                                      onClick={() =>
                                        navigate("/vehicleGroups")
                                      }
                                    >
                                      Vehicle Groups
                                    </Nav.Link>
                                    <Nav.Link
                                      onClick={() => navigate("/drivers")}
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
                                <Accordion.Header
                                  onClick={() => navigate("/objects")}
                                >
                                  <img src={listicon8} alt="" /> Objects
                                </Accordion.Header>
                                <Accordion.Body>
                                  <Nav className="">
                                    <Nav.Link>Objects</Nav.Link>
                                    <Nav.Link>Objects Properties</Nav.Link>
                                    <Nav.Link>Objects Types</Nav.Link>
                                  </Nav>
                                </Accordion.Body>
                              </Accordion.Item>

                              <Accordion.Item eventKey="5">
                                <Accordion.Header
                                  onClick={() => navigate("/cities")}
                                >
                                  <img src={listicon9} alt="" />
                                  <Nav.Link>Cities</Nav.Link>
                                </Accordion.Header>
                              </Accordion.Item>
                            </Accordion>
                          </div>
                        </div>

                        {/* <div className="account-box">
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
                      </div> */}
                      </div>
                    </div>
                  ) : path === "/users" ||
                    path === "/roles" ||
                    path.indexOf("userdetail") != -1 ? (
                    <>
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
                      <div className="sidebar-view">
                        <div className="sidebar-view-page-title">
                          <h6>Users Management</h6>
                        </div>
                        <div className="sidebar-view-sub-menu">
                          <div className="subMenu-List">
                            <Accordion defaultActiveKey="0">
                              <Accordion.Item eventKey="1">
                                <Accordion.Header>
                                  {/* <TiGroup /> */}
                                  <img src={listicon6} alt="" />
                                  <Nav.Link>Users & Roles</Nav.Link>
                                </Accordion.Header>
                                <Accordion.Body>
                                  <Nav className="">
                                    <Nav.Link
                                      onClick={() => navigate("/users")}
                                      className={
                                        path === "/users" ? "active" : ""
                                      }
                                    >
                                      User List
                                    </Nav.Link>
                                  </Nav>
                                  <Nav className="">
                                    <Nav.Link
                                      onClick={() => navigate("/roles")}
                                      className={
                                        path === "/roles" ? "active" : ""
                                      }
                                    >
                                      Roles List
                                    </Nav.Link>
                                  </Nav>
                                </Accordion.Body>
                              </Accordion.Item>
                            </Accordion>
                          </div>

                          {/* <div className="account-box">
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
                          </div> */}
                        </div>
                      </div>
                    </>
                  ) : (
                    ""
                  )}
                </div>
              </Offcanvas.Body>
            </Offcanvas>
          </div>
        </div>
      </Container>
    </>
  );
};

export default SideBar;
