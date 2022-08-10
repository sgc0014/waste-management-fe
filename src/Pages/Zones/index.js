import React from "react";
import { Col, Row, Form, Container, Button, Table, Nav } from "react-bootstrap";
import { IoNotificationsSharp } from "react-icons/io5";
import { MdOutlineAdd } from "react-icons/md";
import { RiBarChartLine } from "react-icons/ri";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import { BiSearch } from "react-icons/bi";
import { AiOutlineSetting } from "react-icons/ai";
import { RiDeleteBin6Line } from "react-icons/ri";

import Header from "../../Components/Header";
import { DataTable } from "../../Components";

const Zones = (props) => {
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
            <div className="dashboard-table-box">
              <div className="table-top">
                <div className="table-top-left">
                  <Form.Group className="search-box" controlId="formBasicEmail">
                    <BiSearch />
                    <Form.Control type="search" placeholder="Search" />
                  </Form.Group>
                </div>
                <div className="table-top-right">
                  <Button variant="" className="btn btn-opacity">
                    {" "}
                    {/* <HiFilter /> Filter */} Filter
                  </Button>
                  <Nav.Link href="/zones/add">
                    <Button variant="" className="btn btn-fill">
                      <MdOutlineAdd /> Add Zone
                    </Button>
                  </Nav.Link>
                </div>
              </div>

              <div className="dashboard-table">
                <p>Zone Table</p>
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
                      <th>Description(optional)</th>
                      <th>Added Date</th>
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
                      <td>Zone A</td>
                      <td>
                        A description of the area can go here and of the trucks
                        that work there…
                      </td>
                      <td>22 July 2021</td>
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
                      <td>Zone A</td>
                      <td>
                        A description of the area can go here and of the trucks
                        that work there…
                      </td>
                      <td>22 July 2021</td>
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
                      <td>Zone A</td>
                      <td>
                        A description of the area can go here and of the trucks
                        that work there…
                      </td>
                      <td>22 July 2021</td>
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
                      <td>Zone A</td>
                      <td>
                        A description of the area can go here and of the trucks
                        that work there…
                      </td>
                      <td>22 July 2021</td>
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
          </Col>
        </Row>
        <Row className="mt-3">{/* <DataTable /> */}</Row>
      </Container>
    </div>
  );
};

export default Zones;
