import React from "react";

import { Button, Nav } from "react-bootstrap";

import { MdOutlineAdd } from "react-icons/md";
import { RiBarChartLine } from "react-icons/ri";
import infoIcon from "../../assets/images/info.svg";
import bellIcon from "../../assets/images/bell.svg";
import chart from "../../../src/assets/images/chart.svg";
import addIcon from "../../../src/assets/images/add.svg";

const Header = () => {
  let searchPath = window.location.pathname.replace(/[\/\\]/g, "");
  console.log("Path Name : ", searchPath);
  let placesType =
    searchPath.charAt(0).toUpperCase() + searchPath.substr(1).toLowerCase();
  if (window.location.pathname === "/zones/add") {
    placesType = "zones";
  }
  if (window.location.pathname === "/locationtypes") {
    placesType = "Location Type";
  }
  if (window.location.pathname === "/locationtypegroup") {
    placesType = "Location Group";
  }
  if (window.location.pathname === "/zonetypes") {
    placesType = "Zone Type";
  }
  if (window.location.pathname === "/ZoneGroup") {
    placesType = "Zone Group";
  }

  return (
    <>
      <div className="dashboard-top-header">
        <div className="header-left-items">
          <div className="header-page-location">
            <h3>
              {placesType} List{" "}
              <img className="info-icon" src={infoIcon} alt="" />
            </h3>
            <ul className="header-pagination">
              <li>
                {" "}
                <Nav.Link>Fleet & Customers Management</Nav.Link>{" "}
              </li>
              <li>/</li>
              <li>
                {" "}
                <Nav.Link>Places</Nav.Link>{" "}
              </li>
              <li>/</li>
              <li>
                {" "}
                <Nav.Link>{placesType}</Nav.Link>{" "}
              </li>
            </ul>
          </div>
          <div className="view-zones">
            <Nav.Link href="/location">
              <Button className="btn view-header-btn">View Location</Button>
              <Button className="btn view-header-btn ms-3">
                View Location Groups
              </Button>
            </Nav.Link>{" "}
          </div>
        </div>
        <div className="header-right-items">
          <div className="right-icons">
            <Nav.Link>
              <img src={chart} atl="" />
            </Nav.Link>
            <Nav.Link>
              <img src={bellIcon} atl="" />
            </Nav.Link>
            <Nav.Link className="add">
              <img src={addIcon} atl="" />
            </Nav.Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
