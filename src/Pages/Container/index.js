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

const Test = () => {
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
                    <button type="button" class="btn btn-opacity cc btn">
                      <img alt="" />
                      Import from CSV
                    </button>
                    <button type="button" class="btn btn-fill btn">
                      <img alt="" /> + Add Container
                    </button>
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
                          <th>location Name</th>
                          <th>TYPE</th>
                          <th>ADDRESS</th>
                          <th className="w-2">SENSOR ID</th>
                          <th>LAST COLLECTION</th>
                          <th>status</th>
                          <th>LAST UPDATE</th>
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
                          <td>B135</td>
                          <td>Surface - 660 L</td>
                          <td>
                            <p class="address-data">Adress 41</p>
                            <span class="tabel-zone">Zone, City</span>
                          </td>
                          <td>1234</td>
                          <td>
                            <div class="tableBadge">
                              <span class="tableBadge-schedule badge">
                              See update
                              </span>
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
                            </div>
                          </td>
                          <td>
                            <div class="progress">
                              <div
                                class="progress-bar bg-success "
                                role="progressbar"
                                aria-valuenow="100"
                                aria-valuemin="0"
                                aria-valuemax="100"
                              ></div>
                            </div>
                            <span className="tabel-zone">100%</span>
                          </td>
                          <td>16 hours ago</td>
                          <td>
                            <Dropdown className="action-dropdown">
                              <Dropdown.Toggle variant="" id="dropdown-basic">
                                {" "}
                                Action{" "}
                              </Dropdown.Toggle>
                              <Dropdown.Menu>
                                {CheckIsItAccessible("view", "location") ? (
                                  <Dropdown.Item href="#">View</Dropdown.Item>
                                ) : (
                                  ""
                                )}
                                {CheckIsItAccessible("change", "location") ? (
                                  <Dropdown.Item href="#">Edit </Dropdown.Item>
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
                          <td>B135</td>
                          <td>Surface - 660 L</td>
                          <td>
                            <p class="address-data">Adress 41</p>
                            <span class="tabel-zone">Zone, City</span>
                          </td>
                          <td>1234</td>
                          <td>
                          <div class="tableBadge">
                              <span class="tableBadge-schedule badge">
                                See update
                              </span>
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
                            </div>
                          </td>
                          <td>
                            <div class="progress">
                              <div
                                class="progress-bar  bg-danger"
                                role="progressbar"
                                aria-valuenow="100"
                                aria-valuemin="0"
                                aria-valuemax="100"
                              ></div>
                            </div>
                            <span className="tabel-zone">100%</span>
                          </td>
                          <td>16 hours ago</td>
                          <td>
                            <Dropdown className="action-dropdown">
                              <Dropdown.Toggle variant="" id="dropdown-basic">
                                {" "}
                                Action{" "}
                              </Dropdown.Toggle>
                              <Dropdown.Menu>
                                {CheckIsItAccessible("view", "location") ? (
                                  <Dropdown.Item href="#">View</Dropdown.Item>
                                ) : (
                                  ""
                                )}
                                {CheckIsItAccessible("change", "location") ? (
                                  <Dropdown.Item href="#">Edit </Dropdown.Item>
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
                          <td>B135</td>
                          <td>Surface - 660 L</td>
                          <td>
                            <p class="address-data">Adress 41</p>
                            <span class="tabel-zone">Zone, City</span>
                          </td>
                          <td>1234</td>
                          <td className="customer-list mb-1">
                          <div class="tableBadge">
                              <span class="tableBadge-schedule badge">
                                See update
                              </span>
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
                            </div>
                          </td>
                          <td>
                            <div class="progress">
                              <div
                                class="progress-bar bg-warning"
                                role="progressbar"
                                aria-valuenow="100"
                                aria-valuemin="0"
                                aria-valuemax="100"
                              ></div>
                            </div>
                            <span className="tabel-zone">100%</span>
                          </td>
                          <td>16 hours ago</td>
                          <td>
                            <Dropdown className="action-dropdown">
                              <Dropdown.Toggle variant="" id="dropdown-basic">
                                {" "}
                                Action{" "}
                              </Dropdown.Toggle>
                              <Dropdown.Menu>
                                {CheckIsItAccessible("view", "location") ? (
                                  <Dropdown.Item href="#">View</Dropdown.Item>
                                ) : (
                                  ""
                                )}
                                {CheckIsItAccessible("change", "location") ? (
                                  <Dropdown.Item href="#">Edit </Dropdown.Item>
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
                          <td>B135</td>
                          <td>Surface - 660 L</td>
                          <td>
                            <p class="address-data">Adress 41</p>
                            <span class="tabel-zone">Zone, City</span>
                          </td>
                          <td>1234</td>
                          <td>
                          <div class="tableBadge">
                              <span class="tableBadge-schedule badge">
                                See update
                              </span>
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
                            </div>
                          </td>
                          <td>
                            <div class="progress">
                              <div
                                class="progress-bar bg-danger "
                                role="progressbar"
                                aria-valuenow="100"
                                aria-valuemin="0"
                                aria-valuemax="100"
                              ></div>
                            </div>
                            <span className="tabel-zone">100%</span>

                          </td>
                          <td>16 hours ago</td>
                          <td>
                            <Dropdown className="action-dropdown">
                              <Dropdown.Toggle variant="" id="dropdown-basic">
                                {" "}
                                Action{" "}
                              </Dropdown.Toggle>
                              <Dropdown.Menu>
                                {CheckIsItAccessible("view", "location") ? (
                                  <Dropdown.Item href="#">View</Dropdown.Item>
                                ) : (
                                  ""
                                )}
                                {CheckIsItAccessible("change", "location") ? (
                                  <Dropdown.Item href="#">Edit </Dropdown.Item>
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
                          <td>B135</td>
                          <td>Surface - 660 L</td>
                          <td>
                            <p class="address-data">Adress 41</p>
                            <span class="tabel-zone">Zone, City</span>
                          </td>
                          <td>1234</td>
                          <td>
                          <div class="tableBadge">
                              <span class="tableBadge-schedule badge">
                                See update
                              </span>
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
                            </div>
                          </td>
                          <td>
                            <div class="progress">
                              <div
                                class="progress-bar  bg-success"
                                role="progressbar"
                                aria-valuenow="100"
                                aria-valuemin="0"
                                aria-valuemax="100"
                              ></div>
                              
                            </div>
                            <span className="tabel-zone">100%</span>
                          </td>
                          <td>16 hours ago</td>
                          <td>
                            <Dropdown className="action-dropdown">
                              <Dropdown.Toggle variant="" id="dropdown-basic">
                                {" "}
                                Action{" "}
                              </Dropdown.Toggle>
                              <Dropdown.Menu>
                                {CheckIsItAccessible("view", "location") ? (
                                  <Dropdown.Item href="#">View</Dropdown.Item>
                                ) : (
                                  ""
                                )}
                                {CheckIsItAccessible("change", "location") ? (
                                  <Dropdown.Item href="#">Edit </Dropdown.Item>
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
                          <td colspan="9">
                            <div class="no-record-found">
                              <p>no record found</p>
                            </div>
                          </td>
                        </tr>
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
              {/* =============================== */}
              {/* View Container start*/}

              {/* <div class="modal-dialog">
                <div class="modal-content">
                  <div class="modal-header">
                    <div class="modal-title h4">View Container</div>
                    <button
                      type="button"
                      class="btn-close"
                      aria-label="Close"
                    ></button>
                  </div>
                  <div class="modal-body">
                    <form class="">
                      <div class="row">
                        <div class="col-lg-6">
                          <div class="mb-3">
                            <label class="form-label" for="">
                              Container ID<span class="require-star">*</span>
                            </label>
                            <input
                              placeholder=""
                              type="name"
                              readonly=""
                              id=""
                              class="form-control"
                              value="B135"
                            />
                          </div>
                        </div>
                        <div class="col-lg-6">
                          <div class="mb-3">
                            <label class="form-label" for="">
                              Type <span class="require-star">*</span>{" "}
                            </label>
                            <input
                              placeholder=""
                              type="name"
                              readonly=""
                              id=""
                              class="form-control"
                              value="Surface - 660 L"
                            />
                          </div>
                        </div>
                        <div class="col-lg-6">
                          <div class="mb-3">
                            <label class="form-label" for="">
                              Sensor ID<span class="require-star">*</span>
                            </label>
                            <input
                              placeholder=""
                              type="name"
                              readonly=""
                              id=""
                              class="form-control"
                              value="4545-4564-5646"
                            />
                          </div>
                        </div>
                        <div class="col-lg-6">
                          <div class="mb-3">
                            <label class="form-label" for="">
                              Waste Fraction<span class="require-star">*</span>{" "}
                            </label>
                            <input
                              placeholder=""
                              type="name"
                              readonly=""
                              id=""
                              class="form-control"
                              value="Household"
                            />
                          </div>
                        </div>
                        <div class="col-lg-12 d-flex">
                          <div className="col-lg-6 pe-2 ">
                            <div class="mb-3 ">
                              <label class="form-label" for="">
                                Container Map{" "}
                                <span class="require-star">*</span>{" "}
                              </label>
                            </div>
                          </div>
                          <div className="col-lg-6 ps-3">
                            <div class="mb-3 ">
                              <label class="form-label" for="">
                                City<span class="require-star">*</span>{" "}
                              </label>
                              <input
                                placeholder=""
                                type="name"
                                readonly=""
                                id=""
                                class="form-control"
                                value="City"
                              />
                            </div>
                            <div class="mb-3">
                              <label class="form-label" for="">
                                Zone<span class="require-star">*</span>{" "}
                              </label>
                              <input
                                placeholder=""
                                type="name"
                                readonly=""
                                id=""
                                class="form-control"
                                value="Zone"
                              />
                            </div>
                            <div class="mb-3">
                              <label class="form-label" for="">
                                Location
                                <span class="require-star">*</span>{" "}
                              </label>
                              <input
                                placeholder=""
                                type="name"
                                readonly=""
                                id=""
                                class="form-control"
                                value="Location"
                              />
                            </div>
                            <div class="mb-3">
                              <label class="form-label" for="">
                                Address
                                <span class="require-star">*</span>{" "}
                              </label>
                              <input
                                placeholder=""
                                type="name"
                                readonly=""
                                id=""
                                class="form-control"
                                value="Adress 43,56768"
                              />
                            </div>
                          </div>
                        </div>
                        <div class="col-lg-6">
                          <div class="mb-3">
                            <label class="form-label" for="">
                              Linked Vehicle(S)
                            </label>
                            <input
                              placeholder=""
                              type="name"
                              readonly=""
                              id=""
                              class="form-control"
                              value="45GFHFFG,DSFSGRG, FSFSFSE"
                            />
                          </div>
                        </div>
                        <div class="col-lg-6">
                          <div class="mb-3">
                            <label class="form-label" for="">
                              Linked Customer(S)
                            </label>
                            <input
                              placeholder=""
                              type="name"
                              readonly=""
                              id=""
                              class="form-control"
                              value="Customer A"
                            />
                          </div>
                        </div>
                        <div class="row">
                          <div class="col-lg-12">
                            <div class="working-schedule-text mt-3">
                              <p>COLLECTION LOG</p>
                            </div>
                            <div class="mb-3 row">
                              <div class="col-lg-6">
                                <div class="mb-3">
                                  <label class="form-label" for="">
                                    Last Collection
                                  </label>
                                  <input
                                    placeholder=""
                                    type="name"
                                    readonly=""
                                    id=""
                                    class="form-control"
                                    value="23/01/2023 12:00pm"
                                  />
                                </div>
                              </div>
                              <div class="col-lg-6">
                                <div class="working-schedule-text pt-3">
                                  <p className="mt-4">
                                    0ne Day and 34 minutes ago
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div class="col-lg-6">
                          <div class="mb-3">
                            <label class="form-label" for="">
                              By Vehicle
                            </label>
                            <input
                              placeholder=""
                              type="name"
                              readonly=""
                              id=""
                              class="form-control"
                              value="4564646"
                            />
                          </div>
                        </div>
                        <div class="col-lg-6">
                          <div class="mb-3">
                            <label class="form-label" for="">
                              By Driver
                            </label>
                            <input
                              placeholder=""
                              type="name"
                              readonly=""
                              id=""
                              class="form-control"
                              value="Mark Cuban"
                            />
                          </div>
                        </div>
                        <div class="col-lg-6">
                          <div class="mb-3">
                            <label class="form-label" for="">
                              Status
                            </label>
                            <div class="viwe progress">
                              <div
                                class="progress-bar bg-success "
                                role="progressbar"
                                aria-valuenow="100"
                                aria-valuemin="0"
                                aria-valuemax="100"
                              ></div>
                            </div>
                          </div>
                        </div>
                        <div class="col-lg-6">
                          <div class="mb-3">
                            <label class="form-label" for="">
                              Operational Status
                            </label>
                            <input
                              placeholder=""
                              type="name"
                              readonly=""
                              id=""
                              class="form-control"
                              value="Available"
                            />
                          </div>
                        </div>
                        <div class="col-lg-12">
                          <div class="working-schedule-text mt-3">
                            <p>workplan</p>
                          </div>
                          <div class="mb-3 row">
                            <div class="col-lg-6">
                              <div class="mb-3">
                                <label class="form-label" for="">
                                  Workplan
                                </label>
                                <input
                                  placeholder=""
                                  type="name"
                                  readonly=""
                                  id=""
                                  class="form-control"
                                  value="Workplan B135 plan A"
                                />
                              </div>
                            </div>
                            <div class="col-lg-6">
                              <div class="working-schedule-text pt-3">
                                <a href="#">
                                  <img src="src/assets/images/Vector (1).png" />
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div class="col-lg-6">
                          <div class="mb-3">
                            <label class="form-label" for="">
                              Container Collection Days
                            </label>
                            <div class="col-lg-12">
                              <ul class="weekblock">
                                <li class="week-item active">
                                  <span class="week-link">
                                    s
                                    
                                  </span>
                                </li>
                                <li class="week-item active">
                                  <span class="week-link">
                                    M
                                    
                                  </span>
                                </li>
                                <li class="week-item active">
                                  <span class="week-link">
                                    T
                                   
                                  </span>
                                </li>
                                <li class="week-item active">
                                  <span class="week-link">
                                    W
                                   
                                  </span>
                                </li>
                                <li class="week-item active">
                                  <span class="week-link">
                                    T
                                    
                                  </span>
                                </li>
                                <li class="week-item active">
                                  <span class="week-link">
                                    F
                                    
                                  </span>
                                </li>
                                <li class="week-item active">
                                  <span class="week-link">
                                    S
                                   
                                  </span>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    </form>
                  </div>
                  <div class="modal-footer">
                    <div class="model-footer-left">
                      <button type="button" class="btn-null btn">
                        Cancel
                      </button>
                    </div>
                    <div class="model-footer-right">
                      <button type="button" class="btn-outline btn">
                        Delete
                      </button>
                      <button type="button" class="btn-fill btn">
                        Edit
                      </button>
                    </div>
                  </div>
                </div>
              </div> */}

              {/* View Container  end*/}
              {/* =================================================== */}
              {/* Edit Container start */}

              {/* <div class="modal-dialog">
                <div class="modal-content">
                  <div class="modal-header">
                    <div class="modal-title h4">Edit Container</div>
                    <button
                      type="button"
                      class="btn-close"
                      aria-label="Close"
                    ></button>
                  </div>
                  <div class="modal-body">
                    <form class="">
                      <div class="row">
                        <div class="col-lg-6">
                          <div class="mb-3">
                            <label class="form-label" for="">
                              Container ID<span class="require-star">*</span>
                            </label>
                            <input
                              placeholder=""
                              type="name"
                              readonly=""
                              id=""
                              class="form-control"
                              value="B135"
                            />
                          </div>
                        </div>
                        <div class="col-lg-6">
                          <div class="mb-3">
                            <label class="form-label" for="">
                              Type <span class="require-star">*</span>{" "}
                            </label>
                            <input
                              placeholder=""
                              type="name"
                              readonly=""
                              id=""
                              class="form-control"
                              value="Surface - 660 L"
                            />
                          </div>
                        </div>
                        <div class="col-lg-6">
                          <div class="mb-3">
                            <label class="form-label" for="">
                              Sensor ID<span class="require-star">*</span>
                            </label>
                            <input
                              placeholder=""
                              type="name"
                              readonly=""
                              id=""
                              class="form-control"
                              value="4545-4564-5646"
                            />
                          </div>
                        </div>
                        <div class="col-lg-6">
                          <div class="mb-3">
                            <label class="form-label" for="">
                              Waste Fraction<span class="require-star">*</span>{" "}
                            </label>
                            <input
                              placeholder=""
                              type="name"
                              readonly=""
                              id=""
                              class="form-control"
                              value="Household"
                            />
                          </div>
                        </div>
                        <div class="col-lg-12 d-flex">
                          <div className="col-lg-6 pe-2 ">
                            <div class="mb-3 ">
                              <label class="form-label" for="">
                                Container Map{" "}
                                <span class="require-star">*</span>{" "}
                              </label>
                            </div>
                          </div>
                          <div className="col-lg-6 ps-3">
                            <div class="mb-3 ">
                              <label class="form-label" for="">
                                City<span class="require-star">*</span>{" "}
                              </label>
                              <div class="CustomMultiSelect_custom_select_box__Dw+CY"><div class="CustomMultiSelect_selected_item_list__PLbn2"></div><input placeholder="Select" type="text" id="" class="CustomMultiSelect_custom_select_input__N-hNZ form-control" value=""/></div>
                            </div>
                            <div class="mb-3">
                              <label class="form-label" for="">
                                Zone<span class="require-star">*</span>{" "}
                              </label>
                              <div class="CustomMultiSelect_custom_select_box__Dw+CY"><div class="CustomMultiSelect_selected_item_list__PLbn2"></div><input placeholder="Select" type="text" id="" class="CustomMultiSelect_custom_select_input__N-hNZ form-control" value=""/></div>
                            </div>
                            <div class="mb-3">
                              <label class="form-label" for="">
                                Location
                                <span class="require-star">*</span>{" "}
                              </label>
                              <div class="CustomMultiSelect_custom_select_box__Dw+CY"><div class="CustomMultiSelect_selected_item_list__PLbn2"></div><input placeholder="Select" type="text" id="" class="CustomMultiSelect_custom_select_input__N-hNZ form-control" value=""/></div>
                            </div>
                            <div class="mb-3">
                              <label class="form-label" for="">
                                Address
                                <span class="require-star">*</span>{" "}
                              </label>
                              <input
                                placeholder=""
                                type="text"
                                readonly=""
                                id=""
                                class="form-control"
                                value="Adress 43,56768"
                              />
                            </div>
                          </div>
                        </div>
                        <div class="col-lg-12">
                          <div class="mb-3">
                            <label class="form-label" for="">
                              Linked Vehicle(S)
                            </label>
                            <div class="CustomMultiSelect_custom_select_box__Dw+CY"><div class="CustomMultiSelect_selected_item_list__PLbn2"></div><input placeholder="Select" type="text" id="" class="CustomMultiSelect_custom_select_input__N-hNZ form-control" value=""/></div>
                          </div>
                        </div>
                        <div class="col-lg-12">
                          <div class="mb-3">
                            <label class="form-label" for="">
                              Linked Customer(S)
                            </label>
                            <div class="CustomMultiSelect_custom_select_box__Dw+CY"><div class="CustomMultiSelect_selected_item_list__PLbn2"></div><input placeholder="Select" type="text" id="" class="CustomMultiSelect_custom_select_input__N-hNZ form-control" value=""/></div>
                          </div>
                        </div>
                        <div className="col-lg-6 pe-2 ">
                        <div class="mb-3"><label class="form-label" for="">Operational Status</label><select class="form-select" id=""><option value="">Select status</option><option value="">abc</option><option value="">abc</option><option value="">abc</option></select></div>
                          </div>
                        

                  
                        <div class="col-lg-12">
                          <div class="working-schedule-text mt-3">
                            <p>workplan</p>
                          </div>
                          <div class="mb-3 row">
                            <div class="col-lg-6">
                            <div class="mb-3"><label class="form-label" for="">Workplan</label><select class="form-select" id=""><option value="">Workplan B135 plan A</option><option value="">abc</option><option value="">abc</option><option value="">abc</option></select></div>
                            </div>
                            <div class="col-lg-6">
                              <div class="working-schedule-text pt-3">
                                <a href="#">
                                  <img src="src/assets/images/Vector (1).png" />
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div class="col-lg-6">
                          <div class="mb-3">
                            <label class="form-label" for="">
                              Container Collection Days
                            </label>
                            <div class="col-lg-12">
                              <ul class="weekblock">
                                <li class="week-item active">
                                  <span class="week-link">
                                    s
                                    
                                  </span>
                                </li>
                                <li class="week-item active">
                                  <span class="week-link">
                                    M
                                    
                                  </span>
                                </li>
                                <li class="week-item active">
                                  <span class="week-link">
                                    T
                                   
                                  </span>
                                </li>
                                <li class="week-item active">
                                  <span class="week-link">
                                    W
                                   
                                  </span>
                                </li>
                                <li class="week-item active">
                                  <span class="week-link">
                                    T
                                    
                                  </span>
                                </li>
                                <li class="week-item active">
                                  <span class="week-link">
                                    F
                                    
                                  </span>
                                </li>
                                <li class="week-item active">
                                  <span class="week-link">
                                    S
                                   
                                  </span>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    </form>
                  </div>
                  <div class="modal-footer">
                    <div class="model-footer-left">
                      <button type="button" class="btn-null btn">
                        Cancel
                      </button>
                    </div>
                    <div class="model-footer-right">
                      <button type="button" class="btn-outline btn">
                        Delete
                      </button>
                      <button type="button" class="btn-fill btn">
                        Edit
                      </button>
                    </div>
                  </div>
                </div>
              </div> */}

              {/* Edit Container end */}
              {/* =================================================== */}
              {/* Add New Container  start */}

              {/* <div class="modal-dialog">
                <div class="modal-content">
                  <div class="modal-header">
                    <div class="modal-title h4">Add New Container</div>
                    <button
                      type="button"
                      class="btn-close"
                      aria-label="Close"
                    ></button>
                  </div>
                  <div class="modal-body">
                    <form class="">
                      <div class="row">
                        <div class="col-lg-6">
                          <div class="mb-3">
                            <label class="form-label" for="">
                              Container ID<span class="require-star">*</span>
                            </label>
                            <input
                              placeholder=""
                              type="name"
                              readonly=""
                              id=""
                              class="form-control"
                              value="B135"
                            />
                          </div>
                        </div>
                        <div class="col-lg-6">
                          <div class="mb-3">
                            <label class="form-label" for="">
                              Type <span class="require-star">*</span>{" "}
                            </label>
                            <input
                              placeholder=""
                              type="name"
                              readonly=""
                              id=""
                              class="form-control"
                              value="Surface - 660 L"
                            />
                          </div>
                        </div>
                        <div class="col-lg-6">
                          <div class="mb-3">
                            <label class="form-label" for="">
                              Sensor ID<span class="require-star">*</span>
                            </label>
                            <input
                              placeholder=""
                              type="name"
                              readonly=""
                              id=""
                              class="form-control"
                              value="4545-4564-5646"
                            />
                          </div>
                        </div>
                        <div class="col-lg-6">
                          <div class="mb-3">
                            <label class="form-label" for="">
                              Waste Fraction<span class="require-star">*</span>{" "}
                            </label>
                            <input
                              placeholder=""
                              type="name"
                              readonly=""
                              id=""
                              class="form-control"
                              value="Household"
                            />
                          </div>
                        </div>
                        <div class="col-lg-6">
                          <div class="mb-3 ">
                            <label class="form-label" for="">
                              City<span class="require-star">*</span>{" "}
                            </label>
                            <div class="CustomMultiSelect_custom_select_box__Dw+CY">
                              <div class="CustomMultiSelect_selected_item_list__PLbn2"></div>
                              <input
                                placeholder="Select"
                                type="text"
                                id=""
                                class="CustomMultiSelect_custom_select_input__N-hNZ form-control"
                                value=""
                              />
                            </div>
                          </div>
                        </div>
                        <div class="col-lg-6">
                          <div class="mb-3">
                            <label class="form-label" for="">
                              Zone<span class="require-star">*</span>{" "}
                            </label>
                            <div class="CustomMultiSelect_custom_select_box__Dw+CY">
                              <div class="CustomMultiSelect_selected_item_list__PLbn2"></div>
                              <input
                                placeholder="Select"
                                type="text"
                                id=""
                                class="CustomMultiSelect_custom_select_input__N-hNZ form-control"
                                value=""
                              />
                            </div>
                          </div>
                        </div>
                        <div class="col-lg-6">
                          <div class="mb-3">
                            <label class="form-label" for="">
                              Location
                              <span class="require-star">*</span>{" "}
                            </label>
                            <div class="CustomMultiSelect_custom_select_box__Dw+CY">
                              <div class="CustomMultiSelect_selected_item_list__PLbn2"></div>
                              <input
                                placeholder="Select"
                                type="text"
                                id=""
                                class="CustomMultiSelect_custom_select_input__N-hNZ form-control"
                                value=""
                              />
                            </div>
                          </div>
                        </div>
                        <div class="col-lg-12">
                          <div class="mb-3">
                            <label class="form-label" for="">
                              Container Map
                              <span class="require-star">*</span>{" "}
                            </label>
                            <div class="CustomMultiSelect_custom_select_box__Dw+CY">
                              <div class="CustomMultiSelect_selected_item_list__PLbn2"></div>
                              <input
                                placeholder="Select"
                                type="text"
                                id=""
                                class=" form-control"
                                value=""
                              />
                            </div>
                          </div>
                        </div>
                        <p className="map-container">
                          Drag n’ drop the pin on map to select address
                        </p>

                        <div class="form-floating col-lg-12">
                          <textarea
                            placeholder="Short Description Here (50 words)"
                            id="floatingTextarea2"
                            class="form-control"
                          ></textarea>
                          <label for="floatingTextarea2"></label>
                        </div>
                        <div class="col-lg-12">
                          <div class="mb-3">
                            <label class="form-label" for="">
                              Linked Vehicle(S)
                            </label>
                            <div class="CustomMultiSelect_custom_select_box__Dw+CY">
                              <div class="CustomMultiSelect_selected_item_list__PLbn2"></div>
                              <input
                                placeholder="Select"
                                type="text"
                                id=""
                                class="CustomMultiSelect_custom_select_input__N-hNZ form-control"
                                value=""
                              />
                            </div>
                          </div>
                        </div>
                        <div class="col-lg-12">
                          <div class="mb-3">
                            <label class="form-label" for="">
                              Linked Customer(S)
                            </label>
                            <div class="CustomMultiSelect_custom_select_box__Dw+CY">
                              <div class="CustomMultiSelect_selected_item_list__PLbn2"></div>
                              <input
                                placeholder="Select"
                                type="text"
                                id=""
                                class="CustomMultiSelect_custom_select_input__N-hNZ form-control"
                                value=""
                              />
                            </div>
                          </div>
                        </div>
                        <div className="col-lg-6 pe-2 ">
                          <div class="mb-3">
                            <label class="form-label" for="">
                              Operational Status
                            </label>
                            <select class="form-select" id="">
                              <option value="">Select status</option>
                              <option value="">abc</option>
                              <option value="">abc</option>
                              <option value="">abc</option>
                            </select>
                          </div>
                        </div>

                        <div class="col-lg-12">
                          <div class="working-schedule-text mt-3">
                            <p>workplan</p>
                          </div>
                          <div class="mb-3 row">
                            <div class="col-lg-6">
                              <div class="mb-3">
                                <label class="form-label" for="">
                                  Workplan
                                </label>
                                <select class="form-select" id="">
                                  <option value="">Workplan B135 plan A</option>
                                  <option value="">abc</option>
                                  <option value="">abc</option>
                                  <option value="">abc</option>
                                </select>
                              </div>
                            </div>
                            <div class="my-3 col-lg-6">
                              <p class="model-text-details">
                                Edit New Workplan>{" "}
                              </p>
                            </div>
                          </div>
                        </div>
                        <div class="col-lg-6">
                          <div class="mb-3">
                            <label class="form-label" for="">
                              Container Collection Days
                            </label>
                            <div class="col-lg-12">
                              <ul class="weekblock">
                                <li class="week-item active">
                                  <span class="week-link">s</span>
                                </li>
                                <li class="week-item active">
                                  <span class="week-link">M</span>
                                </li>
                                <li class="week-item active">
                                  <span class="week-link">T</span>
                                </li>
                                <li class="week-item active">
                                  <span class="week-link">W</span>
                                </li>
                                <li class="week-item active">
                                  <span class="week-link">T</span>
                                </li>
                                <li class="week-item active">
                                  <span class="week-link">F</span>
                                </li>
                                <li class="week-item active">
                                  <span class="week-link">S</span>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    </form>
                  </div>
                  <div class="modal-footer">
                    <div class="model-footer-left">
                      <button type="button" class="btn-null btn">
                        Cancel
                      </button>
                    </div>
                    <div class="model-footer-right">
                      <button type="button" class="btn-outline btn">
                        Delete
                      </button>
                      <button type="button" class="btn-fill btn">
                        Edit
                      </button>
                    </div>
                  </div>
                </div>
              </div> */}

              {/* Add New Container end */}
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
