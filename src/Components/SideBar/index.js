import React, { useEffect, useRef, useState } from "react";

import "../../App.css";
import { CheckIsItAccessible } from "../../Helper.js";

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
  Offcanvas,
} from "react-bootstrap";

// sidebarimport { useNavigate} from 'react-router-dom'
import logoImage from "../../../src/assets/images/logo.png";
import SidebarlogoImage from "../../../src/assets/images/Sidebarlogo.png";
import listicon1 from "../../../src/assets/images/fin006.svg";
import listicon1_inactive from "../../../src/assets/images/listicon1_inactive.svg";
import listicon2 from "../../../src/assets/images/gen025.svg";
import listicon2_inactive from "../../../src/assets/images/listicon2_inactive.svg";
import listicon3 from "../../../src/assets/images/gen032.svg";
import listicon3_inactive from "../../../src/assets/images/listicon3_inactive.svg";
import listicon4 from "../../../src/assets/images/user-shield.svg";
import listicon4_inactive from "../../../src/assets/images/listicon4_inactive.svg";
import listicon5 from "../../../src/assets/images/location.svg";
import listicon6 from "../../../src/assets/images/groups.svg";
import listicon7 from "../../../src/assets/images/car.svg";
import listicon8 from "../../../src/assets/images/objects.svg";
import listicon9 from "../../../src/assets/images/cities.svg";
import account_circle from "../../assets/images/account_circle.svg";
import setting from "../../assets/images/settings.svg";
import accountcircle from "../../assets/images/account_circle.svg";
import basic_setup from "../../assets/images/basic_setup.png";
import contractsIcon from "../../assets/images/Contracts.svg";
import tune from "../../assets/images/tune.png";
import settings_sidebar from "../../assets/images/settings-sidebar.svg";
import delete_sidebar from "../../assets/images/delete-sidebar.svg";
import userImage from "../../../src/assets/images/user.png";
import userIcon from "../../../src/assets/images/userIcon.svg";
import chevronRight from "../../../src/assets/images/chevron_right.svg";
import backArrow from "../../../src/assets/images/back-arrow.svg";
import { Buffer } from 'buffer';
import { MdOutlineWork, MdDashboard } from "react-icons/md";
import { RiBarChartLine } from "react-icons/ri";
import { useNavigate, useLocation } from "react-router-dom";
import GeneralSettings from "../../Pages/Users/generalSettings";
import ObjectsProperties from "../../Pages/Objects/ObjectsProperties";
import ObjectsTypes from "../../Pages/Objects/ObjectsTypes";
import AdminContract from "../../Pages/AdminDashboard/contract";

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
import Customertypes from "../../Pages/Customertypes";
import Vehicles from "../../Pages/Vehicles";
import Drivers from "../../Pages/Drivers";
import Places from "../../Pages/Places";
import Contracts from "../../Pages/Contracts";
import Bins from "../../Pages/Bins";
import Cities from "../../Pages/Cities";
import Login from "../../Pages/Login";
import Register from "../../Pages/Register";
import LocationTypes from "../../Pages/LocationTypes";
import LocationTypeGroup from "../../Pages/LocationTypeGroup";
import ZoneTypes from "../../Pages/ZoneTypes";
import Objects from "../../Pages/Objects";
import Users from "../../Pages/Users";
import Roles from "../../Pages/Roles";
import ZoneGroups from "../../Pages/ZoneGroups";
import UserDetails from "../../Pages/Users/userdetails";
import Profile from "../../Pages/Users/profile";
import VehicleGroups from "../../Pages/VehicleGroups";
import Dashboard from "../../Pages/Dashboard";
import Setup from "../../Pages/AdminDashboard/setup";
import General from "../../Pages/AdminDashboard/general";
import CustomFields from "../../Pages/AdminDashboard/customfields";
import SLA from "../../Pages/AdminDashboard/sla";
import { BiSearch } from "react-icons/bi";
import { HiFilter } from "react-icons/hi";
import { useDispatch, useSelector } from "react-redux";
import { logout, getSingleUser } from "../../Redux/Action/userAction.js";
import {
  getAllContracts,
  AddNewContract,
  GetContract,
  setContractActionType,
  ShowCurrentContract,
  deleteSingleContract
} from "../../Redux/Action/contractAction.js";
import avatar from "../../assets/images/Frame.svg"
import ConfrimModal from "../ConfirmModal/ConfirmModal";
import { toast } from "react-toastify";
// import { truncateSync } from "fs";

function useOutsideAlerter(ref, setState) {
  React.useEffect(() => {
    function handleClickOutside(event) {
      if (ref.current && !ref.current.contains(event.target)) {
        setState(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref]);
}

const SideBar = (props) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();
  const myPorfileRef = useRef(null)
  const { userProfile } = useSelector((state) => state.userReducer);
  const { showAddNewContract, contractActionType, allContracts, deletedContractDetails, currentAction, currentlySelectedContract } = useSelector((state) => state.contractReducer);
  const [show, setShow] = useState(false);
  const [path, setPath] = useState("");
  const [showUserDetail, setshowUserDetail] = useState(false);
  const [showSidebar, setshowSidebar] = useState(false);
  const [selectedContractID, setSelectedContractID] = useState(null)
  // Confirm Modal States
  const [showConfirmModal, setShowConfirmModal] = useState(false)
  const [confrimModalTitle, setConfirmModalTitle] = useState("")
  const [confrimModalMsg, setConfirmModalMsg] = useState("")

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  var profile_image = userProfile?.profile_image ?
    'https://api.genio.co.il' + userProfile?.profile_image : localStorage.getItem('profileImage') ?
      'https://api.genio.co.il' + localStorage.getItem('profileImage') : avatar;

  useOutsideAlerter(myPorfileRef, setshowUserDetail)

  useEffect(() => {
    setPath(location?.pathname);
  });

  useEffect(() => {
    dispatch(getAllContracts());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  useEffect(() => {
    setshowUserDetail(false);
  }, [props]);

  useEffect(() => {
    let base64Url = localStorage.getItem("token")?.split('.')[1]; // token you get
    let base64 = base64Url?.replace('-', '+')?.replace('_', '/');
    if (base64) {
      let decodedData = JSON.parse(Buffer.from(base64, 'base64')?.toString('binary'));
      const User_Id = decodedData?.user_id;
      dispatch(getSingleUser(User_Id));
    }  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [sidebarShow, setSidebarShow] = useState(false);

  const sidebarHandleClose = () => setSidebarShow(false);
  const sidebarHandleShow = () => setSidebarShow(true);

  const handleShowPopup = () => {
    setshowUserDetail(!showUserDetail);
  }

  const handleDeleteContract = (id) => {
    setConfirmModalTitle("Delete Contract")
    setConfirmModalMsg("Are you sure you want to delete this Contract?")
    setShowConfirmModal(true)
    setSelectedContractID(id)
  }

  const onConfrimModalCancel = () => { setShowConfirmModal(false) }
  const onConfrimModalOkay = () => {
    if (confrimModalTitle === "Delete Contract") {
      dispatch(deleteSingleContract(selectedContractID))
    }
  }

  useEffect(() => {
    if (currentAction === "DELETE_SINGLE_CONTRACT") {
      console.log("deletedContractDetails", deletedContractDetails)
      if (deletedContractDetails.status === 204) {
        setShowConfirmModal(false)
        toast.success("Contract deleted successfully")
        let currentContracts = [...allContracts?.results] || []
        let deletedIndex = currentContracts.findIndex((x) => x.id === selectedContractID)
        if (deletedIndex > -1) {
          currentContracts.splice(deletedIndex, 1)
          allContracts['results'] = currentContracts
          setSelectedContractID(null)
        }
      }
    }
  }, [currentAction])

  return (
    <>
      <ConfrimModal
        show={showConfirmModal}
        onCancel={onConfrimModalCancel}
        onOkay={onConfrimModalOkay}
        title={confrimModalTitle}
        message={confrimModalMsg}
        okButtonTitle="Delete"
      />
      <Container fluid className="p-0">
        <div className="dashboard">
          <div className={showSidebar ? "dashboard-data" : "dashboard-data dashboard-data-close"}>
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
            {localStorage.getItem("token") != null ? (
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
                          <Nav.Link onClick={() => navigate("/location")} className={location.pathname.includes("location") ? "active" : ""}>
                            <img src={location.pathname.includes("location") ? listicon2 : listicon2_inactive} alt="" />
                            {/* <MdOutlineWork /> */}
                          </Nav.Link>
                          {(localStorage.getItem("role") === 'serviceProvider' || localStorage.getItem("role") === 'admin') && (
                            // {CheckIsItAccessible("menu", "contract") ? (
                            <Nav.Link onClick={() => navigate("/contracts")} className={location.pathname.includes("contracts") ? "active" : ""}>
                              <img src={location.pathname.includes("contracts") ? listicon1 : listicon1_inactive} alt="" />
                              {/* <MdDashboard />{" "} */}
                            </Nav.Link>)}

                          <Nav.Link
                          // onClick={() => navigate("/roles")} 
                          // className={location.pathname.includes("roles") ? "active" : ""}
                          >
                            <img src={location.pathname.includes("roles") ? listicon3 : listicon3_inactive} alt="" />
                            {/* <RiBarChartLine />{" "} */}
                          </Nav.Link>

                          {CheckIsItAccessible("menu", "user") ? (
                            <Nav.Link onClick={() => navigate("/users")} className={location.pathname.includes("users") ? "active" : ""}>
                              <img src={location.pathname.includes("users") ? listicon4 : listicon4_inactive} alt="" />
                              {/* <RiBarChartLine />{" "} */}
                            </Nav.Link>
                          ) : (
                            ""
                          )}
                        </Nav>
                      </Navbar>
                    </div>

                    {path === "/contracts" && showSidebar ?
                      <div className="sidebar-view myContracts">
                        {allContracts?.results?.length === 0 && (
                          <div className="sidebar-view-page-title">
                            <h6>My <br /> Contracts</h6>
                          </div>)}
                        <div className="sidebar-view-sub-menu">
                          {allContracts?.results?.length === 0 && (<>
                            <p>There are no contracts added yet.</p>
                            <p>Kickstart your CRM by adding a your first customer</p>
                          </>)}
                          <Button className="btn btn-fill btn btn-left" variant="" onClick={() => { dispatch(setContractActionType('add')); dispatch(AddNewContract(true)); }}>
                            <span>+</span> <span>Add New Contract</span>
                          </Button>
                          {allContracts?.results?.length > 0 &&
                            <>
                              <div class="sidebar-view-page-title mt-4 txt-left">
                                <h6>My Contracts</h6>
                              </div>
                              <div className="table-top-left mt-4 justify-content-start">
                                <Form.Group className="search-box" controlId="formBasicEmail">
                                  <BiSearch /><Form.Control type="search" placeholder="Search" onKeyUp={(e) => (e.target.value)} />
                                </Form.Group>
                                <Button variant="" className="btn btn-filter" onClick={() => (true)}>
                                  <HiFilter />
                                </Button>
                              </div>
                              {allContracts?.results?.map((data) => {
                                return (<div className={`${showAddNewContract && currentlySelectedContract?.id === data?.id ? "active" : ""} contract-main d-flex align-items-center mt-4`}>
                                  <div className="d-flex" role="button" onClick={() => { dispatch(setContractActionType('view')); dispatch(GetContract(data.id)); dispatch(ShowCurrentContract(true)); }}>
                                    <div className="contract-sidebar-icon">
                                      <img src={contractsIcon} alt="" />
                                    </div>
                                    <div className="contract-detail">
                                      <h5>{data.contract_name}</h5>
                                      <p>By {data?.created_by?.username}</p>
                                    </div>
                                  </div>
                                  <div className={showAddNewContract && currentlySelectedContract?.id === data?.id && contractActionType === 'edit' ? "contract-detail-mouse-icon active" : "contract-detail-mouse-icon"}>
                                    <button onClick={() => { dispatch(setContractActionType('edit')); dispatch(GetContract(data.id)); dispatch(ShowCurrentContract(true)); }}>
                                      <img src={settings_sidebar} alt="settings_sidebar" />
                                    </button>
                                    <button onClick={() => handleDeleteContract(data?.id)}><img src={delete_sidebar} alt="delete_sidebar" /> </button>
                                  </div>
                                </div>)
                              })}</>}
                        </div >

                      </div > : ""}
                    {
                      localStorage.getItem("token") ?
                        (<div ref={myPorfileRef}>
                          <div className="account-box" >
                            <div className="user-image">
                              <a onClick={() => handleShowPopup()}>
                                <img src={profile_image} alt="" />
                              </a>
                            </div>
                            {localStorage.getItem("role") === 'admin' && showSidebar ? <div className="user-account">
                              <img src={userIcon} alt="" />
                              <h6>Supervisor Account</h6>
                              <img src={chevronRight} alt="" />
                            </div> : ''}

                          </div>
                          {showSidebar ?
                            <a onClick={() => setshowSidebar(false)}>
                              <div className="back-arrow bottom-back">
                                <img src={backArrow} alt="" />
                              </div>
                            </a> : <a onClick={() => setshowSidebar(true)}>
                              <div className="back-arrow bottom-back">
                                <img className="open-arrow" src={backArrow} alt="" />
                              </div>
                            </a>}
                          {showUserDetail &&
                            <div className="user-detail" >
                              <div className="d-flex align-items-center p-4 pb-0">
                                <div className="user-image-detail">
                                  <img src={profile_image} alt="" />
                                </div>
                                <div className="user-detail-txt">
                                  <h5>{localStorage.getItem("first_name")} {localStorage.getItem("last_name")}</h5>
                                  <p>{localStorage.getItem("email")}</p>
                                </div>
                                <div className="user-admin">
                                  <p>{localStorage.getItem("userrole")}</p>
                                </div>
                              </div>
                              <hr />
                              <ul className="m-0 p-4 py-0 list-unstyled">
                                <li>
                                  <a className="active" onClick={() => navigate("/myprofile")} style={{ cursor: "pointer" }}>My Profile</a>
                                </li>
                                <li>
                                  <a onClick={() => navigate("/generalSettings")} style={{ cursor: "pointer" }}>General Settings</a>
                                </li>
                              </ul>
                              <hr />
                              <ul className="m-0 p-4 py-0 list-unstyled">
                                {localStorage.getItem("role") === 'admin' &&
                                  <li>
                                    <a onClick={() => navigate("/admin/setup")} style={{ cursor: "pointer" }}>Admin Dashboard</a>
                                  </li>}
                                <li>
                                  <a onClick={handleLogout} style={{ cursor: "pointer" }}>Sign Out</a>
                                </li>
                              </ul>
                            </div>}</div>)
                        : ""}
                    {
                      path !== "/" &&
                        path !== "/register" &&
                        path !== "/users" &&
                        path !== "/roles" &&
                        path !== "/myprofile" &&
                        path !== "/generalSettings" &&
                        path !== "/admin/setup" && path !== "/admin/general" &&
                        path.indexOf("userdetail") === -1 ? (
                        <div>
                          {path !== "/contracts" && showSidebar &&
                            <>
                              <div className="sidebar-view">
                                <div className="sidebar-view-page-title">
                                  <h6>Configuration</h6>
                                </div>
                                <div className="sidebar-view-sub-menu">
                                  {localStorage.getItem("role") === 'admin' &&
                                    <p>Fleet & Customers Management</p>}
                                  <div className="subMenu-List">
                                    <Accordion defaultActiveKey="0">
                                      <Accordion.Item eventKey="0">
                                        <Accordion.Header>
                                          <img src={listicon5} alt="" />
                                          <Nav.Link
                                            className={
                                              path === "/location" ||
                                                path === "/zones"
                                                ? "active"
                                                : ""
                                            }
                                          >
                                            Places
                                          </Nav.Link>
                                        </Accordion.Header>
                                        <Accordion.Body>
                                          <Nav className="">
                                            {CheckIsItAccessible(
                                              "menu",
                                              "location"
                                            ) ? (
                                              <Nav.Link
                                                onClick={() => navigate("/location")}
                                                className={
                                                  path === "/location" ? "active" : ""
                                                }
                                              >
                                                Location
                                              </Nav.Link>
                                            ) : (
                                              ""
                                            )}
                                            {CheckIsItAccessible(
                                              "menu",
                                              "location_type"
                                            ) ? (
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
                                                Location Types{" "}
                                              </Nav.Link>
                                            ) : (
                                              ""
                                            )}
                                            {CheckIsItAccessible(
                                              "menu",
                                              "location_group"
                                            ) ? (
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
                                            ) : (
                                              ""
                                            )}
                                            {CheckIsItAccessible("menu", "zone") ? (
                                              <Nav.Link
                                                onClick={
                                                  () =>
                                                    // (window.location.href = "zones")
                                                    navigate("/zones")
                                                }
                                                className={
                                                  path === "/zones" ? "active" : ""
                                                }
                                              >
                                                Zones{" "}
                                              </Nav.Link>
                                            ) : (
                                              ""
                                            )}
                                            {CheckIsItAccessible(
                                              "menu",
                                              "zone_type"
                                            ) ? (
                                              <Nav.Link
                                                onClick={() => navigate("/zonetypes")}
                                                className={
                                                  path === "/zonetypes"
                                                    ? "active"
                                                    : ""
                                                }
                                              >
                                                Zone Types
                                              </Nav.Link>
                                            ) : (
                                              ""
                                            )}
                                            {CheckIsItAccessible(
                                              "menu",
                                              "zone_group"
                                            ) ? (
                                              <Nav.Link
                                                onClick={() =>
                                                  navigate("/zonegroups")
                                                }
                                                className={
                                                  path === "/zonegroups"
                                                    ? "active"
                                                    : ""
                                                }
                                              >
                                                Zones Groups
                                              </Nav.Link>
                                            ) : (
                                              ""
                                            )}
                                          </Nav>
                                        </Accordion.Body>
                                      </Accordion.Item>
                                      {localStorage.getItem("role") != 'customerAdmin' && localStorage.getItem("role") != 'customer' && (CheckIsItAccessible("menu", "customer") ||
                                        CheckIsItAccessible("menu", "customer_type")) ? (
                                        <Accordion.Item eventKey="1">
                                          <Accordion.Header>
                                            {/* <TiGroup /> */}
                                            <img src={listicon6} alt="" />
                                            <Nav.Link
                                              // onClick={() => navigate("/customers")}
                                              className={
                                                path === "/customers" ? "active" : ""
                                              }
                                            >
                                              Customers
                                            </Nav.Link>
                                          </Accordion.Header>
                                          <Accordion.Body>
                                            {CheckIsItAccessible(
                                              "menu",
                                              "customer"
                                            ) ? (
                                              <Nav className="">
                                                <Nav.Link
                                                  onClick={() =>
                                                    navigate("/customers")
                                                  }
                                                  className={
                                                    path === "/customers"
                                                      ? "active"
                                                      : ""
                                                  }
                                                >
                                                  Customers
                                                </Nav.Link>
                                              </Nav>
                                            ) : (
                                              ""
                                            )}
                                            {CheckIsItAccessible(
                                              "menu",
                                              "customer_type"
                                            ) ? (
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
                                            ) : (
                                              ""
                                            )}
                                          </Accordion.Body>
                                        </Accordion.Item>
                                      ) : (
                                        ""
                                      )}
                                      {CheckIsItAccessible("menu", "vehicle") ||
                                        CheckIsItAccessible("menu", "vehicle_group") ||
                                        CheckIsItAccessible("menu", "driver") ? (
                                        <Accordion.Item eventKey="2">
                                          <Accordion.Header>
                                            <img src={listicon7} alt="" />
                                            Fleet
                                          </Accordion.Header>
                                          <Accordion.Body>
                                            <Nav className="">
                                              {CheckIsItAccessible(
                                                "menu",
                                                "vehicle"
                                              ) ? (
                                                <Nav.Link
                                                  onClick={() =>
                                                    navigate("/vehicles")
                                                  }
                                                >
                                                  Vehicles
                                                </Nav.Link>
                                              ) : (
                                                ""
                                              )}
                                              {CheckIsItAccessible(
                                                "menu",
                                                "vehicle_group"
                                              ) ? (
                                                <Nav.Link
                                                  onClick={() =>
                                                    navigate("/vehicleGroups")
                                                  }
                                                >
                                                  Vehicle Groups
                                                </Nav.Link>
                                              ) : (
                                                ""
                                              )}
                                              {CheckIsItAccessible(
                                                "menu",
                                                "driver"
                                              ) ? (
                                                <Nav.Link
                                                  onClick={() => navigate("/drivers")}
                                                >
                                                  Drivers
                                                </Nav.Link>
                                              ) : (
                                                ""
                                              )}
                                            </Nav>
                                          </Accordion.Body>
                                        </Accordion.Item>
                                      ) : (
                                        ""
                                      )}
                                    </Accordion>
                                  </div>
                                  {(CheckIsItAccessible("menu", "object") ||
                                    CheckIsItAccessible("menu", "city")) && localStorage.getItem("role") === 'admin' ? (
                                    <p>Objects & Fields Properties</p>
                                  ) : (
                                    ""
                                  )}
                                  <div className="subMenu-List">
                                    <Accordion>
                                      {localStorage.getItem("role") === 'admin' && (CheckIsItAccessible("menu", "object") ||
                                        CheckIsItAccessible(
                                          "menu",
                                          "object_property"
                                        ) ||
                                        CheckIsItAccessible("menu", "object_type")) ? (
                                        <Accordion.Item eventKey="0">
                                          <Accordion.Header
                                            onClick={() => navigate("/objects")}
                                            className={path === "/objects" ? "active" : ""}
                                          >
                                            <img src={listicon8} alt="" /> Objects
                                          </Accordion.Header>
                                          <Accordion.Body>
                                            <Nav className="">
                                              {CheckIsItAccessible(
                                                "menu",
                                                "object"
                                              ) ? (
                                                <Nav.Link onClick={() => navigate("/objects")}>Objects</Nav.Link>
                                              ) : (
                                                ""
                                              )}
                                              {CheckIsItAccessible(
                                                "menu",
                                                "object_property"
                                              ) ? (
                                                <Nav.Link onClick={() => navigate("/object/properties")}>
                                                  Objects Properties
                                                </Nav.Link>
                                              ) : (
                                                ""
                                              )}
                                              {CheckIsItAccessible(
                                                "menu",
                                                "object_type"
                                              ) ? (
                                                <Nav.Link onClick={() => navigate("/object/types")}>Objects Types</Nav.Link>
                                              ) : (
                                                ""
                                              )}
                                            </Nav>
                                          </Accordion.Body>
                                        </Accordion.Item>
                                      ) : (
                                        ""
                                      )}
                                      {CheckIsItAccessible("menu", "city") ? (
                                        <Accordion.Item eventKey="4">
                                          <Accordion.Header
                                            onClick={() => navigate("/cities")}
                                          >
                                            <img src={listicon9} alt="" />
                                            <Nav.Link>Cities</Nav.Link>
                                          </Accordion.Header>
                                        </Accordion.Item>
                                      ) : (
                                        ""
                                      )}
                                    </Accordion>
                                  </div>
                                </div>
                              </div>
                            </>
                          }

                        </div>
                      ) : ((path === "/users" ||
                        path === "/roles" ||
                        path.indexOf("userdetail") != -1) && showSidebar) ? (
                        <>
                          <div className="sidebar-view">
                            <div className="sidebar-view-page-title">
                              <h6>Users Management</h6>
                            </div>
                            <div className="sidebar-view-sub-menu">
                              <div className="subMenu-List">
                                <Accordion defaultActiveKey="1">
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
                                      {CheckIsItAccessible("menu", "role") &&
                                        <Nav className="">
                                          <Nav.Link
                                            onClick={() => navigate("/roles")}
                                            className={
                                              path === "/roles" ? "active" : ""
                                            }
                                          >
                                            Roles List
                                          </Nav.Link>
                                        </Nav>}
                                      {/* 
                                      <Nav className="">
                                        <Nav.Link
                                          onClick={() => navigate("/roles")}
                                          className={
                                            path === "/roles" ? "active" : ""
                                          }
                                        >
                                          <img src={account_circle} />
                                          My Profile
                                        </Nav.Link>
                                      </Nav>
                                      <Nav className="">
                                        <Nav.Link
                                          onClick={() => navigate("/roles")}
                                          className={
                                            path === "/roles" ? "active" : ""
                                          }
                                        >
                                          <img src={setting}/>

                                          General Settings
                                        </Nav.Link>
                                      </Nav> */}


                                    </Accordion.Body>
                                  </Accordion.Item>
                                </Accordion>
                              </div>
                            </div>
                          </div>
                        </>
                      ) : (
                        ""
                      )
                    }
                    {
                      ((path === "/myprofile" || path === "/generalSettings") && showSidebar) &&
                      <>
                        <div className="sidebar-view">
                          <div className="sidebar-view-page-title">
                            <h6>User Account</h6>
                          </div>
                          <div className="sidebar-view-sub-menu">
                            <div className="subMenu-List">
                              <Accordion defaultActiveKey="2">
                                <Accordion.Item eventKey="1">
                                  <Nav className="profile-menu">
                                    <Nav.Link
                                      onClick={() => navigate("/myprofile")}
                                      className={
                                        path === "/myprofile" ? "active" : ""
                                      }
                                    >
                                      <img src={accountcircle} />
                                      My profile
                                    </Nav.Link>
                                    <Nav.Link
                                      onClick={() => navigate("/generalSettings")}
                                      className={
                                        path === "/generalSettings" ? "active" : ""
                                      }
                                    >
                                      <img src={setting} />
                                      General Settings
                                    </Nav.Link>
                                  </Nav>
                                </Accordion.Item>
                              </Accordion>
                            </div>
                          </div>
                        </div>
                      </>
                    }
                    {
                      ((path === "/admin/setup" || path === "/admin/general") && showSidebar) &&
                      <>
                        <div className="sidebar-view">
                          <div className="sidebar-view-page-title">
                            <h6>Admin Dashboard</h6>
                          </div>
                          <div className="sidebar-view-sub-menu">
                            <div className="subMenu-List">
                              <Accordion defaultActiveKey="2">
                                <Accordion.Item eventKey="1">
                                  <Nav className="profile-menu">
                                    <Nav.Link
                                      onClick={() => navigate("/admin/setup")}
                                      className={
                                        path === "/admin/setup" ? "active" : ""
                                      }
                                    >
                                      <img src={basic_setup} />
                                      Basic Setup
                                    </Nav.Link>
                                    <Nav.Link
                                      onClick={() => navigate("/admin/general")}
                                      className={
                                        path === "/admin/general" ? "active" : ""
                                      }
                                    >
                                      <img src={tune} />
                                      General
                                    </Nav.Link>
                                  </Nav>
                                </Accordion.Item>
                              </Accordion>
                            </div>
                          </div>
                        </div>
                      </>
                    }
                  </div >
                </Offcanvas.Body >
              </Offcanvas >
            ) : (
              ""
            )}

            {
              path === "/location" && (
                <div className="dashboard-details-wrp">
                  <Location
                    show={show}
                    handleClose={handleClose}
                    handleShow={handleShow}
                  />
                </div>
              )
            }

            {
              path === "/locationtypes" && (
                <div className="dashboard-details-wrp">
                  <LocationTypes
                    show={show}
                    handleClose={handleClose}
                    handleShow={handleShow}
                  />
                </div>
              )
            }
            {
              path === "/locationtypegroup" && (
                <div className="dashboard-details-wrp">
                  <LocationTypeGroup
                    show={show}
                    handleClose={handleClose}
                    handleShow={handleShow}
                  />
                </div>
              )
            }
            {
              path === "/zonetypes" && (
                <div className="dashboard-details-wrp">
                  <ZoneTypes
                    show={show}
                    handleClose={handleClose}
                    handleShow={handleShow}
                  />
                </div>
              )
            }

            {
              path === "/zonegroups" && (
                <div className="dashboard-details-wrp">
                  <ZoneGroups
                    show={show}
                    handleClose={handleClose}
                    handleShow={handleShow}
                  />
                </div>
              )
            }
            {/* {path === '/zones' && (
              <div className="dashboard-details-wrp">
                <Zones
                  show={show}
                  handleClose={handleClose}
                  handleShow={handleShow}
                />
              </div>
            )}  */}
            {
              path === "/zones" && (
                <div className="dashboard-details-wrp">
                  <AddZone
                    show={show}
                    handleClose={handleClose}
                    handleShow={handleShow}
                  />
                </div>
              )
            }
            {
              path === "/contracts" && (
                <div className="dashboard-details-wrp">
                  <Contracts
                    show={show}
                    handleClose={handleClose}
                    handleShow={handleShow}
                  />
                </div>
              )
            }

            {
              path === "/bins" && (
                <div className="dashboard-details-wrp">
                  <Bins
                    show={show}
                    handleClose={handleClose}
                    handleShow={handleShow}
                  />
                </div>
              )
            }

            {
              path === "/cities" && (
                <div className="dashboard-details-wrp">
                  <Cities
                    show={show}
                    handleClose={handleClose}
                    handleShow={handleShow}
                  />
                </div>
              )
            }

            {
              path === "/objects" && (
                <div className="dashboard-details-wrp">
                  <Objects
                    show={show}
                    handleClose={handleClose}
                    handleShow={handleShow}
                  />
                </div>
              )
            }

            {
              path === "/object/properties" && (
                <div className="dashboard-details-wrp">
                  <ObjectsProperties
                    show={show}
                    handleClose={handleClose}
                    handleShow={handleShow}
                  />
                </div>
              )
            }

            {
              path === "/object/types" && (
                <div className="dashboard-details-wrp">
                  <ObjectsTypes
                    show={show}
                    handleClose={handleClose}
                    handleShow={handleShow}
                  />
                </div>
              )
            }

            {
              path === "/customers" && (
                <div className="dashboard-details-wrp">
                  <Customers
                    show={show}
                    handleClose={handleClose}
                    handleShow={handleShow}
                  />
                </div>
              )
            }

            {
              path === "/customertypes" && (
                <div className="dashboard-details-wrp">
                  <Customertypes
                    show={show}
                    handleClose={handleClose}
                    handleShow={handleShow}
                  />
                </div>
              )
            }

            {
              path === "/vehicles" && (
                <div className="dashboard-details-wrp">
                  <Vehicles
                    show={show}
                    handleClose={handleClose}
                    handleShow={handleShow}
                  />
                </div>
              )
            }
            {
              path === "/vehicleGroups" && (
                <div className="dashboard-details-wrp">
                  <VehicleGroups
                    show={show}
                    handleClose={handleClose}
                    handleShow={handleShow}
                  />
                </div>
              )
            }
            {
              path === "/places" && (
                <div className="dashboard-details-wrp">
                  <Places
                    show={show}
                    handleClose={handleClose}
                    handleShow={handleShow}
                  />
                </div>
              )
            }
            {
              path === "/drivers" && (
                <div className="dashboard-details-wrp">
                  <Drivers
                    show={show}
                    handleClose={handleClose}
                    handleShow={handleShow}
                  />
                </div>
              )
            }
            {
              path === "/register" && (
                <Register
                  show={show}
                  handleClose={handleClose}
                  handleShow={handleShow}
                />
              )
            }
            {
              path === "/dashboard" && (
                <div className="dashboard-details-wrp">
                  <Dashboard
                    show={show}
                    handleClose={handleClose}
                    handleShow={handleShow}
                  />
                </div>
              )
            }
            {/* { {path === "/register" && (
              <Register
                show={show}
                handleClose={handleClose}
                handleShow={handleShow}
              />
            )} } */}

            {
              path === "/" && (
                <Login
                  show={show}
                  handleClose={handleClose}
                  handleShow={handleShow}
                />
              )
            }

            {
              path === "/users" && (
                <Users
                  show={show}
                  handleClose={handleClose}
                  handleShow={handleShow}
                />
              )
            }

            {
              path === "/roles" && (
                <Roles
                  show={show}
                  handleClose={handleClose}
                  handleShow={handleShow}
                />
              )
            }

            {
              path.indexOf("userdetail") != -1 && (
                <UserDetails
                  show={show}
                  handleClose={handleClose}
                  handleShow={handleShow}
                />
              )
            }

            {
              path === "/myprofile" && (
                <Profile
                  show={show}
                  handleClose={handleClose}
                  handleShow={handleShow}
                />
              )
            }

            {
              path === "/generalSettings" && (
                <GeneralSettings
                  show={show}
                  handleClose={handleClose}
                  handleShow={handleShow}
                />
              )
            }

            {
              path === "/admin/setup" && (
                <Setup
                  show={show}
                  handleClose={handleClose}
                  handleShow={handleShow}
                />
              )
            }
            {
              path === "/admin/general" && (
                <General
                  show={show}
                  handleClose={handleClose}
                  handleShow={handleShow}
                />
              )
            }
            {
              path === "/admin/sla" && (
                <SLA
                  show={show}
                  handleClose={handleClose}
                  handleShow={handleShow}
                />
              )
            } 
            {
              path === "/admin/contract" && (
                <AdminContract
                  show={show}
                  handleClose={handleClose}
                  handleShow={handleShow}
                />
              )
            }
            {
              path === "/admin/customFields" && (
                <CustomFields
                  show={show}
                  handleClose={handleClose}
                  handleShow={handleShow}
                />
              )
            }
            {/* <Routes/> */}
          </div >
        </div >
      </Container >
    </>
  );
};

export default SideBar;
