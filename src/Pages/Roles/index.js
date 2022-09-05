import React from "react";
import {
  Col,
  Row,
  Form,
  Container,
  Button,
  Table,
  Nav,
  Dropdown,
  Pagination,
} from "react-bootstrap";
import { IoNotificationsSharp } from "react-icons/io5";
import { MdOutlineAdd } from "react-icons/md";
import { RiBarChartLine } from "react-icons/ri";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import { BiSearch } from "react-icons/bi";
import { AiOutlineSetting } from "react-icons/ai";
import { RiDeleteBin6Line } from "react-icons/ri";
import addIconColor from "../../assets/images/add-iconColor.svg";
import Header from "../../Components/Header";
import "../../Css/Roles.css";
import { DataTable } from "../../Components";

const Roles = (props) => {
  const { show, handleClose, handleShow } = props;
  console.log("Places");
  return (
    <div className="dashboard-view">
      <Container fluid>
        <Row>
          <Col lg={12}>
            <Header />
          </Col>
          <Col lg={12}>
            <Row>
              <Col lg={4}>
                <div className="role-cards">
                  <div className="role-name-edit">
                    <h3>Account Admin</h3>
                    <Button className="btn view-header-btn ms-3">
                      Edit Role
                    </Button>
                  </div>
                  <p>Total users with this role: 5</p>
                  <ul>
                    <li>All Admin Controls</li>
                    <li>View Financial Summaries only</li>
                    <li>View & Edit User List</li>
                    <li>View & Edit User List</li>
                  </ul>
                </div>
              </Col>
              <Col lg={4}>
                <div className="role-cards">
                  <div className="role-name-edit">
                    <h3>Administrator</h3>
                    <Button className="btn view-header-btn ms-3">
                      Edit Role
                    </Button>
                  </div>
                  <p>Total users with this role: 5</p>
                  <ul>
                    <li>All Admin Controls</li>
                    <li>View Financial Summaries only</li>
                    <li>View & Edit User List</li>
                    <li>View & Edit User List</li>
                  </ul>
                </div>
              </Col>
              <Col lg={4}>
                <div className="role-cards">
                  <div className="role-name-edit">
                    <h3>Operator</h3>
                    <Button className="btn view-header-btn ms-3">
                      Edit Role
                    </Button>
                  </div>
                  <p>Total users with this role: 5</p>
                  <ul>
                    <li>All Admin Controls</li>
                    <li>View Financial Summaries only</li>
                    <li>View & Edit User List</li>
                    <li>View & Edit User List</li>
                  </ul>
                </div>
              </Col>
              <Col lg={4}>
                <div className="role-cards">
                  <div className="role-name-edit">
                    <h3>Account Admin</h3>
                    <Button className="btn view-header-btn ms-3">
                      Edit Role
                    </Button>
                  </div>
                  <p>Total users with this role: 5</p>
                  <ul>
                    <li>All Admin Controls</li>
                    <li>View Financial Summaries only</li>
                    <li>View & Edit User List</li>
                    <li>View & Edit User List</li>
                  </ul>
                </div>
              </Col>
            </Row>
          </Col>
        </Row>
        <Row className="mt-3">{/* <DataTable /> */}</Row>
      </Container>
    </div>
  );
};

export default Roles;
