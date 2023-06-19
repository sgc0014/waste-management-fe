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

import readSvg from "./../../assets/images/readSvg.svg";
import unReadSvg from "./../../assets/images/unReadSvg.svg";

import bellSvg from "./../../assets/images/bellSvg.svg";
import bellInactiveSvg from "./../../assets/images/bellInactiveSvg.svg";
import bellActiveSvg from "./../../assets/images/bellActiveSvg.svg";


import dropdownSvg from "../../assets/images/dropdown_down_arrow.svg";
import { Box, Popper } from "@mui/material";
import { useTheme } from "@mui/material";
import { Filter } from "./components/Filter";
import { CheckIsItAccessible } from "../../Helper";
import { View } from "./components/View";
import { CreateNotificationModal } from "./components/CreateNotificationModal";
import { translate } from "@/helpers/common";


let PageSize = 10;

const StyledTypo = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  padding: "7px 15px",
  width: "max-content",
  borderRadius: "5px",
  fontSize: "11px",
}));

const Notifications = () => {
  // const [editUserShow, editUserSetShow] = useState(false);
  const [currentPage, setcurrentPage] = useState(1);
  const [showSend, setShowSend] = React.useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [showNotificationModal, setShowNotificationModal] =
    React.useState(false);
  const [showViewNotificationModal, setShowViewNotificationModal] =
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

  const handleViewNotificationDialog = () => {
    setShowViewNotificationModal(true);
  };

  return (
    <div>
      <LayoutContainer>
        <div className="dashboard-view">
          <Container fluid>
            <Row>
              <Col lg={12}>
                <div className="dashboard-table-box">
                  {/* ======================================== */}
                  {/***
                   *
                   * Start: Table header
                   *
                   *  */}{" "}
                  <div className="table-top">
                    <div className="table-top-left">
                      <Form.Group
                        className="search-box"
                        controlId="formBasicEmail"
                      >
                        <BiSearch />
                        <Form.Control
                          type="search"
                          placeholder={translate("Search")}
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
                          <Filter onHide={() => setShowFilterModal(false)} />
                        ) : null}
                      </div>
                    </div>
                  </div>
                  {/***
                   *
                   * Start:: Table to show notifications
                   *
                   *  */}
                  <div className="dashboard-table user-list-table my-5">
                    <Table responsive>
                      <thead>
                        <tr>
                          <th>
                            <img src={bellSvg} alt="notification" />
                          </th>
                          <th>NOTIFICATION NAME</th>
                          <th>CREATED BY</th>

                          <th>CITIES</th>
                          <th>ZONES</th>
                          <th>LOCATION</th>

                          <th>LAST READ</th>
                          <th>
                            {/* <Typography sx={{ width: "100px" }}> */}
                            SEVERITY
                            {/* </Typography> */}
                          </th>
                          <th>ACTIONS</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            <Box onClick={() => handleViewNotificationDialog()}>
                              <img src={bellActiveSvg} alt="notification" />
                            </Box>
                          </td>
                          <td>
                            <Typography sx={{ fontSize: "14px" }}>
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
                              <span style={{ fontSize: "10px" }}>Primary</span>
                            </Button>
                          </td>
                          <td>
                            <Dropdown
                              className="action-dropdown"
                              style={{ width: "0" }}
                            >
                              <Dropdown.Toggle
                                variant=""
                                id="dropdown-basic"
                                style={{
                                  fontSize: "10px",
                                  padding: "16px 18px",
                                }}
                              >
                                Action{" "}
                                <img
                                  src={dropdownSvg}
                                  style={{
                                    marginLeft: "5px",
                                    width: "8px",
                                    height: "8px",
                                  }}
                                />
                              </Dropdown.Toggle>
                              <Dropdown.Menu style={{ height: "max-content" }}>
                                <Dropdown.Item>
                                  <img src={unReadSvg} width="14px" />
                                  &nbsp; &nbsp; Mark as Unread
                                </Dropdown.Item>
                                <Dropdown.Item>
                                  &nbsp; &nbsp; &nbsp;&nbsp; &nbsp; View
                                </Dropdown.Item>
                              </Dropdown.Menu>
                            </Dropdown>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <Box onClick={() => handleViewNotificationDialog()}>
                              <img src={bellActiveSvg} alt="notification" />
                            </Box>
                          </td>
                          <td>
                            <Typography sx={{ fontSize: "14px" }}>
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
                            <Typography fontSize={"14px"}>
                              Sunday, Nov 27, 2022, 10:44:44{" "}
                            </Typography>{" "}
                          </td>
                          <td>
                            <Button
                              variant="outline-warning"
                              disabled
                              sx={{
                                cursor: "pointer",
                                wordBreak: "keep-all",
                              }}
                            >
                              <span style={{ fontSize: "10px" }}>Primary</span>
                            </Button>
                          </td>
                          <td>
                            <Dropdown
                              className="action-dropdown"
                              style={{ width: "0" }}
                            >
                              <Dropdown.Toggle
                                variant=""
                                id="dropdown-basic"
                                style={{
                                  fontSize: "10px",
                                  padding: "16px 18px",
                                }}
                              >
                                Action{" "}
                                <img
                                  src={dropdownSvg}
                                  style={{
                                    marginLeft: "5px",
                                    width: "8px",
                                    height: "8px",
                                  }}
                                />
                              </Dropdown.Toggle>
                              <Dropdown.Menu style={{ height: "max-content" }}>
                                <Dropdown.Item>
                                  <img src={readSvg} width="14px" />
                                  &nbsp; &nbsp; Mark as Read
                                </Dropdown.Item>
                                <Dropdown.Item>
                                  &nbsp; &nbsp; &nbsp;&nbsp; &nbsp; View
                                </Dropdown.Item>
                              </Dropdown.Menu>
                            </Dropdown>
                          </td>
                        </tr>
                      </tbody>
                    </Table>
                    {/* ================================================== */}
                    {/* ========================Modals==================== */}
                    {/* =================================================== */}

                    {/***
                     *
                     * Modal for View Notification
                     *
                     *  */}

                    {showViewNotificationModal && (
                      <View
                        visibility={showViewNotificationModal}
                        onHide={() => setShowViewNotificationModal(false)}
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
