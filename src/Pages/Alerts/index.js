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
import {
  Divider,
  FormControlLabel,
  FormGroup,
  styled,
  Typography,
} from "@mui/material";
import { HiFilter } from "react-icons/hi";
import LayoutContainer from "@/Containers/DashboardLayout";
import { useDispatch, useSelector } from "react-redux";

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
import { Send } from "./components/Send";
import { Filter } from "./components/Filter";
import { CheckIsItAccessible } from "../../Helper";
import { CreateAlert } from "./components/CreateAlert";
import { View } from "./components/View";
import { getAllContainersLimited } from "@/API/Container/Container";
import { GET_ALL_CONTAINER_LIMITED_SUCCESS } from "@/Redux/Action/types";
import { getAllCustomerNamesList } from "@/Redux/Action/userAction";
import {
  deleteAlertSave,
  fetchAlertRuleSave,
  fetchAlertRuleStart,
  fetchAlertSave,
  fetchSingleAlertSave,
  setSelectedAlert,
  toggleAlert,
} from "@/Redux/Action/alertAction";
import moment from "moment";
import CustomDialog from "@/Components/CustomDialog";
import { IOSSwitch } from "@/Components/StyledSwitch";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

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

const Alerts = () => {
  const dispatch = useDispatch();
  const {t:translate} = useTranslation()
const navigate = useNavigate()
  // const [editUserShow, editUserSetShow] = useState(false);
  const [currentPage, setcurrentPage] = useState(1);
  const [openDelete, setOpenDelete] = React.useState(false);
  const [showSend, setShowSend] = React.useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [showNotificationModal, setShowNotificationModal] =
    React.useState(false);
  const [showViewNotificationModal, setShowViewNotificationModal] =
    React.useState(false);

  const theme = useTheme();

  const { total } = useSelector((state) => state.userReducer);
  const { alertsList } = useSelector((state) => state.alertReducer);

  const handlePageChange = (page) => {
    if (page !== currentPage) {
      setcurrentPage(page);
    }
  };

  const handleNotificationDialog = () => {
navigate('/alerts/add')  };
  const handleEdit = (data) => {
    navigate(`/alerts/add/${data?.id}`) 
  };
  const handleDelete = (data) => {
    setOpenDelete(data);
  };
  const handleCloseDeleteModal = () => {
    setOpenDelete(false);
  };
  const handleConfirmDelete = () => {
    handleCloseDeleteModal();

    dispatch(deleteAlertSave(openDelete, () => {}));
  };

  const handleViewNotificationDialog = () => {
    setShowViewNotificationModal(true);
  };

  useEffect(() => {
    getAllContainersLimited(1, 99999999999).then((response) => {
      dispatch({
        type: GET_ALL_CONTAINER_LIMITED_SUCCESS,
        payload: response?.data?.results,
      });
    });
  }, []);
  useEffect(() => {
    dispatch(getAllCustomerNamesList());
    dispatch(fetchAlertSave());
    dispatch(fetchAlertRuleSave());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <CustomDialog
        onClose={handleCloseDeleteModal}
        open={openDelete}
        onConfirm={handleConfirmDelete}
        title={"Are you sure you want to delete the alert?"}
      />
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
                          placeholder="Search"
                          onChange={(e) => {}}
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
                            <img
                              src={notificationInactiveSvg}
                              alt="notification"
                            />
                          </th>
                          <th>NOTIFICATION NAME</th>
                          <th>CREATED BY</th>
                          <th>CUSTOMER</th>
                          <th>CITIES</th>
                          <th>ZONES</th>
                          <th>LOCATION</th>

                          <th>ASSIGNED TO </th>
                          <th>
                            <span style={{ whiteSpace: "nowrap" }}>
                              DATE & TIME
                            </span>{" "}
                          </th>
                          <th>SEVERITY</th>
                          <th>Enabled</th>
                          <th>ACTIONS</th>
                        </tr>
                      </thead>
                      <tbody>
                        {alertsList &&
                          alertsList?.map((data) => (
                            <tr key={data?.id}>
                              <td>
                                <Box
                                  onClick={() => handleViewNotificationDialog()}
                                >
                                  <img
                                    src={notificationFilledSvg}
                                    alt="notification"
                                  />
                                </Box>
                              </td>
                              <td>
                                <Typography sx={{ fontSize: "14px" }}>
                                  {data?.name}
                                  <br />{" "}
                                  {/* <small> Nov 27, 2022, 10:44:44 PM</small> */}
                                </Typography>
                              </td>
                              <td>{data?.created_by?.email ?? "-"}</td>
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
                                    {data?.customer
                                      ? data?.customer.slice(0, 2).map((d) => (
                                          <StyledTypo
                                            sx={{
                                              color: theme.palette.violet.main,
                                              backgroundColor:
                                                theme.palette.violet.light,
                                            }}
                                          >
                                            {d?.customer_name}
                                          </StyledTypo>
                                        ))
                                      : "-"}
                                  </Box>{" "}
                                  {/* <span>...</span> */}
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
                                    {data?.link_city
                                      ? data?.link_city.slice(0, 2).map((d) => (
                                          <StyledTypo
                                            sx={{
                                              color: theme.palette.blue.main,
                                              backgroundColor:
                                                theme.palette.blue.light,
                                            }}
                                          >
                                            {d?.name}
                                          </StyledTypo>
                                        ))
                                      : "-"}
                                  </Box>{" "}
                                  {/* <span>...</span>{" "} */}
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
                                    {data?.link_zone
                                      ? data?.link_zone.slice(0, 2).map((d) => (
                                          <StyledTypo
                                            sx={{
                                              color: theme.palette.blue.main,
                                              backgroundColor:
                                                theme.palette.blue.light,
                                            }}
                                          >
                                            {d?.name}
                                          </StyledTypo>
                                        ))
                                      : "-"}
                                  </Box>{" "}
                                  {/* <span>...</span>{" "} */}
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
                                    {data?.link_location
                                      ? data?.link_location
                                          .slice(0, 2)
                                          .map((d) => (
                                            <StyledTypo
                                              sx={{
                                                color: theme.palette.blue.main,
                                                backgroundColor:
                                                  theme.palette.blue.light,
                                              }}
                                            >
                                              {d?.name}
                                            </StyledTypo>
                                          ))
                                      : "-"}
                                  </Box>{" "}
                                  {/* <span>...</span>{" "} */}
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
                                    {data?.vehicles
                                      ? data?.vehicles.slice(0, 2).map((d) => (
                                          <StyledTypo
                                            sx={{
                                              color: theme.palette.fade.main,
                                              backgroundColor:
                                                theme.palette.fade.light,
                                            }}
                                          >
                                            {d?.vehicle_name}
                                          </StyledTypo>
                                        ))
                                      : "-"}
                                  </Box>{" "}
                                  {/* <span style={{ wordBreak: "keep-all" }}>
                                    ...
                                  </span>{" "} */}
                                </Box>
                              </td>

                              <td>
                                <Typography fontSize={"14px"}>
                                  {moment(data?.created_at).format(
                                    '"dddd, MMMM Do YYYY, h:mm:ss a"'
                                  )}
                                </Typography>{" "}
                              </td>
                              <td>
                                <Button
                                  variant="outline-primary"
                                  disabled
                                  style={{
                                    cursor: "pointer",
                                    wordBreak: "keep-all",
                                  }}
                                >
                                  <span style={{ fontSize: "10px" }}>
                                    {data?.status}
                                  </span>
                                </Button>
                              </td>
                              <td>
                                <Toggler data={data} />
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
                                        width: "12px",
                                      }}
                                    />
                                  </Dropdown.Toggle>
                                  <Dropdown.Menu
                                    style={{ height: "max-content" }}
                                  >
                                    <Dropdown.Item
                                      onClick={() => setShowSend(true)}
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

                                    <Send
                                      show={showSend}
                                      onHide={() => setShowSend(false)}
                                    />
                                    <Dropdown.Item
                                      onClick={() => {
                                        handleEdit(data);
                                      }}
                                    >
                                      <img src={pencilSvg} width="14px" />
                                      &nbsp; &nbsp; Edit
                                    </Dropdown.Item>
                                    <Dropdown.Item
                                      onClick={() => {
                                        handleDelete(data);
                                      }}
                                    >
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
                          ))}
                      </tbody>
                    </Table>
                    {/* ================================================== */}
                    {/* ========================Modals==================== */}
                    {/* =================================================== */}
                    {/****
                     *
                     * Modal for create alerts
                     *
                     *   */}
                    {showNotificationModal && (
                      <CreateAlert
                        visibility={showNotificationModal}
                        onHide={() => {
                          dispatch(
                            setSelectedAlert({
                              selectedAlert: null,
                            })
                          );
                          setShowNotificationModal(false);
                        }}
                      />
                    )}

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

const Toggler = ({ data }) => {
  const dispatch = useDispatch()
  const [Enabled, setEnabled] = useState(true);
  const {t:translate} = useTranslation()

  useEffect(() => {
    setEnabled(data?.is_active);
  }, []);

  return (
    <Box
      display={"flex"}
      alignItems={"center"}
      justifyContent={"center"}
      width={"100%"}
      gap={"26px"}
    >
      <FormGroup>
        <FormControlLabel
          style={{
            marginRight: "7px",
            flexDirection: "column",
            gap: "3px",
          }}
          control={
            <IOSSwitch
              checked={Enabled}
              onChange={(e) => {
                setEnabled((prev) => !prev);
                console.log('data',data)
                dispatch(toggleAlert({id:data?.id, is_active:!Enabled}))
              }}
            />
          }
          label={
            <Typography sx={{ opacity: "0.4", fontSize: "12px" }}>
              {Enabled ? translate("Enabled") : translate("Disabled")}
            </Typography>
          }
        />
      </FormGroup>
    </Box>
  );
};

export default Alerts;
