import React, { useEffect } from "react";

import {
  Button,
  Nav,
  Dropdown,
  OverlayTrigger,
  Tooltip,
  Form,
} from "react-bootstrap";
import infoIcon from "../../assets/images/info.svg";
import addIcon from "../../../src/assets/images/add.svg";
import navigationBar from "../../../src/assets/images/global-navigation-bar.svg";
import { logout } from "../../Redux/Action/authAction";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { translate } from "../../helpers/common";

const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { LoginError, isLoggedIn } = useSelector((state) => state.userReducer);
  let windowsFullPath = window.location.pathname;
  String.prototype.count = function (s1) {
    return (
      (this.length - this.replace(new RegExp(s1, "g"), "").length) / s1.length
    );
  };
  const PlacesArray = [
    translate("Location"),
    translate("Location_Type"),
    translate("Location_Group"),
    translate("zones"),
    translate("Zone_Type"),
    translate("Zone_Group"),
  ];
  const CustomersArray = [translate("Customer"), translate("Customer_Types")];
  const FleetsArray = [
    translate("Vehicles"),
    translate("Vehicle_Group"),
    translate("Driver"),
  ];
  const ObjectsArray = ["Objects", "Object"];
  const CitiesArray = [translate("Cities")];
  const UsersArray = ["Users", "Roles"];
  const containersArray = [
    translate("Container"),
    translate("Container_Type"),
    translate("Container_Group"),
  ];
  const AdminDashArray = ["Admin"];

  const countSlashes = windowsFullPath.count("/");
  if (countSlashes > 1) {
    const delimiter = "/";
    windowsFullPath = windowsFullPath.trim();
    const sepratedStr = windowsFullPath.split(delimiter);
    windowsFullPath = "/" + sepratedStr[1];
  }

  let searchPath = windowsFullPath.replace(/[\/\\]/g, "");
  let placesType =
    searchPath.charAt(0).toUpperCase() + searchPath.substr(1).toLowerCase();
  let FirstheaderButton = {};
  let SecondheaderButton = {};
  if (window.location.pathname === "/zones") {
    placesType = translate("Zones List");
    FirstheaderButton = { title: "Zone_Types", url: "/zonetypes" };
    SecondheaderButton = { title: "Zone_Groups", url: "/zonegroups" };
  }

  if (window.location.pathname === "/container") {
    placesType = translate("Container");
    FirstheaderButton = { title: "Container", url: "/container" };
  }

  if (window.location.pathname === "/containerType") {
    placesType = translate("Container_Type");
    FirstheaderButton = { title: "Container_Type", url: "/containerType" };
  }

  if (window.location.pathname === "/containerGroup") {
    placesType = translate("Container_Group");
    FirstheaderButton = { title: "Container_Group", url: "/containerGroup" };
  }

  if (window.location.pathname === "/location") {
    placesType = translate("Location List");
    FirstheaderButton = { title: "Location_Types", url: "/locationtypes" };
    SecondheaderButton = {
      title: "Location_Groups",
      url: "/locationtypegroup",
    };
  }
  if (window.location.pathname === "/locationtypes") {
    placesType = translate("Location Type List");
    FirstheaderButton = { title: "Location", url: "/location" };
    SecondheaderButton = {
      title: "Location_Groups",
      url: "/locationtypegroup",
    };
  }
  if (window.location.pathname === "/locationtypegroup") {
    placesType = translate("Location_Group");
    FirstheaderButton = { title: "Location", url: "/location" };
    SecondheaderButton = {
      title: "Location_Types",
      url: "/locationtypes",
    };
  }
  if (window.location.pathname === "/zonetypes") {
    placesType = translate("Zone Type List");
    FirstheaderButton = { title: "Zones", url: "/zones" };
    SecondheaderButton = { title: "Zone_Groups", url: "/zonegroups" };
  }
  if (window.location.pathname === "/zonegroups") {
    placesType = translate("Zone_Group");
    FirstheaderButton = { title: "Zones", url: "/zones" };
    SecondheaderButton = { title: "Zone_Types", url: "/zonetypes" };
  }
  if (window.location.pathname === "/customers") {
    placesType = translate("Customer");
    // FirstheaderButton = { title: "Customers", url: "/customers" };
    FirstheaderButton = { title: "Customer_Types", url: "/customertypes" };
  }
  if (window.location.pathname === "/customertypes") {
    placesType = translate("Customer_Types");
    FirstheaderButton = { title: "Customers", url: "/customers" };
    // SecondheaderButton = { title: "Customer Types", url: "/customertypes" };
  }
  if (window.location.pathname === "/cities") {
    placesType = translate("Cities");
    FirstheaderButton = { title: "Cities", url: "/cities" };
  }
  if (window.location.pathname === "/vehicles") {
    placesType = translate("Vehicles");
    FirstheaderButton = {
      title: "Vehicles",
      url: "/vehicles",
    };
  }
  if (window.location.pathname === "/vehicleGroups") {
    placesType = translate("Vehicle_Group");
    FirstheaderButton = { title: "Vehicles", url: "/vehicleGroups" };
  }

  if (window.location.pathname === "/drivers") {
    placesType = translate("Driver");
    FirstheaderButton = { title: translate("Driver"), url: "/drivers" };
  }
  if (window.location.pathname === "/sitestypes") {
    placesType = translate("Site Type List");
  }
  if (window.location.pathname === "/sites") {
    placesType = translate("Site List");
  }
  if (window.location.pathname === "/regiontypes") {
    placesType = translate("Region Type List");
  }
  if (window.location.pathname === "/region") {
    placesType = translate("Region List");
  }
  if (window.location.pathname === "/users") {
    placesType = translate("Users List");
  }

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  // useEffect(() => {
  //   if (!isLoggedIn) {
  //     navigate("/");
  //   }
  // }, [isLoggedIn]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token || token === null) {
      navigate("/");
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const renderTooltip = (props) => (
    <Tooltip id="button-tooltip" {...props}>
      Simple tooltip
    </Tooltip>
  );

  const { totalCount } = useSelector((state) => state.containerReducer);
  return (
    <>
      <div className="dashboard-top-header">
        <div className="header-left-items">
          <div className="header-page-location">
            <Button
              variant=""
              className="d-lg-none navigation-btn"
              onClick={(e) =>
                document.querySelector("#sidebar-resp-btn").click()
              }
            >
              <img src={navigationBar} alt="" />
            </Button>
            <div>
              <h3>
                {translate(placesType)}{" "}
                {window.location.pathname !== "/users" && window.location.pathname !== "/region" && window.location.pathname !== "/regiontypes" && window.location.pathname !== "/sites" && window.location.pathname !== "/sitestypes" && window.location.pathname !== "/zonetypes" && window.location.pathname !== "/zones" && window.location.pathname !== "/locationtypes" && window.location.pathname !== "/location" && window.location.pathname !== "/myprofile" && translate("List")}
                <OverlayTrigger
                  placement="right"
                  delay={{ show: 250, hide: 400 }}
                  overlay={renderTooltip}
                >
                  <img className="info-icon" src={infoIcon} alt="" />
                </OverlayTrigger>
              </h3>

              <ul className="header-pagination">
                {window.location.pathname != "/myprofile" &&
                  window.location.pathname != "/generalSettings" ? (
                  <>
                    {placesType !== "Dashboard" && placesType !== "Reports" && (
                      <li>
                        <Nav.Link>
                          {ObjectsArray.indexOf(placesType) !== -1 ||
                            CitiesArray.indexOf(placesType) !== -1
                            ? translate("Objects_&_Fields_Properties")
                            : UsersArray.indexOf(placesType) !== -1
                              ? translate("Users_Management")
                              : AdminDashArray.indexOf(placesType) !== -1
                                ? translate("Admin_Dashboard")
                                : translate("Fleet_&_Customers_Management")}
                        </Nav.Link>
                      </li>
                    )}
                    {CitiesArray.indexOf(placesType) === -1 &&
                      ObjectsArray.indexOf(placesType) === -1 &&
                      UsersArray.indexOf(placesType) === -1 &&
                      AdminDashArray.indexOf(placesType) === -1 &&
                      placesType !== "Dashboard" &&
                      placesType !== "Reports" ? (
                      <>
                        <li>/</li>
                        <li>
                          <Nav.Link>
                            {PlacesArray.indexOf(placesType) !== -1
                              ? translate("Places")
                              : CustomersArray.indexOf(placesType) !== -1
                                ? translate("Customers")
                                : FleetsArray.indexOf(placesType) !== -1
                                  ? translate("Fleet")
                                  : ObjectsArray.indexOf(placesType) !== -1
                                    ? translate("Objects")
                                    : CitiesArray.indexOf(placesType) !== -1
                                      ? translate("Cities")
                                      : containersArray.indexOf(placesType) !== -1
                                        ? translate("Containers")
                                        : ""}
                          </Nav.Link>
                        </li>
                      </>
                    ) : (
                      ""
                    )}
                  </>
                ) : (
                  <li>
                    <Nav.Link>User Account</Nav.Link>
                  </li>
                )}
                {placesType !== "Dashboard" && placesType !== "Reports" && (
                  <li>/</li>
                )}
                <li>
                  <Nav.Link>
                    {translate(placesType)}{" "}
                    {(window.location.pathname === "/vehicleGroups" ||
                      window.location.pathname === "/container" ||
                      window.location.pathname === "/containerGroup") &&
                      translate("List")}
                    {window.location.pathname === "/container" && !!totalCount
                      ? ` (${totalCount})`
                      : ""}
                  </Nav.Link>
                </li>
              </ul>
            </div>
          </div>
          {window.location.pathname !== "/dashboard" &&
            window.location.pathname !== "/users" &&
            window.location.pathname !== "/roles" &&
            window.location.pathname !== "/cities" &&
            window.location.pathname !== "/container" &&
            window.location.pathname !== "/containerType" &&
            window.location.pathname !== "/containerGroup" &&
            FirstheaderButton?.title ? (
            <div className="view-zones">
              <Nav.Link onClick={() => navigate(FirstheaderButton?.url)}>
                <Button className="btn view-header-btn">
                  {translate("View")} {translate(FirstheaderButton?.title)}{" "}
                </Button>
              </Nav.Link>
              {SecondheaderButton?.title ? (
                <Nav.Link onClick={() => navigate(SecondheaderButton?.url)}>
                  <Button className="btn view-header-btn">
                    {translate("View")} {translate(SecondheaderButton?.title)}
                  </Button>
                </Nav.Link>
              ) : (
                ""
              )}
            </div>
          ) : (
            ""
          )}
        </div>
        {/* <Form.Select
          onChange={(e) => {
            localStorage.setItem("language", e?.target?.value);
            window.location.reload();
          }}
          style={{ width: "100px" }}
        >
          <option
            value="en"
            selected={
              localStorage.getItem("language") === "en" ||
              !localStorage.getItem("language")
            }
          >
            English
          </option>
          <option
            value="he"
            selected={localStorage.getItem("language") === "he"}
          >
            עברית
          </option>
        </Form.Select> */}
        <div className="header-right-items d-flex align-items-end">
          {/* {window.location.pathname === "/dashboard" ? (
            <div className="dashboard-header-right me-2">
              <p>Show data for</p>
              <div className="dashboard-right">
                <div className="select-time"> */}
          {/* <Form.Select aria-label="Default select example">
                    <option selected>Last Week</option>
                    <option value="1">One</option>
                    <option value="2">Two</option>
                    <option value="3">Three</option>
                  </Form.Select> */}
          {/* </div>
                <div className="date-picker">
                  <Form.Group className="" controlId="">
                    <Form.Control type="date" placeholder="" />
                  </Form.Group>
                </div> */}
          {/* <div className="right-icons">
                  <Nav.Link>
                    <img src={chart} atl="" />
                  </Nav.Link>
                  <Nav.Link>
                    <img src={bellIcon} atl="" />
                  </Nav.Link>
                  <Nav.Link className="add">
                    <img src={addIcon} atl="" />
                  </Nav.Link>
                </div> */}
          {/* </div>
      </div>
      ) : (
      ""
          )} */}
          <div className="right-icons align-items-center">
            {/* <Nav.Link>
              <img src={chart} atl="" />
            </Nav.Link>
            <Nav.Link>
              <img src={bellIcon} atl="" />
            </Nav.Link> */}
            {/* <Nav.Link className="add">
              <img src={addIcon} atl="" />
            </Nav.Link> */}
            <Dropdown className="header-logout add">
              <Dropdown.Toggle variant="" id="dropdown-basic">
                <img src={addIcon} atl="" />
              </Dropdown.Toggle>
              <Dropdown.Menu>
                <Dropdown.Item onClick={handleLogout}>
                  <span>LOGOUT</span>
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
