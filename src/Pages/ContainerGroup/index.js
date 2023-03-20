import React, { useEffect, useLayoutEffect, useState } from "react";
import {
  Button,
  Col,
  Container,
  Dropdown,
  Form,
  Nav,
  Row,
  Table,
} from "react-bootstrap";
import { BiSearch } from "react-icons/bi";
import { HiFilter } from "react-icons/hi";
import { CustomizedButton, Header } from "../../Components/index.js";

import LayoutContainer from "../../Containers/LayoutContainer/index.js";
import CustomPagination from "../../CustomPagination.js";
import { CheckIsItAccessible } from "../../Helper.js";
import { AddContainerGroupDialog } from "./AddContainerGroupDialog.js";
import { EditContainerGroupDialog } from "./EditContainerGroupDialog.js";
import { ViewContainerGroupDialog } from "./ViewContainerGroupDialog.js";
import addIconColor from "../../assets/images/add-iconColor.svg";
import { useDispatch, useSelector } from "react-redux";
// import { getAllContainerGroup } from "../../API/Container/ContainerGroup.js";

const Test = () => {
  const dispatch = useDispatch();
  const [addContainerGroupDialogShow, setAddContainerDialogShow] =
    useState(false);
  const [editContainerGroupDialogShow, setEditContainerGroupDialogShow] =
    useState(false);
  const [viewContainerGroupDialogShow, setViewContainerGroupDialogShow] =
    useState(false);
  const { allContainerGroup } = useSelector((state) => state.containerReducer);

  // console.log("allContainerGroup---->", allContainerGroup);

  //   useEffect(()=>{
  //     dispatch(getAllContainerGroup());
  //   },[])
  return (
    <LayoutContainer>
      <div className="congroup dashboard-view">
        <Container fluid>
          <Row>
            <Col lg={12}>
              <Header />
            </Col>
          </Row>

          <Row>
            <Col lg={12}>
              <div class="dashboard-table-box">
                <div class="table-top">
                  <div class="table-top-left">
                    <div class="search-box">
                      <svg
                        stroke="currentColor"
                        fill="currentColor"
                        stroke-width="0"
                        viewBox="0 0 24 24"
                        height="1em"
                        width="1em"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M10 18a7.952 7.952 0 0 0 4.897-1.688l4.396 4.396 1.414-1.414-4.396-4.396A7.952 7.952 0 0 0 18 10c0-4.411-3.589-8-8-8s-8 3.589-8 8 3.589 8 8 8zm0-14c3.309 0 6 2.691 6 6s-2.691 6-6 6-6-2.691-6-6 2.691-6 6-6z"></path>
                      </svg>
                      <input
                        placeholder="Search"
                        type="search"
                        class="form-control"
                        value=""
                      />
                    </div>
                    <div class="filter-box">
                      <button type="button" class="btn btn-filter btn">
                        <svg
                          stroke="currentColor"
                          fill="currentColor"
                          stroke-width="0"
                          viewBox="0 0 20 20"
                          height="1em"
                          width="1em"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            fill-rule="evenodd"
                            d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L12 11.414V15a1 1 0 01-.293.707l-2 2A1 1 0 018 17v-5.586L3.293 6.707A1 1 0 013 6V3z"
                            clip-rule="evenodd"
                          ></path>
                        </svg>{" "}
                        Filter
                      </button>
                    </div>
                  </div>
                  <div class="table-top-right">
                    <CustomizedButton
                      variant=""
                      className="btn btn-opacity"
                      onClick={() => {
                        setAddContainerDialogShow(true);
                      }}
                      icon={addIconColor}
                      name={"Add Container"}
                    />
                    <CustomizedButton
                      variant=""
                      className="btn btn-opacity"
                      onClick={() => {
                        setAddContainerDialogShow(true);
                      }}
                      icon={addIconColor}
                      name={"Add Container Group"}
                    />
                  </div>
                </div>
                <div class="dashboard-table location-table">
                  <div class="table-responsive">
                    <table class="table">
                      <thead>
                        <tr>
                          <th>
                            <div class="table-check-box">
                              <input
                                aria-label="option 1"
                                type="checkbox"
                                class="form-check-input"
                              />
                            </div>
                          </th>
                          <th>Container GROUP NAME</th>
                          <th>description</th>
                          <th>grouped CONTAINERS</th>
                          <th className="w-2">WORKPLAN</th>
                          <th>Created by</th>

                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            <div class="table-check-box">
                              <input
                                aria-label="option 1"
                                type="checkbox"
                                class="form-check-input"
                              />
                            </div>
                          </td>
                          <td>
                            <span class="customer-list mb-1 ">Group A</span>
                          </td>

                          <td>Please add here your description of the type </td>
                          <td>
                            <div class="customer-box">
                              <span class="customer-list mb-1 ">
                                See update
                              </span>
                            </div>
                            {/* <div class="schedule-box">
                                <ul>
                                  <li>
                                    Sunday : <span>22:00-12:00</span>
                                  </li>
                                  <li>
                                    Monday : <span>09:00-11:00</span>
                                  </li>
                                </ul>
                              </div> */}
                          </td>
                          <td>1234</td>
                          <td>Supervisor</td>

                          <td>
                            <Dropdown className="action-dropdown">
                              <Dropdown.Toggle variant="" id="dropdown-basic">
                                {" "}
                                Action{" "}
                              </Dropdown.Toggle>
                              <Dropdown.Menu>
                                {CheckIsItAccessible("view", "location") ? (
                                  <Dropdown.Item
                                    href="#"
                                    onClick={() =>
                                      setViewContainerGroupDialogShow(true)
                                    }
                                  >
                                    View
                                  </Dropdown.Item>
                                ) : (
                                  ""
                                )}
                                {CheckIsItAccessible("change", "location") ? (
                                  <Dropdown.Item
                                    href="#"
                                    onClick={() =>
                                      setEditContainerGroupDialogShow(true)
                                    }
                                  >
                                    Edit{" "}
                                  </Dropdown.Item>
                                ) : (
                                  ""
                                )}
                                {CheckIsItAccessible("delete", "location") ? (
                                  <Dropdown.Item href="#">
                                    {" "}
                                    Delete
                                  </Dropdown.Item>
                                ) : (
                                  ""
                                )}
                              </Dropdown.Menu>
                            </Dropdown>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div class="table-check-box">
                              <input
                                aria-label="option 1"
                                type="checkbox"
                                class="form-check-input"
                              />
                            </div>
                          </td>
                          <td>
                            <span class="customer-list mb-1 ">Group A</span>
                          </td>

                          <td>Please add here your description of the type </td>
                          <td>
                            <div class="customer-box">
                              <span class="customer-list mb-1 ">
                                See update
                              </span>
                            </div>
                            {/* <div class="schedule-box">
                                <ul>
                                  <li>
                                    Sunday : <span>22:00-12:00</span>
                                  </li>
                                  <li>
                                    Monday : <span>09:00-11:00</span>
                                  </li>
                                </ul>
                              </div> */}
                          </td>
                          <td>1234</td>
                          <td>Supervisor</td>

                          <td>
                            <Dropdown className="action-dropdown">
                              <Dropdown.Toggle variant="" id="dropdown-basic">
                                {" "}
                                Action{" "}
                              </Dropdown.Toggle>
                              <Dropdown.Menu>
                                {CheckIsItAccessible("view", "location") ? (
                                  <Dropdown.Item
                                    href="#"
                                    onClick={() =>
                                      setViewContainerGroupDialogShow(true)
                                    }
                                  >
                                    View
                                  </Dropdown.Item>
                                ) : (
                                  ""
                                )}
                                {CheckIsItAccessible("change", "location") ? (
                                  <Dropdown.Item
                                    href="#"
                                    onClick={() =>
                                      setEditContainerGroupDialogShow(true)
                                    }
                                  >
                                    Edit{" "}
                                  </Dropdown.Item>
                                ) : (
                                  ""
                                )}
                                {CheckIsItAccessible("delete", "location") ? (
                                  <Dropdown.Item href="#">
                                    {" "}
                                    Delete
                                  </Dropdown.Item>
                                ) : (
                                  ""
                                )}
                              </Dropdown.Menu>
                            </Dropdown>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div class="table-check-box">
                              <input
                                aria-label="option 1"
                                type="checkbox"
                                class="form-check-input"
                              />
                            </div>
                          </td>
                          <td>
                            <span class="customer-list mb-1 ">Group A</span>
                          </td>

                          <td>Surface - 660 L</td>
                          <td>
                            <div class="customer-box">
                              <span class="customer-list mb-1 ">
                                See update
                              </span>
                            </div>
                            {/* <div class="schedule-box">
                                <ul>
                                  <li>
                                    Sunday : <span>22:00-12:00</span>
                                  </li>
                                  <li>
                                    Monday : <span>09:00-11:00</span>
                                  </li>
                                </ul>
                              </div> */}
                          </td>
                          <td>1234</td>
                          <td>Supervisor</td>

                          <td>
                            <Dropdown className="action-dropdown">
                              <Dropdown.Toggle variant="" id="dropdown-basic">
                                {" "}
                                Action{" "}
                              </Dropdown.Toggle>
                              <Dropdown.Menu>
                                {CheckIsItAccessible("view", "location") ? (
                                  <Dropdown.Item
                                    href="#"
                                    onClick={() =>
                                      setViewContainerGroupDialogShow(true)
                                    }
                                  >
                                    View
                                  </Dropdown.Item>
                                ) : (
                                  ""
                                )}
                                {CheckIsItAccessible("change", "location") ? (
                                  <Dropdown.Item
                                    href="#"
                                    onClick={() =>
                                      setEditContainerGroupDialogShow(true)
                                    }
                                  >
                                    Edit{" "}
                                  </Dropdown.Item>
                                ) : (
                                  ""
                                )}
                                {CheckIsItAccessible("delete", "location") ? (
                                  <Dropdown.Item href="#">
                                    {" "}
                                    Delete
                                  </Dropdown.Item>
                                ) : (
                                  ""
                                )}
                              </Dropdown.Menu>
                            </Dropdown>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div class="table-check-box">
                              <input
                                aria-label="option 1"
                                type="checkbox"
                                class="form-check-input"
                              />
                            </div>
                          </td>
                          <td>
                            <span class="customer-list mb-1 ">Group A</span>
                          </td>

                          <td>Surface - 660 L</td>
                          <td>
                            <div class="customer-box">
                              <span class="customer-list mb-1 ">
                                See update
                              </span>
                            </div>
                            {/* <div class="schedule-box">
                                <ul>
                                  <li>
                                    Sunday : <span>22:00-12:00</span>
                                  </li>
                                  <li>
                                    Monday : <span>09:00-11:00</span>
                                  </li>
                                </ul>
                              </div> */}
                          </td>
                          <td>1234</td>
                          <td>Supervisor</td>

                          <td>
                            <Dropdown className="action-dropdown">
                              <Dropdown.Toggle variant="" id="dropdown-basic">
                                {" "}
                                Action{" "}
                              </Dropdown.Toggle>
                              <Dropdown.Menu>
                                {CheckIsItAccessible("view", "location") ? (
                                  <Dropdown.Item
                                    href="#"
                                    onClick={() =>
                                      setViewContainerGroupDialogShow(true)
                                    }
                                  >
                                    View
                                  </Dropdown.Item>
                                ) : (
                                  ""
                                )}
                                {CheckIsItAccessible("change", "location") ? (
                                  <Dropdown.Item
                                    href="#"
                                    onClick={() =>
                                      setEditContainerGroupDialogShow(true)
                                    }
                                  >
                                    Edit{" "}
                                  </Dropdown.Item>
                                ) : (
                                  ""
                                )}
                                {CheckIsItAccessible("delete", "location") ? (
                                  <Dropdown.Item href="#">
                                    {" "}
                                    Delete
                                  </Dropdown.Item>
                                ) : (
                                  ""
                                )}
                              </Dropdown.Menu>
                            </Dropdown>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div class="table-check-box">
                              <input
                                aria-label="option 1"
                                type="checkbox"
                                class="form-check-input"
                              />
                            </div>
                          </td>
                          <td>
                            <span class="customer-list mb-1 ">Group A</span>
                          </td>

                          <td>Surface - 660 L</td>
                          <td>
                            <div class="customer-box">
                              <span class="customer-list mb-1 ">
                                See update
                              </span>
                            </div>
                            {/* <div class="schedule-box">
                                <ul>
                                  <li>
                                    Sunday : <span>22:00-12:00</span>
                                  </li>
                                  <li>
                                    Monday : <span>09:00-11:00</span>
                                  </li>
                                </ul>
                              </div> */}
                          </td>
                          <td>1234</td>
                          <td>Supervisor</td>

                          <td>
                            <Dropdown className="action-dropdown">
                              <Dropdown.Toggle variant="" id="dropdown-basic">
                                {" "}
                                Action{" "}
                              </Dropdown.Toggle>
                              <Dropdown.Menu>
                                {CheckIsItAccessible("view", "location") ? (
                                  <Dropdown.Item
                                    href="#"
                                    onClick={() =>
                                      setViewContainerGroupDialogShow(true)
                                    }
                                  >
                                    View
                                  </Dropdown.Item>
                                ) : (
                                  ""
                                )}
                                {CheckIsItAccessible("change", "location") ? (
                                  <Dropdown.Item
                                    href="#"
                                    onClick={() =>
                                      setEditContainerGroupDialogShow(true)
                                    }
                                  >
                                    Edit{" "}
                                  </Dropdown.Item>
                                ) : (
                                  ""
                                )}
                                {CheckIsItAccessible("delete", "location") ? (
                                  <Dropdown.Item href="#">
                                    {" "}
                                    Delete
                                  </Dropdown.Item>
                                ) : (
                                  ""
                                )}
                              </Dropdown.Menu>
                            </Dropdown>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div class="table-check-box">
                              <input
                                aria-label="option 1"
                                type="checkbox"
                                class="form-check-input"
                              />
                            </div>
                          </td>
                          <td>
                            <span class="customer-list mb-1 ">Group A</span>
                          </td>

                          <td>Surface - 660 L</td>
                          <td>
                            <div class="customer-box">
                              <span class="customer-list mb-1 ">
                                See update
                              </span>
                            </div>
                            {/* <div class="schedule-box">
                                <ul>
                                  <li>
                                    Sunday : <span>22:00-12:00</span>
                                  </li>
                                  <li>
                                    Monday : <span>09:00-11:00</span>
                                  </li>
                                </ul>
                              </div> */}
                          </td>
                          <td>1234</td>
                          <td>Supervisor</td>

                          <td>
                            <Dropdown className="action-dropdown">
                              <Dropdown.Toggle variant="" id="dropdown-basic">
                                {" "}
                                Action{" "}
                              </Dropdown.Toggle>
                              <Dropdown.Menu>
                                {CheckIsItAccessible("view", "location") ? (
                                  <Dropdown.Item
                                    href="#"
                                    onClick={() =>
                                      setViewContainerGroupDialogShow(true)
                                    }
                                  >
                                    View
                                  </Dropdown.Item>
                                ) : (
                                  ""
                                )}
                                {CheckIsItAccessible("change", "location") ? (
                                  <Dropdown.Item
                                    href="#"
                                    onClick={() =>
                                      setEditContainerGroupDialogShow(true)
                                    }
                                  >
                                    Edit{" "}
                                  </Dropdown.Item>
                                ) : (
                                  ""
                                )}
                                {CheckIsItAccessible("delete", "location") ? (
                                  <Dropdown.Item href="#">
                                    {" "}
                                    Delete
                                  </Dropdown.Item>
                                ) : (
                                  ""
                                )}
                              </Dropdown.Menu>
                            </Dropdown>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div class="table-check-box">
                              <input
                                aria-label="option 1"
                                type="checkbox"
                                class="form-check-input"
                              />
                            </div>
                          </td>
                          <td>
                            <span class="customer-list mb-1 ">Group A</span>
                          </td>

                          <td>Surface - 660 L</td>
                          <td>
                            <div class="customer-box">
                              <span class="customer-list mb-1 ">
                                See update
                              </span>
                            </div>
                            {/* <div class="schedule-box">
                                <ul>
                                  <li>
                                    Sunday : <span>22:00-12:00</span>
                                  </li>
                                  <li>
                                    Monday : <span>09:00-11:00</span>
                                  </li>
                                </ul>
                              </div> */}
                          </td>
                          <td>1234</td>
                          <td>Supervisor</td>

                          <td>
                            <Dropdown className="action-dropdown">
                              <Dropdown.Toggle variant="" id="dropdown-basic">
                                {" "}
                                Action{" "}
                              </Dropdown.Toggle>
                              <Dropdown.Menu>
                                {CheckIsItAccessible("view", "location") ? (
                                  <Dropdown.Item
                                    href="#"
                                    onClick={() =>
                                      setViewContainerGroupDialogShow(true)
                                    }
                                  >
                                    View
                                  </Dropdown.Item>
                                ) : (
                                  ""
                                )}
                                {CheckIsItAccessible("change", "location") ? (
                                  <Dropdown.Item
                                    href="#"
                                    onClick={() =>
                                      setEditContainerGroupDialogShow(true)
                                    }
                                  >
                                    Edit{" "}
                                  </Dropdown.Item>
                                ) : (
                                  ""
                                )}
                                {CheckIsItAccessible("delete", "location") ? (
                                  <Dropdown.Item href="#">
                                    {" "}
                                    Delete
                                  </Dropdown.Item>
                                ) : (
                                  ""
                                )}
                              </Dropdown.Menu>
                            </Dropdown>
                          </td>
                        </tr>

                        {/* <tr>
                          <td colspan="9">
                            <div class="no-record-found">
                              <p>no record found</p>
                            </div>
                          </td>
                        </tr> */}
                      </tbody>
                    </table>
                  </div>
                  <div class="row">
                    <div class="col-lg-12">
                      <ul class="pagination">
                        <li class="page-item disabled">
                          <span class="page-link">Previous</span>
                        </li>
                        <li class="page-item active">
                          <span class="page-link">
                            1<span class="visually-hidden">(current)</span>
                          </span>
                        </li>
                        <li class="page-item">
                          <a
                            class="page-link"
                            role="button"
                            tabindex="0"
                            href="#"
                          >
                            2
                          </a>
                        </li>
                        <li class="page-item">
                          <a
                            class="page-link"
                            role="button"
                            tabindex="0"
                            href="#"
                          >
                            3
                          </a>
                        </li>
                        <li class="page-item">
                          <a
                            class="page-link"
                            role="button"
                            tabindex="0"
                            href="#"
                          >
                            4
                          </a>
                        </li>
                        <li class="page-item">
                          <a
                            class="page-link"
                            role="button"
                            tabindex="0"
                            href="#"
                          >
                            5
                          </a>
                        </li>
                        <li class="page-item">
                          <a
                            class="page-link"
                            role="button"
                            tabindex="0"
                            href="#"
                          >
                            …
                          </a>
                        </li>
                        <li class="page-item">
                          <a
                            class="page-link"
                            role="button"
                            tabindex="0"
                            href="#"
                          >
                            7
                          </a>
                        </li>
                        <li class="page-item">
                          <a
                            class="page-link"
                            role="button"
                            tabindex="0"
                            href="#"
                          >
                            Next
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              {/* Add New Container Group start */}
              {addContainerGroupDialogShow && (
                <AddContainerGroupDialog
                  onHide={() => setAddContainerDialogShow(false)}
                />
              )}
              {/* Add New Container Group end */}
              {/* ======================== */}
              {/* Edit Container Group start */}
              {editContainerGroupDialogShow && (
                <EditContainerGroupDialog
                  onHide={() => setEditContainerGroupDialogShow(false)}
                />
              )}
              {/*Edit Container Group end */}
              {/* ======================= */}
              {/*View Container Group start */}
              {viewContainerGroupDialogShow && (
                <ViewContainerGroupDialog
                  onHide={() => setViewContainerGroupDialogShow(false)}
                />
              )}
              {/*View Container Group end */}
            </Col>
          </Row>
          <Row>
            <Col lg={12}>
              <div className="footer">
                <div className="footer-left">
                  <p>
                    Created by <button>Projaix</button>
                  </p>
                </div>
                <div className="footer-right">
                  <Nav.Link>About</Nav.Link>
                  <Nav.Link>Support</Nav.Link>
                  <Nav.Link>Purchase</Nav.Link>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </LayoutContainer>
  );
};

export default Test;
