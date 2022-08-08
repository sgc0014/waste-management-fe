import React from "react";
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
import { IoNotificationsSharp } from "react-icons/io5";
import { MdOutlineAdd } from "react-icons/md";
import { RiBarChartLine } from "react-icons/ri";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import { BiSearch } from "react-icons/bi";
import { AiOutlineSetting } from "react-icons/ai";
import { RiDeleteBin6Line } from "react-icons/ri";

import Header from "../../Components/Header";

const Zones = (props) => {
  const { show, handleClose, handleShow } = props;
  return (
    <div className="dashboard-view">
      <Container fluid>
        <Row>
          <Col lg={12}>
            <Header />
          </Col>
        </Row>
        <Row className="mt-3">
          <Col lg={4}>
            <div className="zone-list-wrp">
              <Form.Group className="search-box" controlId="">
                <BiSearch />
                <Form.Control type="search" placeholder="Search" />
              </Form.Group>
              <Button className="zone-btn"> Add Zone +</Button>
              <ul className="zone-list-data">
                <li>
                  <div className="left-items">
                    <Form.Check aria-label="option 1" />
                    <p>Zone A</p>
                  </div>
                  <div className="right-items">
                    <Nav.Link>
                      <AiOutlineSetting />
                    </Nav.Link>
                    <Nav.Link>
                      <RiDeleteBin6Line />
                    </Nav.Link>
                  </div>
                </li>
                <li>
                  <div className="left-items">
                    <Form.Check aria-label="option 1" />
                    <p>Zone A</p>
                  </div>
                  <div className="right-items">
                    <Nav.Link>
                      <AiOutlineSetting />
                    </Nav.Link>
                    <Nav.Link>
                      <RiDeleteBin6Line />
                    </Nav.Link>
                  </div>
                </li>
                <li>
                  <div className="left-items">
                    <Form.Check aria-label="option 1" />
                    <p>Zone A</p>
                  </div>
                  <div className="right-items">
                    <Nav.Link>
                      <AiOutlineSetting />
                    </Nav.Link>
                    <Nav.Link>
                      <RiDeleteBin6Line />
                    </Nav.Link>
                  </div>
                </li>
                <li>
                  <div className="left-items">
                    <Form.Check aria-label="option 1" />
                    <p>Zone A</p>
                  </div>
                  <div className="right-items">
                    <Nav.Link>
                      <AiOutlineSetting />
                    </Nav.Link>
                    <Nav.Link>
                      <RiDeleteBin6Line />
                    </Nav.Link>
                  </div>
                </li>
              </ul>
            </div>
          </Col>
          <Col lg={8}>
            <div className="zone-map">
              <div className="zone-map-top">
                <Button type="button" className="view-zones-btn btn">
                  Zones A
                </Button>
                <Button type="button" className="view-control-btn btn">
                  Edit
                </Button>
                <Button type="button" className="view-control-btn btn">
                  Delete
                </Button>
              </div>
              <div>map</div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Zones;
