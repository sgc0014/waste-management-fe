import React from "react";

import { Button, Nav } from "react-bootstrap";
import { IoNotificationsSharp } from "react-icons/io5";
import { MdOutlineAdd } from "react-icons/md";
import { RiBarChartLine } from "react-icons/ri";
import infoIcon from "../../assets/images/info.svg"

const Header = () => {
  let searchPath = window.location.pathname.replace(/[\/\\]/g, "");
  let placesType =
    searchPath.charAt(0).toUpperCase() + searchPath.substr(1).toLowerCase();
  if (window.location.pathname === "/zones/add") {
    placesType = "zones";
  }

  return (
    <>
      <div className="dashboard-top-header">
        <div className="header-left-items">
          <div className="header-page-location">
            <h3>{placesType} List <img className="info-icon" src={infoIcon} alt="" /></h3> 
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
              <Button className="btn view-zones-btn">View Location</Button>
              <Button className="btn view-zones-btn ms-3">View  Location Groups</Button>
            </Nav.Link>{" "}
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
    </>
  );
};

export default Header;
