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
import addIconColor from "../../assets/images/add-iconColor.svg";
import CustomPagination from "@/CustomPagination";
import { Divider, styled, Typography } from "@mui/material";
import { HiFilter } from "react-icons/hi";
import LayoutContainer from "@/Containers/DashboardLayout";
import { useSelector } from "react-redux";


import notificationFilledSvg from "./../../assets/images/notificationFilledSvg.svg";
import notificationInactiveSvg from "./../../assets/images/notificationInactiveSvg.svg";
import printerSvg from "../../assets/images/printer-filled.svg";
import emailSvg from "../../assets/images/email-filled.svg";
import excelSvg from "../../assets/images/file-excel.svg";
import refreshSvg from "../../assets/images/refresh.svg";
import pencilSvg from "../../assets/images/pencil-outline.svg";
import deleteSvg from "../../assets/images/delete-outline.svg";
import exportSvg from "../../assets/images/export.svg";
import dropdownSvg from "../../assets/images/dropdown_down_arrow.svg";
import { Box, Popper } from "@mui/material";
import { useTheme } from "@mui/material";
import { ExecuteModal } from "./components/ExecuteModal";
import { FilterNotificationModal } from "./components/FilterNotificationModal";
import { CheckIsItAccessible } from "../../Helper";
import { CreateNotificationModal } from "./components/CreateNotificationModal";


let PageSize = 10;

const StyledTypo = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  padding: "7px 15px",
  width: "max-content",
  borderRadius: "5px",
  fontSize: '11px'
}));

const Notifications = () => {
  // const [editUserShow, editUserSetShow] = useState(false);
  const [queryString, setQueryString] = useState("");
  const [currentPage, setcurrentPage] = useState(1);
  const [showExecute, setShowExecute] = React.useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [showNotificationModal, setShowNotificationModal] =
    React.useState(false);
  const theme = useTheme();

  const { total } = useSelector((state) => state.userReducer);

  const handlePageChange = (page) => {
    if (page !== currentPage) {
      setcurrentPage(page);
    }
  };

  const handleNotificationDialog = () => {
    setShowNotificationModal(true);
  };

  return (
    <div>
      <LayoutContainer>
        <div className="dashboard-view">
          <Container fluid>
            <Row>
              <Col lg={12}>
                <div className="dashboard-table-box">
                  {/***
                   * 
                   * 
                   * 
                   * Start:: Table Header 
                   * 
                   *  */}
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

                          }}
                        />
                      </Form.Group>
                      <div className="filter-box">
                        <Button
                          variant=""
                          className="btn btn-filter"
                          onClick={() => setShowFilterModal(!false)}
                        >
                          <HiFilter /> Filter
                        </Button>
                        {showFilterModal === true ? (
                          <FilterNotificationModal
                            onHide={() => setShowFilterModal(false)}
                          />
                        ) : null}
                      </div>
                    </div>
                    <div className="table-top-right">
                      {CheckIsItAccessible("add", "user_data") ? (
                        <Button
                          variant=""
                          className="btn btn-fill"
                          onClick={() => handleNotificationDialog()}
                        >
                          <img src={addIconColor} alt="" /> Create New Alert
                        </Button>
                      ) : (
                        ""
                      )}
                    </div>
                  </div>

                  {/***
                   * 
                   * 
                   * Start:: Table to show notifications
                   * 
                   * 
                   *  */}
                  <div className="dashboard-table user-list-table my-5">
                    <Table responsive>
                      <thead>
                        <tr>
                          <th>
                            <img src={notificationInactiveSvg} alt="notification" />
                          </th>
                          <th>NOTIFICATION NAME</th>
                          <th>CREATED BY</th>
                          <th>CUSTOMER</th>
                          <th>CITIES</th>
                          <th>ZONES</th>
                          <th>LOCATION</th>

                          <th>ASSIGNED TO </th>
                          <th>
                            <Typography sx={{ width: "max-content" }}>
                              DATE & TIME
                            </Typography>
                          </th>
                          <th>
                            <Typography sx={{ width: "100px" }}>
                              SEVERITY
                            </Typography>
                          </th>
                          <th>ACTIONS</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            <img src={notificationFilledSvg} alt="notification" />
                          </td>
                          <td>
                            <Typography sx={{ fontSize: '14px' }}>
                              2453-454534 <br />{" "}
                              <small> Nov 27, 2022, 10:44:44 PM</small>

                            </Typography>
                          </td>
                          <td>User A</td>
                          <td>
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "flex-end",
                                gap: "5px",
                              }}
                            >
                              <Box
                                display={"flex"}
                                gap={"5px"}
                                flexDirection={"column"}
                              >
                                <StyledTypo
                                  sx={{
                                    color: theme.palette.violet.main,
                                    backgroundColor: theme.palette.violet.light,
                                  }}
                                >
                                  Customer1
                                </StyledTypo>
                                <StyledTypo
                                  sx={{
                                    color: theme.palette.violet.main,
                                    backgroundColor: theme.palette.violet.light,
                                  }}
                                >
                                  Customer1
                                </StyledTypo>
                              </Box>{" "}
                              <span>...</span>
                            </Box>
                          </td>
                          <td>
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "flex-end",
                                gap: "5px",
                              }}
                            >
                              {" "}
                              <Box
                                display={"flex"}
                                gap={"5px"}
                                flexDirection={"column"}
                              >
                                <StyledTypo
                                  sx={{
                                    color: theme.palette.blue.main,
                                    backgroundColor: theme.palette.blue.light,
                                  }}
                                >
                                  City A
                                </StyledTypo>
                                <StyledTypo
                                  sx={{
                                    color: theme.palette.blue.main,
                                    backgroundColor: theme.palette.blue.light,
                                  }}
                                >
                                  City B
                                </StyledTypo>
                              </Box>{" "}
                              <span>...</span>{" "}
                            </Box>
                          </td>
                          <td>
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "flex-end",
                                gap: "5px",
                              }}
                            >
                              {" "}
                              <Box
                                display={"flex"}
                                gap={"5px"}
                                flexDirection={"column"}
                              >
                                <StyledTypo
                                  sx={{
                                    color: theme.palette.blue.main,
                                    backgroundColor: theme.palette.blue.light,
                                  }}
                                >
                                  Zones 1
                                </StyledTypo>
                                <StyledTypo
                                  sx={{
                                    color: theme.palette.blue.main,
                                    backgroundColor: theme.palette.blue.light,
                                  }}
                                >
                                  Zones 2
                                </StyledTypo>
                              </Box>{" "}
                              <span>...</span>{" "}
                            </Box>
                          </td>
                          <td>
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "flex-end",
                                gap: "5px",
                              }}
                            >
                              {" "}
                              <Box
                                display={"flex"}
                                gap={"5px"}
                                flexDirection={"column"}
                              >
                                <StyledTypo
                                  sx={{
                                    color: theme.palette.blue.main,
                                    backgroundColor: theme.palette.blue.light,
                                  }}
                                >
                                  Loc 1
                                </StyledTypo>
                                <StyledTypo
                                  sx={{
                                    color: theme.palette.blue.main,
                                    backgroundColor: theme.palette.blue.light,
                                  }}
                                >
                                  Loc 2
                                </StyledTypo>
                              </Box>{" "}
                              <span>...</span>{" "}
                            </Box>
                          </td>
                          <td>
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "flex-end",
                                gap: "5px",
                              }}
                            >
                              {" "}
                              <Box
                                display={"flex"}
                                gap={"5px"}
                                flexDirection={"column"}
                              >
                                <StyledTypo
                                  sx={{
                                    color: theme.palette.fade.main,
                                    backgroundColor: theme.palette.fade.light,
                                  }}
                                >
                                  Vehicle 1
                                </StyledTypo>
                                <StyledTypo
                                  sx={{
                                    color: theme.palette.fade.main,
                                    backgroundColor: theme.palette.fade.light,
                                  }}
                                >
                                  Vehicle 2
                                </StyledTypo>
                              </Box>{" "}
                              <span style={{ wordBreak: "keep-all" }}>...</span>{" "}
                            </Box>
                          </td>

                          <td>
                            <Typography fontSize={"14px"}>
                              Sunday, Nov 27, 2022, 10:44:44{" "}
                            </Typography>{" "}
                          </td>
                          <td>
                            <Button
                              variant="outline-primary"
                              disabled
                              sx={{
                                cursor: "pointer",
                                wordBreak: "keep-all",
                              }}
                            >
                              <span style={{ fontSize: '10px' }}>Primary</span>
                            </Button>
                          </td>
                          <td>
                            <Dropdown className="action-dropdown">
                              <Dropdown.Toggle variant="" id="dropdown-basic" style={{ fontSize: '10px' }}>
                                Action{" "}
                                <img
                                  src={dropdownSvg}
                                  style={{ marginLeft: "5px", width: "12px" }}
                                />
                              </Dropdown.Toggle>
                              <Dropdown.Menu style={{ height: "max-content" }}>
                                <Dropdown.Item
                                  onClick={() => setShowExecute(true)}
                                >
                                  <img src={refreshSvg} width="14px" />
                                  &nbsp; &nbsp;Send
                                </Dropdown.Item>

                                {/***
                                 *
                                 *
                                 * Execute modal Dialog
                                 *
                                 *   */}

                                <ExecuteModal
                                  show={showExecute}
                                  onHide={() => setShowExecute(false)}
                                />
                                <Dropdown.Item onClick={() => {
                                  handleNotificationDialog()
                                }}>
                                  <img src={pencilSvg} width="14px" />
                                  &nbsp; &nbsp; Edit
                                </Dropdown.Item>
                                <Dropdown.Item>
                                  <img src={deleteSvg} width="11px" />
                                  &nbsp; &nbsp;Delete
                                </Dropdown.Item>
                                <Dropdown.Item>
                                  <img src={exportSvg} width="12px" />
                                  &nbsp; &nbsp; Export as
                                  <br />
                                  <div
                                    style={{
                                      margin: "20px 0 0 10px",
                                      display: "flex",
                                      gap: "5px",
                                      justifyContent: "space-between",
                                    }}
                                  >
                                    <img
                                      src={excelSvg}
                                      alt="excel"
                                      width="12px"
                                    />
                                    <img
                                      src={printerSvg}
                                      alt="printer"
                                      width="16px"
                                    />
                                    <img
                                      src={deleteSvg}
                                      alt="email"
                                      width="12px"
                                    />
                                  </div>
                                </Dropdown.Item>
                              </Dropdown.Menu>
                            </Dropdown>
                          </td>
                        </tr>
                      </tbody>
                    </Table>

                    {/****
                     *
                     *
                     * Modal for create notification
                     *
                     *
                     *   */}
                    {showNotificationModal && (
                      <CreateNotificationModal
                        visibility={showNotificationModal}
                        onHide={() => {
                          setShowNotificationModal(false);
                        }}
                      />
                    )}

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
