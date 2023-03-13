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
import { AddContainerTypeDialog } from "./AddContainerTypeDialog.js";
import { EditContainerTypeDialog } from "./EditContainerTypeDialog.js";
import { ViewContainerTypeDialog } from "./ViewContainerTypeDialog.js";
import addIconColor from "../../assets/images/add-iconColor.svg";

const Test = () => {
  const [addContainerTypeDialogShow, setAddContainerTypeDialogShow] =
    useState(false);
  const [editContainerTypeDialogShow, setEditContainerTypeDialogShow] =
    useState(false);
  const [viewContainerTypeDialogShow, setViewContainerTypeDialogShow] =
    useState(false);
  return (
    <LayoutContainer>
      <div className="cls dashboard-view">
        <Container fluid>
          <Row>
            <Col lg={12}>
              <Header />
            </Col>
          </Row>

          <Row>
            <Col lg={12}>
              <div className="dashboard-table-box">
                <div className="table-top">
                  <div className="table-top-left">
                    <div className="search-box">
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
                        className="form-control"
                        value=""
                      />
                    </div>
                    <div className="filter-box">
                      <button type="button" className="btn btn-filter btn">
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
                  <div className="table-top-right">
                    <CustomizedButton
                      variant=""
                      className="btn btn-opacity"
                      icon={addIconColor}
                      name={"Add Container"}
                    />
                    <CustomizedButton
                      variant=""
                      className="btn btn-opacity"
                      onClick={() => {
                        setAddContainerTypeDialogShow(true)
                      }}
                      icon={addIconColor}
                      name={"Add Container Type"}
                    />
                  </div>
                </div>
                <div className="dashboard-table location-table">
                  <div className="table-responsive">
                    <table className="table">
                      <thead>
                        <tr>
                          <th>
                            <div className="table-check-box">
                              <input
                                aria-label="option 1"
                                type="checkbox"
                                className="form-check-input"
                              />
                            </div>
                          </th>
                          <th>Container TYPE NAME</th>
                          <th>POSITION</th>
                          <th>CAPACITY</th>
                          <th>description</th>
                          <th>Created by</th>

                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            <div className="table-check-box">
                              <input
                                aria-label="option 1"
                                type="checkbox"
                                className="form-check-input"
                              />
                            </div>
                          </td>
                          <td>Surface - 660L</td>
                          <td>Surface</td>
                          <td>660 L</td>
                          <td>Please add here your description of the type </td>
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
                                      setViewContainerTypeDialogShow(true)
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
                                      setEditContainerTypeDialogShow(true)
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
                            <div className="table-check-box">
                              <input
                                aria-label="option 1"
                                type="checkbox"
                                className="form-check-input"
                              />
                            </div>
                          </td>
                          <td>Surface - 660L</td>
                          <td>Surface</td>
                          <td>660 L</td>
                          <td>Please add here your description of the type </td>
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
                                      setViewContainerTypeDialogShow(true)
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
                                      setEditContainerTypeDialogShow(true)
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
                            <div className="table-check-box">
                              <input
                                aria-label="option 1"
                                type="checkbox"
                                className="form-check-input"
                              />
                            </div>
                          </td>
                          <td>Surface - 660L</td>
                          <td>Surface</td>
                          <td>660 L</td>
                          <td>Please add here your description of the type </td>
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
                                      setViewContainerTypeDialogShow(true)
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
                                      setEditContainerTypeDialogShow(true)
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
                            <div className="table-check-box">
                              <input
                                aria-label="option 1"
                                type="checkbox"
                                className="form-check-input"
                              />
                            </div>
                          </td>
                          <td>Surface - 660L</td>
                          <td>Surface</td>
                          <td>660 L</td>
                          <td>Please add here your description of the type </td>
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
                                      setViewContainerTypeDialogShow(true)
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
                                      setEditContainerTypeDialogShow(true)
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
                            <div className="table-check-box">
                              <input
                                aria-label="option 1"
                                type="checkbox"
                                className="form-check-input"
                              />
                            </div>
                          </td>
                          <td>Surface - 660L</td>
                          <td>Surface</td>
                          <td>660 L</td>
                          <td>Please add here your description of the type </td>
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
                                      setViewContainerTypeDialogShow(true)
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
                                      setEditContainerTypeDialogShow(true)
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
                            <div className="table-check-box">
                              <input
                                aria-label="option 1"
                                type="checkbox"
                                className="form-check-input"
                              />
                            </div>
                          </td>
                          <td>Surface - 660L</td>
                          <td>Surface</td>
                          <td>660 L</td>
                          <td>Please add here your description of the type </td>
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
                                      setViewContainerTypeDialogShow(true)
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
                                      setEditContainerTypeDialogShow(true)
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
                            <div className="no-record-found">
                              <p>no record found</p>
                            </div>
                          </td>
                        </tr> */}
                      </tbody>
                    </table>
                  </div>
                  <div className="row">
                    <div className="col-lg-12">
                      <ul className="pagination">
                        <li className="page-item disabled">
                          <span className="page-link">Previous</span>
                        </li>
                        <li className="page-item active">
                          <span className="page-link">
                            1<span className="visually-hidden">(current)</span>
                          </span>
                        </li>
                        <li className="page-item">
                          <a
                            className="page-link"
                            role="button"
                            tabindex="0"
                            href="#"
                          >
                            2
                          </a>
                        </li>
                        <li className="page-item">
                          <a
                            className="page-link"
                            role="button"
                            tabindex="0"
                            href="#"
                          >
                            3
                          </a>
                        </li>
                        <li className="page-item">
                          <a
                            className="page-link"
                            role="button"
                            tabindex="0"
                            href="#"
                          >
                            4
                          </a>
                        </li>
                        <li className="page-item">
                          <a
                            className="page-link"
                            role="button"
                            tabindex="0"
                            href="#"
                          >
                            5
                          </a>
                        </li>
                        <li className="page-item">
                          <a
                            className="page-link"
                            role="button"
                            tabindex="0"
                            href="#"
                          >
                            …
                          </a>
                        </li>
                        <li className="page-item">
                          <a
                            className="page-link"
                            role="button"
                            tabindex="0"
                            href="#"
                          >
                            7
                          </a>
                        </li>
                        <li className="page-item">
                          <a
                            className="page-link"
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
              {/* ============================== */}
              {/* Add New Container Type start */}
              {addContainerTypeDialogShow && (
                <AddContainerTypeDialog
                  onHide={() => setAddContainerTypeDialogShow(false)}
                />
              )}
              {/* Add New Container Type end */}
              {/* ==================================== */}
              {/* Edit Container Type start */}
              {editContainerTypeDialogShow && (
                <EditContainerTypeDialog
                  onHide={() => setEditContainerTypeDialogShow(false)}
                />
              )}
              {/* Edit Container Type end */}
              {/* ================================ */}
              {/* View Container Type start */}
              {viewContainerTypeDialogShow && (
                <ViewContainerTypeDialog
                  onHide={() => setViewContainerTypeDialogShow(false)}
                />
              )}
              {/* View Container Type end */}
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
