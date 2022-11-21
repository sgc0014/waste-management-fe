import React, { useEffect, useState } from "react";
import {
  Col,
  Row,
  Form,
  Container,
  Button,
  Nav,
  Modal,
  Table,
  Badge,
  Dropdown,
  SplitButton,
} from "react-bootstrap";
import { Buffer } from 'buffer';
import type from "react-bootstrap/Form";
import bellIcon from "../../assets/images/bell.svg";
import chart from "../../../src/assets/images/chart.svg";
import addIcon from "../../../src/assets/images/add.svg";
import mapFilter from "../../assets/images/map-filter.svg";
import avtimer from "../../assets/images/avtimer.svg";
import mapImage from "../../assets/images/map-img.png";
import widgets from "../../assets/images/widgets.svg";
import insert from "../../assets/images/insert_charts.png";
import colorimg from "../../assets/images/color-img.png";
import position from "../../assets/images/position-img.png";
import capacity from "../../assets/images/capacity-img.png";
import bookmarks from "../../assets/images/bookmarks.svg";
import bookmarkadd from "../../assets/images/bookmarkadd.svg";
import workingChart from "../../assets/images/working-hours.png";
import upArrow from "../../assets/images/up-arrow.svg";
import moreView from "../../assets/images/more_vert.svg";
import searchIcon from "../../assets/images/search_icon.svg";
import taskNav from "../../assets/images/dashboard-task-nav.svg";
import taskGroup from "../../assets/images/task-groups.svg";
import taskCar from "../../assets/images/task-car.svg";
import taskLine from "../../assets/images/task-line.svg";
import taskClock from "../../assets/images/task-clock.svg";
import rightArrow from "../../assets/images/right-arrow.svg";
import statusChart from "../../assets/images/status-chart.svg";
import workingHoursChart from "../../assets/images/Working-hours-chart.svg";
import chartIcon from "../../assets/images/chart-icon.svg";
import settingIcon from "../../assets/images/settings.svg";

import FloatingLabel from "react-bootstrap/FloatingLabel";
import { DataTable } from "../../Components";
import Header from "../../Components/Header";
import { IoNotificationsSharp } from "react-icons/io5";
import { MdOutlineAdd } from "react-icons/md";
import { RiBarChartLine } from "react-icons/ri";
import { BiSearch } from "react-icons/bi";
import { AiOutlineSetting } from "react-icons/ai";
import { RiDeleteBin6Line } from "react-icons/ri";
import { HiFilter } from "react-icons/hi";
import { FiChevronRight } from "react-icons/fi";
import { MdChevronLeft } from "react-icons/md";
import ImportCSV from "../../assets/images/Import-CSV.svg";
import { PowerBIEmbed } from "powerbi-client-react";
import { models } from "powerbi-client";
import axios from "axios";
import "../../Css/Dashboard.css";
import { colors } from "@material-ui/core";
import { getPowerAPIToken } from "../../Redux/Action/userAction.js";
import { useDispatch, useSelector } from "react-redux";

const ReportId = "1b0c79ae-35f2-474a-81bb-150bd23b4971";

function Dashboard(props) {
  const dispatch = useDispatch();
  const { show, handleClose, handleShow } = props;
  const { PowerBIToken } = useSelector((state) => state.userReducer);

  const [showDeleteModal, deleteModaSetShow] = useState(false);
  const [viewVehicleShow, setViewShow] = useState(false);
  const [showText, setShowText] = useState(false);
  const [EmbedUrl, setEmbedUrl] = useState("");
  const [EmbedData, setEmbedData] = useState({});
  const [Filter, setFilter] = useState({});

  const viewVehicleHandleClose = () => setViewShow(false);
  const viewVehicleHandleShow = () => setViewShow(true);
  const deleteModalHandleClose = () => deleteModaSetShow(false);
  const deleteModalhandleShow = () => deleteModaSetShow(true);
  const schedule = () => setShowText(!false);

  useEffect(() => {
    dispatch(getPowerAPIToken());
    let base64Url = localStorage.getItem("token").split('.')[1]; // token you get
    let base64 = base64Url.replace('-', '+').replace('_', '/');
    let decodedData = JSON.parse(Buffer.from(base64, 'base64').toString('binary'));
    const User_Id = decodedData?.user_id;
    var retrievedData = localStorage.getItem("licence_plate");
    var valuearray = [];
    if (retrievedData) {
      valuearray = JSON.parse(retrievedData);
    }
    const filter = {
      $schema: "http://powerbi.com/product/schema#basic",
      target: {
        table: "waste-management-csv",
        column: "license_plate_id"
      },
      operator: "In",
      values: valuearray
    };
    setFilter({ ...filter });
  }, []);

  useEffect(() => {
    if (PowerBIToken?.data) {
      console.log("powerBI data ==> ", PowerBIToken);
      let embedData = {
        type: "report", // Supported types: report, dashboard, tile, visual and qna
        id: "1b0c79ae-35f2-474a-81bb-150bd23b4971",
        embedUrl:
          "https://app.powerbi.com/reportEmbed?reportId=1b0c79ae-35f2-474a-81bb-150bd23b4971&groupId=bf32a6c6-e386-4548-ba89-895170a4644f&pageName=ReportSection23e78651ef2b2f1a9db5&navContentPaneEnabled=false",
        accessToken: PowerBIToken?.data?.access_token,
        tokenType: models.TokenType.Aad,
        settings: {
          panes: {
            filters: {
              expanded: false,
              visible: true,
            },
          },
        },
      };

      if (localStorage.getItem("role") !== 'admin' && Filter?.values) {
        embedData.filters = [Filter];
      }

      setEmbedData({ ...embedData });
    }
  }, [PowerBIToken, Filter]);

  console.log("embed Data ==> ", EmbedData);

  return (
    <>
      <div className="dashboard-view">
        <Container fluid>
          <Row>
            <Col lg={12}>
              <Header />
            </Col>
            <Col lg={12}>
              <Modal
                className="new-wastemgmt-model new-vehicle"
                show={show}
                onHide={handleClose}
              >
                <Modal.Header closeButton>
                  <Modal.Title>Add New Vehicle</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Form>
                    <Row>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Vehicle Name<span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Control type="name" placeholder="" />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Type{" "}
                            <span className="require-star" pl>
                              *
                            </span>{" "}
                          </Form.Label>
                          <Form.Select>
                            <option>Default select</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            License Plate{" "}
                            <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Control
                            type="name"
                            placeholder="4545-4564-5646"
                          />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Vehicle Identification Number (VIN)
                            <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Control type="name" placeholder="" />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Link City <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Select>
                            <option>Default select</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>Assign to Customer</Form.Label>
                          <Form.Control type="name" placeholder="" />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>Status</Form.Label>
                          <Form.Select>
                            <option>Default select</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Link Object
                            <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Select>
                            <option>Default select</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <div className="custom-input-box">
                        <Row>
                          <Col lg={6}>
                            <Form.Group className="mb-3" controlId="">
                              <Form.Label>Link Location Type</Form.Label>
                              <Form.Select>
                                <option>Default select</option>
                              </Form.Select>
                            </Form.Group>
                          </Col>
                          <Col lg={6}>
                            <Form.Group className="mb-3" controlId="">
                              <Form.Label>Link Location</Form.Label>
                              <Form.Select>
                                <option>Default select</option>
                              </Form.Select>
                            </Form.Group>
                          </Col>
                          <Col lg={6}>
                            <Form.Group className="mb-3" controlId="">
                              <Form.Label>Link Zone</Form.Label>
                              <Form.Select>
                                <option>Default select</option>
                              </Form.Select>
                            </Form.Group>
                          </Col>
                        </Row>
                      </div>
                      <p class="model-fields-title">Driver Information</p>
                      <Col lg={6}>
                        <Form.Group className="my-4" controlId="">
                          <Form.Label>
                            Select Driver
                            <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Select className="custom-select">
                            <option>Default select</option>
                          </Form.Select>
                          <Form.Text className="text-muted">
                            <Nav.Link>
                              <MdOutlineAdd /> add new diver
                            </Nav.Link>{" "}
                          </Form.Text>
                        </Form.Group>
                      </Col>
                      <Row className="mb-3">
                        <Col lg={6}>
                          <div className="working-schedule-text mt-3">
                            <p>Schedule - Working Days/ Hours</p>
                          </div>
                        </Col>
                        <Col lg={6}>
                          <Form.Group
                            className="mb-3 
                            "
                            controlId=""
                          >
                            <Form.Select className="custom-select">
                              <option>Default select</option>
                            </Form.Select>
                          </Form.Group>
                        </Col>
                      </Row>
                      <Row>
                        <Col lg={12}>
                          <div className="schedule-sheet">
                            <Row>
                              <Col lg={3}>
                                <h5 className="schedule-sheet-title">
                                  Working Day
                                </h5>
                              </Col>
                              <Col lg={9}>
                                <h5 className="schedule-sheet-title">
                                  Working Hours
                                </h5>
                              </Col>
                            </Row>
                            <Row className="align-items-center my-3">
                              <Col lg={3}>
                                <div className="working-days-list">
                                  <Form.Check
                                    aria-label="option 1"
                                    label="Sunday"
                                  />
                                </div>
                              </Col>
                              <Col lg={9}>
                                <div className="working-time-slot">
                                  <Form.Group controlId="">
                                    <Form.Label>From</Form.Label>

                                    <Form.Control type="time" placeholder="" />
                                  </Form.Group>
                                  <Form.Group>
                                    <Form.Label>To</Form.Label>

                                    <Form.Control type="time" placeholder=" " />
                                  </Form.Group>

                                  <Nav.Link className="working-days-split-link">
                                    Split Services <FiChevronRight />{" "}
                                  </Nav.Link>
                                </div>
                              </Col>
                            </Row>
                            <Row className="align-items-center my-3">
                              <Col lg={3}>
                                <div className="working-days-list">
                                  <Form.Check
                                    aria-label="option 1"
                                    label="Monday"
                                  />
                                </div>
                              </Col>
                              <Col lg={9}>
                                <div className="working-time-slot">
                                  <Form.Group controlId="">
                                    <Form.Label>from</Form.Label>

                                    <Form.Control type="time" placeholder="" />
                                  </Form.Group>
                                  <Form.Group>
                                    <Form.Label>to</Form.Label>

                                    <Form.Control type="time" placeholder=" " />
                                  </Form.Group>
                                  <Form.Group>
                                    <Form.Label>and</Form.Label>

                                    <Form.Control type="time" placeholder=" " />
                                  </Form.Group>
                                  <Form.Group>
                                    <Form.Label>to</Form.Label>

                                    <Form.Control type="time" placeholder=" " />
                                  </Form.Group>
                                  <Nav.Link className="working-days-split-link">
                                    <MdChevronLeft /> continuous service{" "}
                                  </Nav.Link>
                                </div>
                              </Col>
                            </Row>
                            <Row className="align-items-center my-3">
                              <Col lg={3}>
                                <div className="working-days-list">
                                  <Form.Check
                                    aria-label="option 1"
                                    label="Tuesday"
                                  />
                                </div>
                              </Col>
                              <Col lg={9}>
                                <div className="working-time-slot">
                                  <Form.Group controlId="">
                                    <Form.Label>From</Form.Label>

                                    <Form.Control type="time" placeholder="" />
                                  </Form.Group>
                                  <Form.Group>
                                    <Form.Label>To</Form.Label>

                                    <Form.Control type="time" placeholder=" " />
                                  </Form.Group>

                                  <Nav.Link className="working-days-split-link">
                                    Split Services <FiChevronRight />{" "}
                                  </Nav.Link>
                                </div>
                              </Col>
                            </Row>
                            <Row className="align-items-center my-3">
                              <Col lg={3}>
                                <div className="working-days-list">
                                  <Form.Check
                                    aria-label="option 1"
                                    label="Wednesday"
                                  />
                                </div>
                              </Col>
                              <Col lg={9}>
                                <div className="working-time-slot">
                                  <Form.Group controlId="">
                                    <Form.Label>From</Form.Label>

                                    <Form.Control type="time" placeholder="" />
                                  </Form.Group>
                                  <Form.Group>
                                    <Form.Label>To</Form.Label>

                                    <Form.Control type="time" placeholder=" " />
                                  </Form.Group>

                                  <Nav.Link className="working-days-split-link">
                                    Split Services <FiChevronRight />{" "}
                                  </Nav.Link>
                                </div>
                              </Col>
                            </Row>
                            <Row className="align-items-center my-3">
                              <Col lg={3}>
                                <div className="working-days-list">
                                  <Form.Check
                                    aria-label="option 1"
                                    label="Sunday"
                                  />
                                </div>
                              </Col>
                              <Col lg={9}>
                                <div className="working-time-slot">
                                  <Form.Group controlId="">
                                    <Form.Label>From</Form.Label>

                                    <Form.Control type="time" placeholder="" />
                                  </Form.Group>
                                  <Form.Group>
                                    <Form.Label>To</Form.Label>

                                    <Form.Control type="time" placeholder=" " />
                                  </Form.Group>

                                  <Nav.Link className="working-days-split-link">
                                    Split Services <FiChevronRight />{" "}
                                  </Nav.Link>
                                </div>
                              </Col>
                            </Row>
                            <Row className="align-items-center my-3">
                              <Col lg={3}>
                                <div className="working-days-list">
                                  <Form.Check
                                    aria-label="option 1"
                                    label="Thursday"
                                  />
                                </div>
                              </Col>
                              <Col lg={9}>
                                <div className="working-time-slot">
                                  <Form.Group controlId="">
                                    <Form.Label>From</Form.Label>

                                    <Form.Control type="time" placeholder="" />
                                  </Form.Group>
                                  <Form.Group>
                                    <Form.Label>To</Form.Label>

                                    <Form.Control type="time" placeholder=" " />
                                  </Form.Group>

                                  <Nav.Link className="working-days-split-link">
                                    Split Services <FiChevronRight />{" "}
                                  </Nav.Link>
                                </div>
                              </Col>
                            </Row>
                            <Row className="align-items-center my-3">
                              <Col lg={3}>
                                <div className="working-days-list">
                                  <Form.Check
                                    aria-label="option 1"
                                    label="Friday"
                                  />
                                </div>
                              </Col>
                              <Col lg={9}>
                                <div className="working-time-slot">
                                  <Form.Group controlId="">
                                    <Form.Label>From</Form.Label>

                                    <Form.Control type="time" placeholder="" />
                                  </Form.Group>
                                  <Form.Group>
                                    <Form.Label>To</Form.Label>

                                    <Form.Control type="time" placeholder=" " />
                                  </Form.Group>

                                  <Nav.Link className="working-days-split-link">
                                    Split Services <FiChevronRight />{" "}
                                  </Nav.Link>
                                </div>
                              </Col>
                            </Row>
                            <Row className="align-items-center my-3">
                              <Col lg={3}>
                                <div className="working-days-list">
                                  <Form.Check
                                    aria-label="option 1"
                                    label="Saturday"
                                  />
                                </div>
                              </Col>
                              <Col lg={9}>
                                <div className="working-time-slot">
                                  <Form.Group controlId="">
                                    <Form.Label>From</Form.Label>

                                    <Form.Control type="time" placeholder="" />
                                  </Form.Group>
                                  <Form.Group>
                                    <Form.Label>To</Form.Label>

                                    <Form.Control type="time" placeholder=" " />
                                  </Form.Group>

                                  <Nav.Link className="working-days-split-link">
                                    Split Services <FiChevronRight />{" "}
                                  </Nav.Link>
                                </div>
                              </Col>
                            </Row>
                            <Row className="align-items-center my-3">
                              <Col lg={3}>
                                <div className="working-days-list">
                                  <Form.Check
                                    aria-label="option 1"
                                    label="Select All"
                                  />
                                </div>
                              </Col>
                            </Row>
                            <Row>
                              <Col lg={12}>
                                <div className="working-schedule-selected">
                                  <h6>Your Selection:</h6>
                                  <p>Sat to Sun: 09:00 - 17:00</p>
                                  <p>Mon: 09:00-12:00 and 15:00 - 17:00</p>
                                  <div className="working-schedule-bottom">
                                    <Button
                                      className="btn save-dark"
                                      variant=""
                                    >
                                      Save
                                    </Button>
                                    <Form.Group
                                      className="working-schedule-name"
                                      controlId=""
                                    >
                                      <Form.Control
                                        className="custom-input"
                                        type="text"
                                        placeholder="Name here"
                                      />
                                    </Form.Group>
                                  </div>
                                </div>
                              </Col>
                            </Row>
                          </div>
                        </Col>
                      </Row>
                    </Row>
                  </Form>
                </Modal.Body>
                <Modal.Footer>
                  <div className="model-footer-left">
                    <Button
                      className="btn-null"
                      variant=""
                      onClick={handleClose}
                    >
                      Cancel
                    </Button>
                  </div>
                  <div className="model-footer-right">
                    <Button className="btn-outline" variant="">
                      Save & Add Another
                    </Button>
                    <Button
                      className="btn-fill"
                      variant=""
                      onClick={handleClose}
                    >
                      Save Place
                    </Button>
                  </div>
                </Modal.Footer>
              </Modal>
            </Col>
          </Row>
          <div className="PowerBiContainer">
            {EmbedData?.id &&
              <PowerBIEmbed
                className="PowerBiContainer"
                embedConfig={EmbedData}
                eventHandlers={
                  new Map([
                    [
                      "loaded",
                      function () {
                        console.log("Report loaded");
                      },
                    ],
                    [
                      "rendered",
                      function () {
                        console.log("Report rendered");
                      },
                    ],
                    [
                      "error",
                      function (event) {
                        console.log(event.detail);
                      },
                    ],
                  ])
                }
                cssClassName={"Embed-container"}
                getEmbeddedComponent={(embeddedReport) => {
                  window.report = embeddedReport;
                }}
              />}
          </div>
          {/* dashboard-search */}
          <div className="dashboard-header my-3 d-none">
            <div className="overview-box">
              <div className="overview-box-title">
                <h3>Overview</h3>
                <p>General Dashboard</p>
              </div>
              <div className="left-search">
                <Form.Group className="search-bar" controlId="formBasicEmail">
                  <Form.Control
                    type="search"
                    placeholder="Search Contract, customer, fleet etc..."
                  />
                  <img src={searchIcon} alt="" />
                  <div className="search-bar-items">
                    <p>Search by</p>
                    <div className="search-items-box">
                      <span className="search-items organization">
                        Organization
                      </span>
                      <span className="search-items project">Project</span>
                      <span className="search-items vehicles">Vehicles</span>
                      <span className="search-items eventType">Event Type</span>
                      <span className="search-items date">Date</span>
                      <span className="search-items rangeDate">
                        Range of date
                      </span>
                    </div>
                  </div>
                </Form.Group>
              </div>
            </div>
          </div>
          {/* dashboard-search-over */}
          {/* dashboard seach 3 */}
          <Row className="d-none">
            <Col lg={4}>
              <div className="task-dashboard">
                <div className="dashboard-task-nav">
                  <img src={taskNav} alt="" />
                </div>
                <h4>Hello, Tyler</h4>
                <p>
                  You have <a href="#">4 tasks</a> to comlete
                </p>
              </div>
              <div className="task-card-box">
                <div className="task-card">
                  <img src={taskGroup} alt="" />
                  <h2>06</h2>
                  <p>Customers</p>
                </div>
                <div className="task-card">
                  <img src={taskCar} alt="" />
                  <h2>06</h2>
                  <p>Customers</p>
                </div>
                <div className="task-card">
                  <img src={taskLine} alt="" />
                  <h2>06</h2>
                  <p>Customers</p>
                </div>
                <div className="task-card">
                  <img src={taskClock} alt="" />
                  <h2>822</h2>
                  <p>Customers</p>
                </div>
              </div>
            </Col>
            <Col lg={8}>
              <Row>
                <Col lg={6}>
                  <div className="status-box">
                    <div className="status-box-header">
                      <h6>Vehicle Status</h6>
                      <div className="status-box-header-left">
                        <Form.Select aria-label="Default select example">
                          <option selected>Last Week</option>
                          <option value="1">One</option>
                          <option value="2">Two</option>
                          <option value="3">Three</option>
                        </Form.Select>
                        <button className="status-filter">
                          <img src={mapFilter} alt="" />
                        </button>
                      </div>
                    </div>
                    <div className="status-box-body">
                      <div className="items-status-wrp">
                        <div className="items-status-box">
                          <div className="items-status-left">
                            <div className="status-view active">05</div>
                            <h6>Active</h6>
                          </div>
                          <div className="items-status-right">
                            <img src={rightArrow} alt="" />
                          </div>
                        </div>
                        <div className="items-status-box">
                          <div className="items-status-left">
                            <div className="status-view inactive">05</div>
                            <h6>inactive</h6>
                          </div>
                          <div className="items-status-right">
                            <img src={rightArrow} alt="" />
                          </div>
                        </div>
                        <div className="items-status-box">
                          <div className="items-status-left">
                            <div className="status-view under-maintenance">
                              05
                            </div>
                            <h6>Active</h6>
                          </div>
                          <div className="items-status-right">
                            <img src={rightArrow} alt="" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Col>
                <Col lg={6}>
                  <div className="status-box">
                    <div className="status-box-header">
                      <h6>Bin Status</h6>
                      <div className="status-box-header-left">
                        <Form.Select aria-label="Default select example">
                          <option selected>Last Week</option>
                          <option value="1">One</option>
                          <option value="2">Two</option>
                          <option value="3">Three</option>
                        </Form.Select>
                        <button className="status-filter">
                          <img src={mapFilter} alt="" />
                        </button>
                      </div>
                    </div>
                    <div className="status-box-body">
                      <div className="items-status-wrp">
                        <div className="items-status-box">
                          <div className="items-status-left">
                            <div className="status-view active">05</div>
                            <h6>Collected</h6>
                          </div>
                          <div className="items-status-right">
                            <img src={rightArrow} alt="" />
                          </div>
                        </div>
                        <div className="items-status-box">
                          <div className="items-status-left">
                            <div className="status-view inactive">05</div>
                            <h6>Not Collected</h6>
                          </div>
                          <div className="items-status-right">
                            <img src={rightArrow} alt="" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Col>
                <Col lg={6} className="mt-4">
                  <div className="status-box">
                    <div className="status-box-header">
                      <h6>Active Vehicles</h6>
                      <div className="status-box-header-left">
                        <Form.Select aria-label="Default select example">
                          <option selected>Last Week</option>
                          <option value="1">One</option>
                          <option value="2">Two</option>
                          <option value="3">Three</option>
                        </Form.Select>
                        <button className="status-filter">
                          <img src={mapFilter} alt="" />
                        </button>
                      </div>
                    </div>
                    <div className="status-box-body">
                      <div className="chart-box">
                        <div className="chart-left">
                          <img src={statusChart} alt="" />
                        </div>
                        <div className="chart-left"></div>
                      </div>
                    </div>
                  </div>
                </Col>
                <Col lg={6} className="mt-4">
                  <div className="status-box">
                    <div className="status-box-header">
                      <h6>Total Lifts</h6>
                      <div className="status-box-header-left">
                        <Form.Select aria-label="Default select example">
                          <option selected>Last Week</option>
                          <option value="1">One</option>
                          <option value="2">Two</option>
                          <option value="3">Three</option>
                        </Form.Select>
                        <button className="status-filter">
                          <img src={mapFilter} alt="" />
                        </button>
                      </div>
                    </div>
                    <div className="status-box-body"></div>
                  </div>
                </Col>
                <Col lg={6} className="mt-4">
                  <div className="status-box">
                    <div className="status-box-header">
                      <h6>Total Collected Lifts</h6>
                      <div className="status-box-header-left">
                        <Form.Select aria-label="Default select example">
                          <option selected>Last Week</option>
                          <option value="1">One</option>
                          <option value="2">Two</option>
                          <option value="3">Three</option>
                        </Form.Select>
                        <button className="status-filter">
                          <img src={mapFilter} alt="" />
                        </button>
                      </div>
                    </div>
                    <div className="status-box-body">
                      <div className="chart-box">
                        <div className="chart-left">
                          <img src={statusChart} alt="" />
                        </div>
                        <div className="chart-left"></div>
                      </div>
                    </div>
                  </div>
                </Col>
              </Row>
            </Col>
          </Row>
          {/* dashboard seach 3 over */}
          {/* 15 01 dashboard seach 4 */}
          <Row className="mt-3 d-none">
            <Col lg={6}>
              <div className="status-box working-status-box">
                <div className="status-box-header">
                  <h6>Total Working Hours</h6>
                  <div className="status-box-header-left">
                    <Form.Select aria-label="Default select example">
                      <option selected>Last Week</option>
                      <option value="1">One</option>
                      <option value="2">Two</option>
                      <option value="3">Three</option>
                    </Form.Select>
                    <button className="status-filter">
                      <img src={mapFilter} alt="" />
                    </button>
                  </div>
                </div>
                <div className="status-box-body">
                  <div>
                    <img src={workingHoursChart} alt="" />
                  </div>
                </div>
              </div>
            </Col>
          </Row>
          {/* 15 01 dashboard seach over */}
        </Container>
      </div>
    </>
  );
}

export default Dashboard;
