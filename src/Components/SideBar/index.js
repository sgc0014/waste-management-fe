import React, { useEffect, useRef, useState } from "react";
import "../../App.css";
import { CheckIsItAccessible } from "../../Helper.js";
import "bootstrap/dist/css/bootstrap.min.css";
import {
  Form,
  Container,
  Button,
  Nav,
  Navbar,
  Offcanvas,
  OverlayTrigger,
  Tooltip,
  Modal,
} from "react-bootstrap";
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
import listicon6_inactive from "../../../src/assets/images/groups_inactive.svg"
import listicon7 from "../../../src/assets/images/car.svg";
import alarmActiveSvg from "../../../src/assets/images/alarmActiveSvg.svg";
import alarmInactiveSvg from "../../../src/assets/images/AlarmInactiveSvg.svg";
import listicon15 from "../../../src/assets/images/delete-sidebar-icon.svg";
import listicon8 from "../../../src/assets/images/objects.svg";
import listicon9 from "../../../src/assets/images/cities.svg";
import setting from "../../assets/images/settings.svg";
import rightSideCaret from "../../assets/images/right-side-caret.svg";
import interactiveMapSvg from "../../assets/images/interactiveMap.svg";
import interactiveMapInactiveSvg from "../../assets/images/interactiveMapInactive.svg";

import accountcircle from "../../assets/images/account_circle.svg";
import workplanSvg from "../../assets/images/workplan.svg";
import inactiveWorkplanSvg from "../../assets/images/inActivemapFilter.svg";
import basic_setup from "../../assets/images/basic_setup.svg";
import contractsIcon from "../../assets/images/Contracts.svg";
import tune from "../../assets/images/tune.svg";
import settings_sidebar from "../../assets/images/settings-sidebar.svg";
import delete_sidebar from "../../assets/images/delete-sidebar.svg";
import userIcon from "../../../src/assets/images/userIcon.svg";
import chevronRight from "../../../src/assets/images/chevron_right.svg";
import backArrow from "../../../src/assets/images/back-arrow.svg";
import { useNavigate, useLocation } from "react-router-dom";
import ProjaxLogo from "../../../src/assets/images/projaxlogo.png";

import notificationActiveSvg from "../../assets/images/notificationActiveSvg.svg";
import notificationInactiveSvg from "../../assets/images/notificationInactiveSvg.svg";

// sidebar-view
import { Accordion } from "react-bootstrap";
import { BiSearch } from "react-icons/bi";
import { HiFilter } from "react-icons/hi";
import { useDispatch, useSelector } from "react-redux";
import { logout, postLanguage, setAsMemberAsync } from "../../Redux/Action/authAction";

import Popper from "@mui/material/Popper";
import {
  getAllContracts,
  AddNewContract,
  GetContract,
  setContractActionType,
  ShowCurrentContract,
  deleteSingleContract,
} from "../../Redux/Action/contractAction.js";
import avatar from "../../assets/images/Frame.svg";
import ConfrimModal from "../ConfirmModal/ConfirmModal";
import { toast } from "react-toastify";
import { handleChangeSidebar } from "../../Redux/Action/uiAction";
import NavigateLogo from "../../../src/assets/images/nav.svg";
import {
  Box,
  Typography,
  Button as MuiButton,
  ClickAwayListener,
} from "@mui/material";
import RoutePoint from "./components/RoutePoint";
import { updateDriverContainerStart } from "../../Redux/Action/workplanDriverAction";
import SelectedRoutePoint from "./components/SelectedRoutePoint";
import { isEmpty } from "lodash";
import { getLanguageBasedAlignmentTable } from "@/helpers/common.js";
import { NotificationCard } from "@/Pages/Notifications/components/NotificationCard";
import axios1 from "@/axiosConfig";
import { changeLanguage } from "i18next";
import { useTranslation } from "react-i18next";

function useOutsideAlerter(ref, setState) {
  React.useEffect(() => {
    function handleClickOutside(event) {
      if (ref.current && !ref.current.contains(event.target)) {
        setState(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    }; // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref]);
}

const SideBar = () => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const {t:translate} = useTranslation()

  const handleClick = (event) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };

  const open = Boolean(anchorEl);
  const id = open ? "simple-popper" : undefined;
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();
  let path = location.pathname;
  const showConfiguration = localStorage.getItem("can_acces_config") === "true";
  const { showSidebar = false } = useSelector((state) => state.uiReducer);
  const myPorfileRef = useRef(null);
  const { AuthData, userProfile } = useSelector((state) => state.authReducer);
  const {
    containerList,
    navigate: navigateState,
    selectedContainer,
  } = useSelector((state) => state.workplanDriverReducer);
  const { profile_image } = AuthData || {};
  const {
    showAddNewContract,
    contractActionType,
    allContracts,
    deletedContractDetails,
    currentAction,
    currentlySelectedContract,
  } = useSelector((state) => state.contractReducer);

  const [showUserDetail, setshowUserDetail] = useState(false);
  const [selectedContractID, setSelectedContractID] = useState(null);
  const [SearchFilter, setSearchFilter] = useState("");
  // Confirm Modal States
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [confrimModalTitle, setConfirmModalTitle] = useState("");
  const [confrimModalMsg, setConfirmModalMsg] = useState("");
  const [FilteredContracts, setFilteredContracts] = useState([]);
  const [showLanguagePopup, setLanguagesPopup] = useState(false);
  var profileImage = userProfile?.profile_image
    ? process.env.REACT_APP_FILE_URL + userProfile?.profile_image
    : profile_image
    ? process.env.REACT_APP_FILE_URL + profile_image
    : avatar;

  useOutsideAlerter(myPorfileRef, setshowUserDetail);

  const handleLogout = () => {
     // If admin is using view by customer,, call setAsMemberAsync function to set null and then logout
    if(userProfile?.view_by_customer_id){

      dispatch(setAsMemberAsync(null,'Administrator',navigate,()=>{

        dispatch(logout());
        navigate("/");
      }));
    }else{
      dispatch(logout());
      navigate("/");
    }

  };
  const handleAdminDash = () => {
    navigate("/admin/setup");
  };

  const [sidebarShow, setSidebarShow] = useState(false);
  const sidebarHandleClose = () => setSidebarShow(false);
  const sidebarHandleShow = () => setSidebarShow(true);

  const handleShowPopup = () => {
    setshowUserDetail(!showUserDetail);
  };

  const handleDeleteContract = (id) => {
    setConfirmModalTitle("Delete Contract");
    setConfirmModalMsg("Are you sure you want to delete this Contract?");
    setShowConfirmModal(true);
    setSelectedContractID(id);
  };

  const onConfrimModalCancel = () => {
    setShowConfirmModal(false);
  };
  const onConfrimModalOkay = () => {
    if (confrimModalTitle === "Delete Contract") {
      dispatch(deleteSingleContract(selectedContractID));
    }
  };

  useEffect(() => {
    if (currentAction === "DELETE_SINGLE_CONTRACT") {
      if (deletedContractDetails.status === 204) {
        setShowConfirmModal(false);
        toast.success("Contract deleted successfully");
        let currentContracts = [...allContracts?.results] || [];
        let deletedIndex = currentContracts.findIndex(
          (x) => x.id === selectedContractID
        );
        if (deletedIndex > -1) {
          currentContracts.splice(deletedIndex, 1);
          // allContracts["results"] = currentContracts;
          setFilteredContracts(currentContracts);
          setSelectedContractID(null);
        }
      }
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentAction]);

  useEffect(() => {
    if (allContracts?.results?.length > 0) {
      setFilteredContracts(allContracts?.results);
    }
  }, [allContracts]);

  const searchContracts = (search) => {
    let value = search.toLowerCase();
    let result = [];
    result = allContracts?.results?.filter((data) => {
      return data.contract_name.toLowerCase().indexOf(value) !== -1;
    });
    setFilteredContracts(result);
  };

  const getDefaultActiveKey = (key) => {
    if (key === "MANAGEMENT") {
      if (path.includes("location") || path.includes("zone")) return "0";
      if (path.includes("customer")) return "1";
      if (path.includes("vehicle") || path.includes("driver")) return "2";
      if (path.includes("container")) return "3";
      else return null;
    } else if (key === "OBJECTS") {
      if (path.includes("object")) return "0";
      if (path.includes("citi")) return "4";
      else return null;
    } else return null;
  };
  const DashboardTooltip = (props) => (
    <Tooltip id="button-tooltip" {...props} className="tool-tip-z-index">
      {translate("Setting & Configuration")}
    </Tooltip>
  );

  const CustomersTooltip = (props) => (
    <Tooltip id="button-tooltip" {...props} className="tool-tip-z-index">
      {translate("Customers")}
    </Tooltip>
  );

  const ContractTooltip = (props) => (
    <Tooltip id="button-tooltip" {...props} className="tool-tip-z-index">
      {translate("My Contracts")}
    </Tooltip>
  );
  const RoleTooltip = (props) => (
    <Tooltip id="button-tooltip" {...props} className="tool-tip-z-index">
      {translate("Analytics")}
    </Tooltip>
  );
  const UserTooltip = (props) => (
    <Tooltip id="button-tooltip" {...props} className="tool-tip-z-index">
      {translate("User & Roles")}
    </Tooltip>
  );
  const WorkplanTooltip = (props) => (
    <Tooltip id="button-tooltip" {...props} className="tool-tip-z-index">
      {translate("Workplan")}
    </Tooltip>
  );

  const BrandTooltip = (props) => (
    <Tooltip id="button-tooltip" {...props} className="tool-tip-z-index">
      {translate("Dashboard")}
    </Tooltip>
  );

  const AccountTooltip = (props) => (
    <Tooltip id="button-tooltip" {...props} className="tool-tip-z-index">
      {translate("Account Setting")}
    </Tooltip>
  );
  const WorkPlan = (props) => (
    <Tooltip id="button-tooltip" {...props}>
      {translate("Work Plan")}
    </Tooltip>
  );

  const NotificationTooltip = (props) => (
    <Tooltip id="button-tooltip" {...props} className="tool-tip-z-index">
      {translate("Notifications")}
    </Tooltip>
  );
  const InteractiveMapTooltip = (props) => (
    <Tooltip id="button-tooltip" {...props} className="tool-tip-z-index">
      {translate("Interactive Map Filter")}
    </Tooltip>
  );
  const AlertTooltip = (props) => (
    <Tooltip id="button-tooltip" {...props} className="tool-tip-z-index">
      Alerts
    </Tooltip>
  );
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
      <Container
        className={
          showSidebar && showConfiguration
            ? "sidebar_root"
            : "sidebar_root_mini"
        }
        style={{
          zIndex:
            path.includes("dashboard") ||
            path.includes("reports") ||
            path.includes("workplan") ||
            path.includes("newWorkplan") ||
            path.includes("interactivemap") ||
            path.includes("previewWorkplan") ||
            path.includes("alerts") ||
            path.includes("notifications")
              ? "1100"
              : "",
        }}
      >
        <div className="dashboard">
          <div className={"dashboard-data"}>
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
            {localStorage.getItem("token") !== null ? (
              <Offcanvas
                show={sidebarShow}
                onHide={sidebarHandleClose}
                responsive="lg"
                className="dashboard-sidebar-left"
              >
                <Offcanvas.Body className="">
                  <div className="left-side-menu">
                    {/***
                     *
                     *
                     * Start :: Sidebar icons
                     * Main icons on left most sidebar which has icons on it.
                     *
                     *
                     *
                     */}
                    <div className="sidebar">
                      <Navbar bg="" variant=" " className="sidebar-nav">
                        <Navbar.Brand
                          className="logoImage"
                          onClick={() => navigate("/dashboard")}
                        >
                          <OverlayTrigger
                            className="tool-tip-z-index"
                            placement={
                              localStorage.getItem("language") === "he"
                                ? "left"
                                : "right"
                            }
                            delay={{ show: 250, hide: 400 }}
                            overlay={BrandTooltip}
                          >
                            <img
                              src={
                                window.location.hostname.indexOf("genio") !== -1
                                  ? SidebarlogoImage
                                  : ProjaxLogo
                              }
                              alt=""
                            />
                          </OverlayTrigger>
                        </Navbar.Brand>
                        <Nav className="" style={{ height: "90%" }}>
                          {showConfiguration && (
                            <OverlayTrigger
                              placement={
                                localStorage.getItem("language") === "he"
                                  ? "left"
                                  : "right"
                              }
                              delay={{ show: 250, hide: 400 }}
                              overlay={DashboardTooltip}
                            >
                              <Nav.Link
                                onClick={() => navigate("/location")}
                                className={
                                  location.pathname.includes("location")
                                    ? "active"
                                    : ""
                                }
                              >
                                <img
                                  src={
                                    location.pathname.includes("location")
                                      ? listicon2
                                      : listicon2_inactive
                                  }
                                  alt=""
                                />
                              </Nav.Link>
                            </OverlayTrigger>
                          )}

                          {CheckIsItAccessible("view", "customer") && (
                            <OverlayTrigger
                              placement={
                                localStorage.getItem("language") === "he"
                                  ? "left"
                                  : "right"
                              }
                              delay={{ show: 250, hide: 400 }}
                              overlay={CustomersTooltip}
                            >
                              <Nav.Link
                                onClick={() => navigate("/customers")}
                                className={
                                  location.pathname.includes("customers") || location.pathname.includes("customertypes")
                                    ? "active"
                                    : ""
                                }
                              >
                                <img src={location.pathname.includes("customers") || location.pathname.includes("customertypes") ? listicon6 : listicon6_inactive} alt="" />
                              </Nav.Link>
                            </OverlayTrigger>
                          )}
                          {(localStorage.getItem("role") ===
                            "serviceProvider" ||
                            localStorage.getItem("role") === "admin") && (CheckIsItAccessible("view", "contract")) && (
                            // {CheckIsItAccessible("menu", "contract") ? (
                            <OverlayTrigger
                              placement={
                                localStorage.getItem("language") === "he"
                                  ? "left"
                                  : "right"
                              }
                              delay={{ show: 250, hide: 400 }}
                              overlay={ContractTooltip}
                            >
                              <Nav.Link
                                onClick={() => navigate("/contracts")}
                                className={
                                  location.pathname.includes("contracts")
                                    ? "active"
                                    : ""
                                }
                              >
                                <img
                                  src={
                                    location.pathname.includes("contracts")
                                      ? listicon1
                                      : listicon1_inactive
                                  }
                                  alt=""
                                />
                                {/* <MdDashboard />{" "} */}
                              </Nav.Link>
                            </OverlayTrigger>
                          )}
                          <OverlayTrigger
                            placement={
                              localStorage.getItem("language") === "he"
                                ? "left"
                                : "right"
                            }
                            delay={{ show: 250, hide: 400 }}
                            overlay={RoleTooltip}
                          >
                            <Nav.Link
                              onClick={() => navigate("/reports")}
                              className={
                                location.pathname.includes("reports")
                                  ? "active"
                                  : ""
                              }
                            >
                              <img
                                src={
                                  location.pathname.includes("reports")
                                    ? listicon3
                                    : listicon3_inactive
                                }
                                alt=""
                              />
                              {/* <RiBarChartLine />{" "} */}
                            </Nav.Link>
                          </OverlayTrigger>
                          {CheckIsItAccessible("view", "contractuser") ? (
                            <OverlayTrigger
                              placement={
                                localStorage.getItem("language") === "he"
                                  ? "left"
                                  : "right"
                              }
                              delay={{ show: 250, hide: 400 }}
                              overlay={UserTooltip}
                            >
                              <Nav.Link
                                onClick={() => navigate("/users")}
                                className={
                                  location.pathname.includes("users") ||
                                  location.pathname.includes("roles")
                                    ? "active"
                                    : ""
                                }
                              >
                                <img
                                  src={
                                    location.pathname.includes("users")
                                      ? listicon4
                                      : listicon4_inactive
                                  }
                                  alt=""
                                />
                                {/* <RiBarChartLine />{" "} */}
                              </Nav.Link>
                            </OverlayTrigger>
                          ) : (
                            ""
                          )}
                          {/* <OverlayTrigger
                            placement={
                              localStorage.getItem('language') === 'he' ? 'left' : 'right'

                            }
                            delay={{ show: 250, hide: 400 }}
                            overlay={WorkplanTooltip}
                          >
                            <Nav.Link
                              onClick={() => navigate("/workplan")}
                              className={
                                location.pathname.includes("workplan")
                                  ? "active"
                                  : ""
                              }
                            >
                              <img
                                src={
                                  location.pathname.includes("workplan")
                                    ? workplanSvg
                                    : inactiveWorkplanSvg
                                }
                                alt=""
                              />
                            </Nav.Link>
                          </OverlayTrigger> */}
                          {CheckIsItAccessible("view", "workplan") ? (
                            <OverlayTrigger
                              placement={
                                localStorage.getItem("language") === "he"
                                  ? "left"
                                  : "right"
                              }
                              delay={{ show: 250, hide: 400 }}
                              overlay={WorkplanTooltip}
                            >
                              <Nav.Link
                                onClick={() => navigate("/newWorkplan")}
                                className={
                                  location.pathname.includes("newWorkplan")
                                    ? "active"
                                    : ""
                                }
                              >
                                <img
                                  src={
                                    location.pathname.includes("newWorkplan")
                                      ? workplanSvg
                                      : inactiveWorkplanSvg
                                  }
                                  alt=""
                                />
                              </Nav.Link>
                            </OverlayTrigger>
                          ) : (
                            ""
                          )}
                          <OverlayTrigger
                            placement={
                              localStorage.getItem("language") === "he"
                                ? "left"
                                : "right"
                            }
                            delay={{ show: 250, hide: 400 }}
                            overlay={InteractiveMapTooltip}
                          >
                            <Nav.Link
                              onClick={() => navigate("/interactivemap")}
                              className={
                                location.pathname.includes("interactivemap")
                                  ? "active"
                                  : ""
                              }
                            >
                              <img
                                src={
                                  location.pathname.includes("interactivemap")
                                    ? interactiveMapSvg
                                    : interactiveMapInactiveSvg
                                }
                                alt=""
                              />
                            </Nav.Link>
                          </OverlayTrigger>
                          <OverlayTrigger
                            placement="right"
                            delay={{ show: 250, hide: 400 }}
                            overlay={AlertTooltip}
                          >
                            <Nav.Link
                              onClick={() => navigate("/alerts")}
                              className={
                                location.pathname.includes("alerts")
                                  ? "active"
                                  : ""
                              }
                            >
                              <img
                                src={
                                  location.pathname.includes("alerts")
                                    ? notificationActiveSvg
                                    : notificationInactiveSvg
                                }
                                style={{ width: "22px" }}
                                alt=""
                              />
                            </Nav.Link>
                          </OverlayTrigger>
                          <OverlayTrigger
                            placement="right"
                            delay={{ show: 250, hide: 400 }}
                            overlay={NotificationTooltip}
                          >
                            <Nav.Link
                              onClick={(event) => {
                                navigate("/notifications");
                                handleClick(event);
                              }}
                              className={
                                location.pathname.includes("notifications")
                                  ? "active"
                                  : ""
                              }
                              style={{
                                marginTop: "auto",
                                position: "relative",
                                marginBottom: "36px",
                              }}
                              aria-describedby={id}
                            >
                              <span
                                style={{
                                  width: "17px",
                                  height: "17px",
                                  backgroundColor: "red",
                                  color: "white",
                                  borderRadius: "50%",
                                  fontSize: "12px",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  position: "absolute",
                                  top: "-4px",
                                  right: "-3px",
                                }}
                              >
                                2
                              </span>
                              <img
                                src={
                                  location.pathname.includes("notifications")
                                    ? alarmActiveSvg
                                    : alarmInactiveSvg
                                }
                                style={{ width: "22px" }}
                                alt=""
                              />
                            </Nav.Link>
                          </OverlayTrigger>
                          {/* notification card popper */}

                          <Popper
                            id={id}
                            open={open}
                            anchorEl={anchorEl}
                            sx={{ zIndex: "1500", marginLeft: "10px" }}
                          >
                            <Box sx={{ borderRadius: "10px" }}>
                              <NotificationCard
                                onHide={() => setAnchorEl(null)}
                              />
                            </Box>
                          </Popper>
                        </Nav>
                      </Navbar>
                    </div>

                    {path === "/contracts" ? (
                      <div className="sidebar-view myContracts">
                        {allContracts?.results?.length === 0 && (
                          <div
                            className="sidebar-view-page-title"
                            style={getLanguageBasedAlignmentTable()}
                          >
                            <h6>{translate("My Contracts")}</h6>
                          </div>
                        )}
                        <div className="sidebar-view-sub-menu">
                          {allContracts?.results?.length === 0 && (
                            <>
                              <p>
                                {translate("There are no contracts added yet.")}
                              </p>
                              <p>
                                {translate(
                                  "Kickstart your CRM by adding a your first customer"
                                )}
                              </p>
                            </>
                          )}
                          <div className="my-contracts-stiky">
                            <div className="my-contracts-add">
                              <Button
                                className="btn btn-fill btn btn-left"
                                variant=""
                                onClick={() => {
                                  dispatch(setContractActionType("add"));
                                  dispatch(AddNewContract(true));
                                }}
                              >
                                <span>+</span>{" "}
                                <span>{translate("Add New Contract")}</span>
                              </Button>
                            </div>
                            {allContracts?.results?.length > 0 && (
                              <>
                                <div className="my-contracts-stiky-inner">
                                  <div
                                    className="sidebar-view-page-title pt-4 mt-0 txt-left"
                                    style={getLanguageBasedAlignmentTable()}
                                  >
                                    <h6>{translate("My Contracts")}</h6>
                                  </div>
                                  <div className="table-top-left mt-4 mb-4 justify-content-start">
                                    <Form.Group
                                      className="search-box"
                                      controlId="formBasicEmail"
                                    >
                                      <BiSearch />
                                      {/* <Form.Control
                                        type="search"
                                        placeholder="Search"
                                        onKeyUp={(e) => e.target.value}
                                      /> */}
                                      <Form.Control
                                        type="search"
                                        placeholder={"Search"}
                                        onChange={(e) =>
                                          searchContracts(e.target.value)
                                        }
                                      />
                                    </Form.Group>
                                    <Button
                                      variant=""
                                      className="btn btn-filter"
                                      onClick={() => true}
                                    >
                                      <HiFilter />
                                    </Button>
                                  </div>
                                </div>
                                <div className="contract_list">
                                  {FilteredContracts.map((data, index) => {
                                    return (
                                      <div
                                        onClick={() => {
                                          dispatch(
                                            setContractActionType("view")
                                          );
                                          dispatch(GetContract(data.id));
                                          dispatch(ShowCurrentContract(true));
                                        }}
                                        role="button"
                                        key={index}
                                        className={`${
                                          showAddNewContract &&
                                          currentlySelectedContract?.id ===
                                            data?.id
                                            ? "active"
                                            : ""
                                        } contract-main d-flex align-items-center`}
                                      >
                                        <div className="d-flex">
                                          <div className="contract-sidebar-icon">
                                            <img src={contractsIcon} alt="" />
                                          </div>
                                          <div className="contract-detail">
                                            <h5>{data.contract_name}</h5>
                                            <p>
                                              {translate("By")}{" "}
                                              {data?.created_by?.username}
                                            </p>
                                          </div>
                                        </div>
                                        <div
                                          className={
                                            showAddNewContract &&
                                            currentlySelectedContract?.id ===
                                              data?.id &&
                                            contractActionType === "edit"
                                              ? "contract-detail-mouse-icon active"
                                              : "contract-detail-mouse-icon"
                                          }
                                        >
                                          <button
                                            onClick={() => {
                                              dispatch(
                                                setContractActionType("edit")
                                              );
                                              dispatch(GetContract(data.id));
                                              dispatch(
                                                ShowCurrentContract(true)
                                              );
                                            }}
                                          >
                                            <img
                                              src={settings_sidebar}
                                              alt="settings_sidebar"
                                            />
                                          </button>
                                          <button
                                            onClick={() =>
                                              handleDeleteContract(data?.id)
                                            }
                                          >
                                            <img
                                              src={delete_sidebar}
                                              alt="delete_sidebar"
                                            />{" "}
                                          </button>
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    ) : (
                      ""
                    )}

                    {/***
                     *
                     *
                     *
                     *
                     * Start :: Profile button on left most sidebar
                     * On click leads to popup dialog and toggle
                     *
                     *
                     */}

                    {localStorage.getItem("token") ? (
                      <div ref={myPorfileRef}>
                        {localStorage.getItem("language") === "he" ? (
                          <div className="account-box">
                            {localStorage.getItem("role") === "admin" ? (
                              <div className="user-account">
                                <img src={userIcon} alt="userIcon" />
                                <h6>{translate("Supervisor Account")}</h6>
                                <img
                                  style={{ transform: "rotate(180deg)" }}
                                  src={chevronRight}
                                  alt="chevronRight"
                                />
                              </div>
                            ) : (
                              ""
                            )}
                            <div className="user-image rtl">
                              <OverlayTrigger
                                placement={
                                  localStorage.getItem("language") === "he"
                                    ? "left"
                                    : "right"
                                }
                                delay={{ show: 250, hide: 400 }}
                                overlay={AccountTooltip}
                              >
                                <div onClick={() => handleShowPopup()}>
                                  <img src={profileImage} alt="profile_image" />
                                </div>
                              </OverlayTrigger>
                            </div>
                          </div>
                        ) : (
                          <div className="account-box">
                            <div className="user-image">
                              <OverlayTrigger
                                placement={
                                  localStorage.getItem("language") === "he"
                                    ? "left"
                                    : "right"
                                }
                                delay={{ show: 250, hide: 400 }}
                                overlay={AccountTooltip}
                              >
                                <div onClick={() => handleShowPopup()}>
                                  <img src={profileImage} alt="profile_image" />
                                </div>
                              </OverlayTrigger>
                            </div>
                            {localStorage.getItem("role") === "admin" ? (
                              <div className="user-account">
                                <img src={userIcon} alt="userIcon" />
                                <h6>{translate("Supervisor Account")}</h6>
                                <img src={chevronRight} alt="chevronRight" />
                              </div>
                            ) : (
                              ""
                            )}
                          </div>
                        )}

                        {showConfiguration && (
                          <div
                            onClick={() =>
                              dispatch(handleChangeSidebar(!showSidebar))
                            }
                          >
                            <div
                              className={
                                (localStorage.getItem("language") === "he"
                                  ? "rtl-back-arrow"
                                  : "back-arrow") + " bottom-back"
                              }
                            >
                              <img
                                src={backArrow}
                                alt="backArrowIcon"
                                className={showSidebar ? "" : "open-arrow"}
                              />
                            </div>
                          </div>
                        )}

                        {/***
                         *
                         *
                         *
                         * Start:: Popup on Profile button Click on left most sidebar bottom
                         *
                         *
                         *  */}

                        {showUserDetail && (
                          <div
                            className={
                              localStorage.getItem("language") === "he"
                                ? "user-detail rtl"
                                : "user-detail"
                            }
                          >
                            <div className="user-detail-box-top">
                              <div className="user-image-detail">
                                <img src={profileImage} alt="" />
                              </div>
                              <div className="user-detail-txt">
                                <p>{localStorage.getItem("email")}</p>
                                <h5>
                                  {/* <div>
                                    {localStorage.getItem("first_name")}{" "}
                                    {localStorage.getItem("last_name")}
                                  </div> */}
                                  <div className="user-admin">
                                    <p>{localStorage.getItem("userrole")}</p>
                                  </div>
                                </h5>
                              </div>
                            </div>
                            <div className="user-menu-top">
                              <ul>
                                <li>
                                  <div
                                    className={
                                      location.pathname.includes("/myprofile")
                                        ? "active"
                                        : ""
                                    }
                                    onClick={() => navigate("/myprofile")}
                                    style={{ cursor: "pointer" }}
                                  >
                                    {translate("My Profile")}
                                  </div>
                                </li>
                                <li>
                                  <div
                                    className={
                                      location.pathname.includes(
                                        "/generalSettings"
                                      )
                                        ? "active"
                                        : ""
                                    }
                                    onClick={() => navigate("/generalSettings")}
                                    style={{ cursor: "pointer" }}
                                  >
                                    {translate("General Settings")}
                                  </div>
                                </li>
                                <li style={{ position: "relative" }}>
                                  <div
                                    style={{
                                      display: "flex",
                                      justifyContent: "space-between",
                                      cursor: "pointer",
                                    }}
                                    onClick={() => {
                                      setLanguagesPopup(!showLanguagePopup);
                                    }}
                                  >
                                    {translate("Language Selection")}
                                    <img
                                      src={rightSideCaret}
                                      alt="settingIcon"
                                      style={{
                                        transform:
                                          localStorage.getItem("language") ===
                                          "he"
                                            ? "rotate(180deg)"
                                            : "",
                                      }}
                                    />
                                  </div>
                                  {showLanguagePopup && (
                                    <div
                                      style={{
                                        backgroundColor: "white",
                                        position: "absolute",
                                        left:
                                          localStorage.getItem("language") ===
                                          "he"
                                            ? undefined
                                            : "100%",
                                        right:
                                          localStorage.getItem("language") ===
                                          "he"
                                            ? "100%"
                                            : undefined,

                                        top: 0,
                                        display: "block",
                                        width: "136px",
                                        padding: "0px",
                                        margin: "0px",
                                      }}
                                    >
                                      <ul style={{ listStyle: "none" }}>
                                        <li style={{ cursor: "pointer" }}>
                                          <div
                                            onClick={async () => {
toast.info("Switching language")
                                            
                                              dispatch(
                                                postLanguage(
                                                  {
                                                    user_id: AuthData?.user_id,
                                                    default_language: "Hebrew",
                                                  },
                                                  () => {
                                                    localStorage.setItem(
                                                      "language",
                                                      "he"
                                                    );
                                                    changeLanguage('he')
                                                    window.location.reload();
                                                   
                                                  }
                                                )
                                              );
                                            }}
                                          >
                                            {translate("Hebrew")}
                                          </div>
                                        </li>
                                        <li style={{ cursor: "pointer" }}>
                                          <div
                                            onClick={async () => {
                                            
toast.info("Switching language")
                                              dispatch(
                                                postLanguage(
                                                  {
                                                    user_id: AuthData?.user_id,
                                                    default_language: "English",
                                                  },
                                                  () => {
                                                    localStorage.setItem(
                                                      "language",
                                                      "en"
                                                    );
                                                    changeLanguage('en')
                                                    window.location.reload();
                                                    
                                                  }
                                                )
                                              );
                                            }}
                                          >
                                            English
                                          </div>
                                        </li>
                                        {/* <li><div>Espanol</div></li> */}
                                      </ul>
                                    </div>
                                  )}
                                </li>
                              </ul>
                            </div>
                            <div className="user-menu-bottom">
                              <ul>
                                {localStorage.getItem("role") === "admin" && (
                                  <li>
                                    <div
                                      className={
                                        location.pathname.includes(
                                          "/admin/setup"
                                        )
                                          ? "active"
                                          : ""
                                      }
                                      onClick={() => navigate("/admin/setup")}
                                      style={{ cursor: "pointer" }}
                                    >
                                      {translate("Admin Dashboard")}{" "}
                                    </div>
                                  </li>
                                )}
                                <li>
                                  <div
                                    onClick={handleAdminDash}
                                    style={{ cursor: "pointer" }}
                                  >
                                    {translate("Admin Dashboard")}
                                  </div>
                                  <div
                                    onClick={handleLogout}
                                    style={{ cursor: "pointer" }}
                                  >
                                    {translate("Sign Out")}
                                  </div>
                                </li>
                              </ul>
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      ""
                    )}

                    {path !== "/" &&
                    path !== "/register" &&
                    path !== "/users" &&
                    path !== "/roles" &&
                    path !== "/myprofile" &&
                    path !== "/generalSettings" &&
                    !path.includes("/admin") &&
                    path !== "/admin/general" &&
                    path !== "/driver-dashboard" &&
                    path !== "/customers" &&
                    path !== "/customertypes" &&
                    path.indexOf("userdetail") === -1 ? (
                      <div>
                        {path !== "/contracts" &&
                           (
                            <div className="sidebar-view">
                              <div
                                className="sidebar-view-page-title"
                                style={getLanguageBasedAlignmentTable()}
                              >
                                <h6
                                  style={{
                                    textAlign:
                                      localStorage.getItem("language") === "he"
                                        ? "right"
                                        : "left",
                                  }}
                                >
                                  {translate("Configuration")}
                                </h6>
                              </div>
                              <div className="sidebar-view-sub-menu">
                                {localStorage.getItem("role") === "admin" && (
                                  <p
                                    style={{
                                      textAlign:
                                        localStorage.getItem("language") ===
                                        "he"
                                          ? "right"
                                          : "left",
                                    }}
                                  >
                                    {translate("Fleet & Customers Management")}
                                  </p>
                                )}
                                <div
                                  className={`subMenu-List ${
                                    localStorage.getItem("language") === "he"
                                      ? "rtl"
                                      : ""
                                  }`}
                                >
                                  <Accordion
                                    defaultActiveKey={getDefaultActiveKey(
                                      "MANAGEMENT"
                                    )}
                                  >
                                    {/* iubuyi */}

 <Accordion.Item eventKey="0">
                                   {(CheckIsItAccessible("view", "city") || CheckIsItAccessible("view", "zone") || CheckIsItAccessible("view", "location") || CheckIsItAccessible("view", "region") || CheckIsItAccessible("view", "site")) && <Accordion.Header>
                                      <img src={listicon5} alt="" />
                                      <Nav.Link
                                        className={
                                          path === "/location" ||
                                          path === "/zones"
                                            ? "active"
                                            : ""
                                        }
                                      >
                                        {translate("Places")}
                                      </Nav.Link>
                                    </Accordion.Header>}
                                    <Accordion.Body>
                                      <Nav className="">
                                        {CheckIsItAccessible("view", "city") ? (
                                          <Nav.Link
                                            onClick={() => navigate("/cities")}
                                            className={
                                              path === "/cities" ? "active" : ""
                                            }
                                          >
                                          
                                              <li
                                                style={{
                                                  listStyleType: "disc",
                                                }}
                                              >
                                                {translate("Cities")}
                                              </li>
                                            </Nav.Link>
                                          ) : (
                                            ""
                                          )}
                                          {CheckIsItAccessible(
                                            "view",
                                            "zone"
                                          ) ? (
                                            <Nav.Link
                                              onClick={() =>
                                                // (window.location.href = "zones")
                                                navigate("/zones")
                                              }
                                              className={
                                                path === "/zones"
                                                  ? "active"
                                                  : ""
                                              }
                                            >
                                              <li
                                                style={{
                                                  listStyleType: "disc",
                                                }}
                                              >
                                                {translate("Zones")}
                                              </li>
                                            </Nav.Link>
                                          ) : (
                                            ""
                                          )}
                                          {CheckIsItAccessible(
                                            "view",
                                            "zonetype"
                                          ) ? (
                                            <Nav.Link
                                              onClick={() =>
                                                navigate("/zonetypes")
                                              }
                                              className={
                                                path === "/zonetypes"
                                                  ? "active"
                                                  : ""
                                              }
                                            >
                                              <li
                                                style={{
                                                  listStyleType: "disc",
                                                }}
                                              >
                                                {translate("Zone Types")}
                                              </li>
                                            </Nav.Link>
                                          ) : (
                                            ""
                                          )}
                                          {/* {CheckIsItAccessible(
                                          "view",
                                          "zonegroup"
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
                                            <li
                                              style={{ listStyleType: "disc" }}
                                            >
                                              {translate("Zones Groups")}{" "}
                                            </li>
                                          </Nav.Link>
                                        ) : (
                                          ""
                                        )} */}
                                          {CheckIsItAccessible(
                                            "view",
                                            "region"
                                          ) ? (
                                            <Nav.Link
                                              onClick={() =>
                                                navigate("/region")
                                              }
                                              className={
                                                path === "/region"
                                                  ? "active"
                                                  : ""
                                              }
                                            >
                                              <li
                                                style={{
                                                  listStyleType: "disc",
                                                }}
                                              >
                                                {translate("Region")}
                                              </li>
                                            </Nav.Link>
                                          ) : (
                                            ""
                                          )}
                                          {CheckIsItAccessible(
                                            "view",
                                            "region"
                                          ) ? (
                                            <Nav.Link
                                              onClick={() =>
                                                navigate("/regiontypes")
                                              }
                                              className={
                                                path === "/regiontypes"
                                                  ? "active"
                                                  : ""
                                              }
                                            >
                                              <li
                                                style={{
                                                  listStyleType: "disc",
                                                }}
                                              >
                                                {translate("Region Types")}
                                              </li>
                                            </Nav.Link>
                                          ) : (
                                            ""
                                          )}
                                          {CheckIsItAccessible(
                                            "view",
                                            "site"
                                          ) ? (
                                            <Nav.Link
                                              onClick={() =>
                                                // (window.location.href = "zones")
                                                navigate("/sites")
                                              }
                                              className={
                                                path === "/sites"
                                                  ? "active"
                                                  : ""
                                              }
                                            >
                                              <li
                                                style={{
                                                  listStyleType: "disc",
                                                }}
                                              >
                                                {translate("Sites")}
                                              </li>
                                            </Nav.Link>
                                          ) : (
                                            ""
                                          )}
                                          {CheckIsItAccessible(
                                            "view",
                                            "site"
                                          ) ? (
                                            <Nav.Link
                                              onClick={() =>
                                                // (window.location.href = "zones")
                                                navigate("/sitestypes")
                                              }
                                              className={
                                                path === "/sitestypes"
                                                  ? "active"
                                                  : ""
                                              }
                                            >
                                              <li
                                                style={{
                                                  listStyleType: "disc",
                                                }}
                                              >
                                                {translate("Sites Types")}
                                              </li>
                                            </Nav.Link>
                                          ) : (
                                            ""
                                          )}

                                          {CheckIsItAccessible(
                                            "view",
                                            "location"
                                          ) ? (
                                            <Nav.Link
                                              onClick={() =>
                                                navigate("/location")
                                              }
                                              className={
                                                path === "/location"
                                                  ? "active"
                                                  : ""
                                              }
                                            >
                                              <li
                                                style={{
                                                  listStyleType: "disc",
                                                }}
                                              >
                                                {translate("Location")}{" "}
                                              </li>
                                            </Nav.Link>
                                          ) : (
                                            ""
                                          )}
                                          {CheckIsItAccessible(
                                            "view",
                                            "locationtype"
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
                                              <li
                                                style={{
                                                  listStyleType: "disc",
                                                }}
                                              >
                                                {translate("Location Types")}{" "}
                                              </li>
                                            </Nav.Link>
                                          ) : (
                                            ""
                                          )}
                                          {/* {CheckIsItAccessible(
                                          "view",
                                          "locationgroup"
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
                                            <li
                                              style={{ listStyleType: "disc" }}
                                            >
                                              {translate("Location Groups")}
                                            </li>
                                          </Nav.Link>
                                        ) : (
                                          ""
                                        )} */}
                                        </Nav>
                                      </Accordion.Body>
                                    </Accordion.Item>
                                    {CheckIsItAccessible("view", "vehicle") ||
                                    CheckIsItAccessible(
                                      "view",
                                      "vehiclegroup"
                                    ) ||
                                    CheckIsItAccessible("view", "driver") ? (
                                      <Accordion.Item eventKey="2">
                                        <Accordion.Header>
                                          <img src={listicon7} alt="" />
                                          {translate("Fleet")}
                                        </Accordion.Header>
                                        <Accordion.Body>
                                          <Nav className="">
                                            {CheckIsItAccessible(
                                              "view",
                                              "vehicle"
                                            ) ? (
                                              <Nav.Link
                                                onClick={() =>
                                                  navigate("/vehicles")
                                                }
                                                className={
                                                  path === "/vehicles"
                                                    ? "active"
                                                    : ""
                                                }
                                              >
                                                {translate("Vehicles")}
                                              </Nav.Link>
                                            ) : (
                                              ""
                                            )}
                                            <Nav.Link
                                              onClick={() =>
                                                navigate("/vehiclesTypes")
                                              }
                                              className={
                                                path === "/vehiclesTypes"
                                                  ? "active"
                                                  : ""
                                              }
                                            >
                                              <li>
                                                {translate("Vehicles Types")}{" "}
                                              </li>
                                            </Nav.Link>
                                            {CheckIsItAccessible(
                                              "view",
                                              "vehiclegroup"
                                            ) ? (
                                              <Nav.Link
                                                onClick={() =>
                                                  navigate("/vehicleGroups")
                                                }
                                                className={
                                                  path === "/vehicleGroups"
                                                    ? "active"
                                                    : ""
                                                }
                                              >
                                                {translate("Vehicle Groups")}
                                              </Nav.Link>
                                            ) : (
                                              ""
                                            )}
                                            {CheckIsItAccessible(
                                              "view",
                                              "driver"
                                            ) ? (
                                              <Nav.Link
                                                onClick={() =>
                                                  navigate("/drivers")
                                                }
                                                className={
                                                  path === "/drivers"
                                                    ? "active"
                                                    : ""
                                                }
                                              >
                                                {translate("Drivers")}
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
                                    {(CheckIsItAccessible(
                                      "view",
                                      "container"
                                    ) ||
                                      CheckIsItAccessible(
                                        "view",
                                        "containergroup"
                                      ) ||
                                      CheckIsItAccessible(
                                        "view",
                                        "containertype"
                                      )) && (
                                      <Accordion.Item eventKey="3">
                                        <Accordion.Header>
                                          <img
                                            src={listicon15}
                                            style={{ height: "14px" }}
                                            alt=""
                                          />
                                          {translate("Containers")}
                                        </Accordion.Header>
                                        <Accordion.Body>
                                          <Nav className="">
                                            {CheckIsItAccessible(
                                              "view",
                                              "container"
                                            ) && (
                                              <Nav.Link
                                                onClick={() =>
                                                  navigate("/container")
                                                }
                                                className={
                                                  path === "/container"
                                                    ? "active"
                                                    : ""
                                                }
                                              >
                                                {translate("Containers_1")}{" "}
                                              </Nav.Link>
                                            )}
                                            {CheckIsItAccessible(
                                              "view",
                                              "containertype"
                                            ) && (
                                              <Nav.Link
                                                onClick={() =>
                                                  navigate("/containerType")
                                                }
                                                className={
                                                  path === "/containerType"
                                                    ? "active"
                                                    : ""
                                                }
                                              >
                                                {translate("Container Types")}{" "}
                                              </Nav.Link>
                                            )}
                                            {CheckIsItAccessible(
                                              "view",
                                              "containergroup"
                                            ) && (
                                              <Nav.Link
                                                onClick={() =>
                                                  navigate("/containerGroup")
                                                }
                                                className={
                                                  path === "/containerGroup"
                                                    ? "active"
                                                    : ""
                                                }
                                              >
                                                {translate("Container Groups")}{" "}
                                              </Nav.Link>
                                            )}
                                          </Nav>
                                        </Accordion.Body>
                                      </Accordion.Item>
                                    )}
                                  </Accordion>
                                </div>
                                {(CheckIsItAccessible("view", "object") ||
                                  CheckIsItAccessible("view", "city")) &&
                                localStorage.getItem("role") === "admin" ? (
                                  <p
                                    style={{
                                      textAlign:
                                        localStorage.getItem("language") ===
                                        "he"
                                          ? "right"
                                          : "left",
                                    }}
                                  >
                                    {" "}
                                    {translate("Setting & Configuration")}
                                  </p>
                                ) : (
                                  ""
                                )}
                                <div className="subMenu-List">
                                  <Accordion
                                    defaultActiveKey={getDefaultActiveKey(
                                      "OBJECTS"
                                    )}
                                  >
                                    {/* {localStorage.getItem("role") === "admin" &&
                                      (CheckIsItAccessible("menu", "object") ||
                                        CheckIsItAccessible(
                                          "menu",
                                          "object_property"
                                        ) ||
                                        CheckIsItAccessible(
                                          "menu",
                                          "object_type"
                                        )) ? (
                                      <Accordion.Item eventKey="0">
                                        <Accordion.Header
                                          onClick={() => navigate("/objects")}
                                          className={
                                            path === "/objects" ? "active" : ""
                                          }
                                        >
                                          <img src={listicon8} alt="" /> Objects
                                        </Accordion.Header>
                                        <Accordion.Body>
                                          <Nav className="">
                                            {CheckIsItAccessible(
                                              "menu",
                                              "object"
                                            ) ? (
                                              <Nav.Link
                                                onClick={() =>
                                                  navigate("/objects")
                                                }
                                                className={
                                                  path === "/objects"
                                                    ? "active"
                                                    : ""
                                                }
                                              >
                                                Objects
                                              </Nav.Link>
                                            ) : (
                                              ""
                                            )}
                                            {CheckIsItAccessible(
                                              "menu",
                                              "object_property"
                                            ) ? (
                                              <Nav.Link
                                                onClick={() =>
                                                  navigate("/object/properties")
                                                }
                                                className={
                                                  path === "/object/properties"
                                                    ? "active"
                                                    : ""
                                                }
                                              >
                                                Objects Properties
                                              </Nav.Link>
                                            ) : (
                                              ""
                                            )}
                                            {CheckIsItAccessible(
                                              "menu",
                                              "object_type"
                                            ) ? (
                                              <Nav.Link
                                                onClick={() =>
                                                  navigate("/object/types")
                                                }
                                                className={
                                                  path === "/object/types"
                                                    ? "active"
                                                    : ""
                                                }
                                              >
                                                Objects Types
                                              </Nav.Link>
                                            ) : (
                                              ""
                                            )}
                                          </Nav>
                                        </Accordion.Body>
                                      </Accordion.Item>
                                    ) : (
                                      ""
                                    )} */}
                                  </Accordion>
                                </div>
                              </div>
                            </div>
                          )}
                      </div>
                    ) : path === "/users" ||
                      path === "/roles" ||
                      (path.indexOf("userdetail") !== -1 &&
                        path !== "/driver-dashboard" &&
                        path !== "/customertypes") ? (
                      <div
                        className="sidebar-view"
                        style={getLanguageBasedAlignmentTable()}
                      >
                        <div
                          className="sidebar-view-page-title"
                          style={getLanguageBasedAlignmentTable()}
                        >
                          <h6>{translate("Users Management")}</h6>
                        </div>
                        <div className="sidebar-view-sub-menu">
                          <div className="subMenu-List">
                            <Accordion defaultActiveKey="1">
                              <Accordion.Item eventKey="1">
                                <Accordion.Header>
                                  {/* <TiGroup /> */}
                                  <img src={listicon6} alt="" />
                                  <Nav.Link>
                                    {translate("Users & Roles")}
                                  </Nav.Link>
                                </Accordion.Header>
                                <Accordion.Body>
                                  <Nav className="">
                                    <Nav.Link
                                      onClick={() => navigate("/users")}
                                      className={
                                        path === "/users" ? "active" : ""
                                      }
                                    >
                                      {translate("User List")}
                                    </Nav.Link>
                                  </Nav>
                                  {CheckIsItAccessible("view", "role") && (
                                    <Nav className="">
                                      <Nav.Link
                                        onClick={() => navigate("/roles")}
                                        className={
                                          path === "/roles" ? "active" : ""
                                        }
                                      >
                                        {translate("Roles List")}
                                      </Nav.Link>
                                    </Nav>
                                  )}
                                </Accordion.Body>
                              </Accordion.Item>
                            </Accordion>
                          </div>
                        </div>
                      </div>
                    ) : path === "/driver-dashboard" ? (
                      <>
                        <div
                          className="sidebar-view"
                          style={{
                            ...getLanguageBasedAlignmentTable(),
                            padding: "9px 15px",
                          }}
                        >
                          <div className="sidebar-view-page-title">
                            <Box
                              width={"100%"}
                              p={2}
                              borderRadius={"6px"}
                              sx={{
                                background: (theme) => theme.palette.grey2.main,
                              }}
                            >
                              <Typography variant="body2">
                                Workplan A
                              </Typography>
                            </Box>
                            <Box p={"10px 0"}>
                              <Typography
                                fontSize={"small"}
                                textTransform={"uppercase"}
                                variant="body2"
                              >
                                today workplan | 5 STOPS
                              </Typography>
                            </Box>
                            {navigateState === false &&
                              isEmpty(selectedContainer) && (
                                <MuiButton
                                  color={"success"}
                                  variant={"contained"}
                                  sx={{ borderRadius: "40px" }}
                                  disabled={navigateState}
                                  onClick={() => {
                                    dispatch(
                                      updateDriverContainerStart({
                                        navigate: true,
                                      })
                                    );
                                  }}
                                  endIcon={
                                    <img src={NavigateLogo} alt={"nav"} />
                                  }
                                >
                                  {translate("Navigate")}{" "}
                                </MuiButton>
                              )}
                            <Box
                              mt={"20px"}
                              display={"flex"}
                              flexDirection={"column"}
                              gap={"5px"}
                            >
                              {selectedContainer ? (
                                <SelectedRoutePoint
                                  selectedContainer={selectedContainer}
                                />
                              ) : (
                                containerList.map((container, index) => (
                                  <RoutePoint
                                    container={container}
                                    num={index + 1}
                                  />
                                ))
                              )}
                            </Box>
                          </div>
                        </div>
                      </>
                    ) : (
                      ""
                    )}
                    {(path === "/customers" || path === "/customertypes") && (
                      <div className="sidebar-view">
                        <div
                          className="sidebar-view-page-title"
                          style={getLanguageBasedAlignmentTable()}
                        >
                          <h6
                            style={{
                              textAlign:
                                localStorage.getItem("language") === "he"
                                  ? "right"
                                  : "left",
                            }}
                          >
                            {translate("Configuration")}
                          </h6>
                        </div>
                        <div className="sidebar-view-sub-menu">
                          {localStorage.getItem("role") === "admin" && (
                            <p
                              style={{
                                textAlign:
                                  localStorage.getItem("language") === "he"
                                    ? "right"
                                    : "left",
                              }}
                            >
                              {translate("Fleet & Customers Management")}
                            </p>
                          )}
                          <div
                            className={`subMenu-List ${
                              localStorage.getItem("language") === "he"
                                ? "rtl"
                                : ""
                            }`}
                          >
                            <Accordion
                              defaultActiveKey={getDefaultActiveKey(
                                "MANAGEMENT"
                              )}
                            >
                              {
                                <Accordion.Item eventKey="1">
                                  <Accordion.Header>
                                    <img src={listicon6} alt="" />
                                    <Nav.Link
                                      className={
                                        path === "/customers" ? "active" : ""
                                      }
                                    >
                                      {translate("Customers")}
                                    </Nav.Link>
                                  </Accordion.Header>
                                  <Accordion.Body>
                                    {CheckIsItAccessible("view", "customer") ? (
                                      <Nav className="">
                                        <Nav.Link
                                          onClick={() => navigate("/customers")}
                                          className={
                                            path === "/customers"
                                              ? "active"
                                              : ""
                                          }
                                        >
                                          {translate("Customers_List")}
                                        </Nav.Link>
                                      </Nav>
                                    ) : (
                                      ""
                                    )}
                                    {CheckIsItAccessible(
                                      "view",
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
                                          {translate("Customers Type")}
                                        </Nav.Link>
                                      </Nav>
                                    ) : (
                                      ""
                                    )}
                                  </Accordion.Body>
                                </Accordion.Item>
                              }
                            </Accordion>
                          </div>
                          {(CheckIsItAccessible("view", "object") ||
                            CheckIsItAccessible("view", "city")) &&
                          localStorage.getItem("role") === "admin" ? (
                            <p
                              style={{
                                textAlign:
                                  localStorage.getItem("language") === "he"
                                    ? "right"
                                    : "left",
                              }}
                            >
                              {" "}
                              {translate("Setting & Configuration")}
                            </p>
                          ) : (
                            ""
                          )}
                        </div>
                      </div>
                    )}
                    {(path === "/myprofile" || path === "/generalSettings") && (
                      <>
                        <div
                          className="sidebar-view"
                          style={getLanguageBasedAlignmentTable()}
                        >
                          <div className="sidebar-view-page-title">
                            <h6>{translate("User Account")}</h6>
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
                                      <img
                                        src={accountcircle}
                                        alt="accountcircle"
                                      />
                                      {translate("My profile")}{" "}
                                    </Nav.Link>
                                    <Nav.Link
                                      onClick={() =>
                                        navigate("/generalSettings")
                                      }
                                      className={
                                        path === "/generalSettings"
                                          ? "active"
                                          : ""
                                      }
                                    >
                                      <img src={setting} alt="settingIcon" />
                                      {translate("General Settings")}
                                    </Nav.Link>
                                  </Nav>
                                </Accordion.Item>
                              </Accordion>
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                    {false && (
                      <>
                        <div
                          className="sidebar-view"
                          style={getLanguageBasedAlignmentTable()}
                        >
                          <div className="sidebar-view-page-title">
                            <h6>{translate("Admin Dashboard")}</h6>
                          </div>
                          <div className="sidebar-view-sub-menu">
                            <div
                              className="subMenu-List"
                              style={{ padding: "0 0 0 36px " }}
                            >
                              <Accordion
                                defaultActiveKey={getDefaultActiveKey(
                                  "MANAGEMENT"
                                )}
                              >
                                {
                                  <Accordion.Item eventKey="1">
                                    <Accordion.Header
                                      onClick={() => navigate("/admin/setup")}
                                    >
                                      <img
                                        src={basic_setup}
                                        alt="basic_setup"
                                      />
                                      {translate("Basic Setup")}
                                    </Accordion.Header>
                                    <Accordion.Body>
                                      <Nav
                                        className=""
                                        style={{ textAlign: "left" }}
                                      >
                                        <Nav.Link
                                          onClick={() => navigate("/admin/sla")}
                                          className={
                                            path === "/admin/sla"
                                              ? "active"
                                              : ""
                                          }
                                        >
                                          {translate("SLAs")} {"(3)"}
                                        </Nav.Link>

                                        <Nav.Link
                                          onClick={() =>
                                            navigate("/admin/contract/list")
                                          }
                                          className={
                                            path === "/admin/contract/list"
                                              ? "active"
                                              : ""
                                          }
                                        >
                                          {translate("Contracts")} {"(3)"}
                                        </Nav.Link>

                                        <Nav.Link
                                          onClick={() =>
                                            navigate("/admin/customfields")
                                          }
                                          className={
                                            path === "/admin/customfields"
                                              ? "active"
                                              : ""
                                          }
                                        >
                                          {translate("Custom Fields")}{" "}
                                        </Nav.Link>

                                        <Nav.Link
                                          onClick={() =>
                                            navigate("/admin/contract")
                                          }
                                          className={
                                            path === "/admin/contract"
                                              ? "active"
                                              : ""
                                          }
                                        >
                                          {translate("Contract Rates")}{" "}
                                        </Nav.Link>
                                        <Nav.Link
                                          onClick={() =>
                                            navigate("/admin/customers")
                                          }
                                          className={
                                            path === "/admin/customers"
                                              ? "active"
                                              : ""
                                          }
                                        >
                                          {translate("Customers")}{" "}
                                        </Nav.Link>
                                      </Nav>
                                    </Accordion.Body>
                                  </Accordion.Item>
                                }
                                {
                                  <Accordion.Item eventKey="2">
                                    <Accordion.Header
                                      onClick={() => navigate("/admin/general")}
                                    >
                                      <img src={tune} alt="tune" />
                                      {translate("General")}
                                    </Accordion.Header>
                                    <Accordion.Body>
                                      <Nav
                                        className=""
                                        style={{ textAlign: "left" }}
                                      >
                                        <Nav.Link
                                          onClick={() =>
                                            navigate("/admin/white")
                                          }
                                          className={
                                            path === "/admin/white"
                                              ? "active"
                                              : ""
                                          }
                                        >
                                          {translate("White label")} {""}
                                        </Nav.Link>

                                        <Nav.Link
                                          onClick={() =>
                                            navigate("/admin/roles")
                                          }
                                          className={
                                            path === "/admin/roles"
                                              ? "active"
                                              : ""
                                          }
                                        >
                                          {translate("Roles")} {""}
                                        </Nav.Link>

                                        <Nav.Link
                                          onClick={() =>
                                            navigate("/admin/subscription")
                                          }
                                          className={
                                            path === "/admin/subscription"
                                              ? "active"
                                              : ""
                                          }
                                        >
                                          {translate("Subscription")}{" "}
                                        </Nav.Link>
                                      </Nav>
                                    </Accordion.Body>
                                  </Accordion.Item>
                                }
                              </Accordion>
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </Offcanvas.Body>
              </Offcanvas>
            ) : (
              ""
            )}
          </div>
        </div>
      </Container>
    </>
  );
};

export default SideBar;
