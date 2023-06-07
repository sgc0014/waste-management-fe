import React, { useState, useEffect, useLocation } from "react";
import {
  Col,
  Row,
  Form,
  Container,
  Button,
  Table,
  Nav,
  Dropdown,
  Modal,
} from "react-bootstrap";
import { BiSearch } from "react-icons/bi";
import CustomPagination from "@/CustomPagination";

import { HiFilter } from "react-icons/hi";
import LayoutContainer from "@/Containers/DashboardLayout";
import { useSelector } from "react-redux";
import documentSvg from "./../../assets/images/document.svg";
import documentActive from "./../../assets/images/documentActive.svg";
import printerSvg from "../../assets/images/printer-filled.svg";
import emailSvg from "../../assets/images/email-filled.svg";
import excelSvg from "../../assets/images/file-excel.svg";
import refreshSvg from "../../assets/images/refresh.svg";
import pencilSvg from "../../assets/images/pencil-outline.svg";
import deleteSvg from "../../assets/images/delete-outline.svg";
import exportSvg from "../../assets/images/export.svg";
import dropdownSvg from "../../assets/images/dropdown_down_arrow.svg";

let PageSize = 10;

const Notifications = () => {
  // const [editUserShow, editUserSetShow] = useState(false);
  const [queryString, setQueryString] = useState("");
  const [currentPage, setcurrentPage] = useState(1);

  const {

    total,

  } = useSelector((state) => state.userReducer);

  


 
  const handlePageChange = (page) => {
    dispatch(handleShowLoader(true));
    if (page !== currentPage) {
      setcurrentPage(page);
      dispatch(getAllCustomerUsers(page, PageSize, queryString));
    }
  };
  return (
    <div>
      <LayoutContainer>
        <div className="dashboard-view">
          <Container fluid>
            <Row>
              <Col lg={12}>
                <div className="dashboard-table-box">
                  <div className="table-top">
                    <div className="table-top-left">
                      <Form.Group
                        className="search-box"
                        controlId="formBasicEmail"
                      >
                        <BiSearch />
                        <Form.Control
                          type="search"
                          placeholder="Search"
                          onChange={(e) => {
                            applyFilter(e.target.value);
                          }}
                        />
                      </Form.Group>
                      <div className="filter-box">
                        <Button
                          variant=""
                          className="btn btn-filter"
                          // onClick={() => setShowFilterModal(!false)}
                        >
                          <HiFilter /> Filter
                        </Button>
                      
                      </div>
                    </div>
                  </div>
                  <div className="dashboard-table user-list-table">
                    <Table responsive>
                      <thead>
                        <tr>
                          <th>
                            <img src={documentSvg} alt="notification" />
                          </th>
                          <th>NOTIFICATION NAME</th>
                          <th>CREATED BY</th>
                          <th>CUSTOMER</th>
                          <th>ZONE/CITY/LOCATION</th>
                          <th>ASSIGNED TO </th>
                          <th>DATE & TIME</th>
                          <th>SEVERITY</th>
                          <th>ACTIONS</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            <img src={documentActive} alt="notification" />
                          </td>
                          <td>2453-454534</td>
                          <td>User A</td>
                          <td>Iam Black</td>
                          <td>haifa city location biffsif </td>
                          <td>
                            Vehicle/vehicle group/container/container group
                          </td>

                          <td>Sunday, Nov 27, 2022, 10:44:44 </td>
                          <td>
                            <Button variant="outline-primary" disabled>
                              Primary
                            </Button>
                          </td>
                          <td>
                            <Dropdown className="action-dropdown">
                              <Dropdown.Toggle variant="" id="dropdown-basic">
                                Action{" "}
                                <img
                                  src={dropdownSvg}
                                  style={{ marginLeft: "5px" ,width:"12px" }}
                                />
                              </Dropdown.Toggle>
                              <Dropdown.Menu style={{height:'max-content'}}>
                                <Dropdown.Item>
                                  <img src={refreshSvg}width="14px"   />
                                  &nbsp;  &nbsp;Add again
                                </Dropdown.Item>
                                <Dropdown.Item>
                                  <img src={pencilSvg} width="14px"/>
                                  &nbsp; &nbsp; Edit
                                </Dropdown.Item>
                                <Dropdown.Item>
                                  <img src={deleteSvg} width="11px"/>
                                  &nbsp;  &nbsp;Delete
                                </Dropdown.Item>
                                <Dropdown.Item>
                                  <img src={exportSvg} width="12px" />
                                  &nbsp; &nbsp; Export as
                                  <br />
                                  <div style={{ margin: "20px 0 0 10px", display:'flex', gap:'5px', justifyContent: 'space-between' }}>
                                    <img src={excelSvg} alt="excel" width="12px" />
                                    <img src={printerSvg} alt="printer"  width="16px"/>
                                    <img src={deleteSvg} alt="email"  width="12px"/>
                                  </div>
                                </Dropdown.Item>
                              </Dropdown.Menu>
                            </Dropdown>
                          </td>
                        </tr>
                      </tbody>
                    </Table>
                    <Row>
                      <Col lg={12}>
                        <CustomPagination
                          className="pagination-bar"
                          currentPage={currentPage}
                          totalCount={total}
                          pageSize={PageSize}
                          onPageChange={(page) => handlePageChange(page)}
                        />
                      </Col>
                    </Row>
                  </div>
                </div>
              </Col>
            </Row>
          </Container>
        </div>
      </LayoutContainer>
    </div>
  );
};

export default Notifications;
