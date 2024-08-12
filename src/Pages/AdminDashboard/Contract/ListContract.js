import React, { useEffect, useState } from "react";
import { Button, Col, Container, Dropdown, Row } from "react-bootstrap";

import { CustomizedButton, Header } from "@/Components/index.js";
import LayoutContainer from "@/Containers/LayoutContainer/index.js";
import CustomPagination from "@/CustomPagination.js";
import { CheckIsItAccessible } from "@/Helper.js";
import addIconColor from "@/assets/images/add-iconColor.svg";
import errorPng from "@/assets/images/error.png";
import csvUpload from "@/assets/images/csv-upload.svg";
import { useNavigate } from "react-router-dom";

import {
  DeleteSelectedContainer,
  DeleteSingleContainer,
  getAllContainerUser,
  getAllContainers,
  getAllOerationalStatus,
  getAllWasteFractions,
  getAllWorkPlan,
  getContainerDetails,
  getContainerLocations,
  getContainerSiteIds,
} from "@/API/Container/Container.js";
import { useDispatch, useSelector } from "react-redux";
import {
  ALL_CONTAINER_LOCATION,
  ALL_CONTAINER_SITE_IDS,
  ALL_CONTAINER_TYPE,
  ALL_CONTAINER_USER,
  Add_CONTAINER,
  DELETE_SINGLE_CONTAINER_SUCCESS,
  GET_ALL_CONTAINER_COUNT_SUCCESS,
  GET_ALL_CONTAINER_SUCCESS,
  GET_ALL_CONTAINER_TYPE_SUCCESS,
  GET_ALL_OPERATIONAL_STATUS_SUCCESS,
  GET_ALL_WASTE_FRACTIONS_SUCCESS,
  GET_ALL_WORK_PLAN_SUCCESS,
  REMOVE_CONTAINER,
} from "@/Redux/Action/types.js";
import { ToastContainer, toast } from "react-toastify";
import {
  getAllContainer,
  getContainerTypeLimited,
} from "@/API/Container/ContainerType.js";
import { getAllCitiesWithLimitedData } from "@/Redux/Action/cityAction.js";
import { getAllZonesWithLimitedData } from "@/Redux/Action/zoneAction.js";
import { getAllLocationWithLimitedData } from "@/Redux/Action/locationAction.js";
import {
  allCustomersList,
  getAllCustomerNamesList,
} from "@/Redux/Action/userAction.js";
import {
  getAllVehicleLimited,
  getAllVehicles,
} from "@/Redux/Action/fleetAction.js";
import { CSVModule } from "@/Components/CSV/CSVModule.js";
import { getLanguageBasedAlignmentTable
 } from "@/helpers/common.js";
import useDebounce from "@/Components/useDebounce/useDebounce.js";
import { isArray } from "lodash";
import moment from "moment-timezone";
import {
  Button as MuiButton,
  Box,
  FormControlLabel,
  Popover,
  Typography,
  styled,
} from "@mui/material";
import { FilterAlt } from "@mui/icons-material";
import { StyledCheckbox } from "@/Components/StyledCheckbox.js";
import { getAllRegionWithLimitedData } from "@/Redux/Action/regionAction.js";
import { getAllSitesWithLimitedData } from "@/Redux/Action/siteAction.js";
import DeleteAllContractDialog from "./DeleteAllContractDialog";
import { useTranslation } from "react-i18next";

const Typography5 = styled(Typography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "12px",
  fontWeight: 400,
  lineHeight: "21.45px",
  color: "#B5B5C3",
}));

const CheckboxLabel = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  fontWeight: 400,
  fontSize: "14px",
  lineHeight: "19px",
  color: "#7E8299",
  textTransform: "uppercase",
}));
const ContractList = () => {
  const isExpired = !!(localStorage.getItem("is_expired") === "true");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [viewContainerDialogShow, setViewContainerDialogShow] = useState(false);
  const [CheckboxList, setCheckboxList] = useState([]);
  const [buttonVisible, setbuttonVisible] = useState(false);
  const [CheckboxListCount, setCheckboxListCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalLengthContainer, setTotalLengthContainer] = useState(0);
  const {t:translate} = useTranslation()

  const {
    allContainers,
  
  } = useSelector((state) => state.containerReducer);
 const [searchString, setSearchString] = useState("");
 const {
    AuthData: { user_id },
  } = useSelector((state) => state.authReducer);
 

  const [headCells, setHeadCells] = React.useState([
    {
      id: "contract_name",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("Contract Name"),
      visible: true,
      sortKey: "contract_name",
    },
    {
      id: "container_id",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("CLIENT"),
      visible: true,
      sortKey: "container_id",
    },
    {
      id: "container_type",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("TYPE"),
      visible: true,
      sortKey: "container_type",
    },

    {
      id: "UPDATED_AT",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("LAST MODIFIED"),
      visible: true,
      sortKey: "UPDATED_AT",
    },
    {
      id: "UPDATED_AT",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("CREATION DATE"),
      visible: true,
      sortKey: "UPDATED_AT",
    },
  ]);

  const handleSelect = () => {
    setHeadCells(
      headCells.map((head) => {
        return {
          ...head,
          visible: !isAllSelected ? false : true,
        };
      })
    );
  };
  const isAllSelected = headCells?.find((el) => !el?.visible);

  const hideHeader = (selected) => {
    setHeadCells(
      headCells.map((head) => {
        return {
          ...head,
          visible:
            head?.id === selected?.id ? !selected?.visible : head?.visible,
        };
      })
    );
  };

  const [ShowMultipleDeleteModal, setShowMultipleDeleteModal] = useState(false);

  const handleMultipleDeleteModalClose = () =>
  setShowMultipleDeleteModal(false);

  const handleMultipleContainerGroupDelete = ()=>{}
  return (
    <LayoutContainer>
      <div className="cls dashboard-view">
        <Container fluid>
          <Row>
            <Col lg={12}>
              <Header />
            </Col>
          </Row>

          <ToastContainer />

          <Row>
            <Col lg={12}>
              <div className="dashboard-table-box">
                <div className="table-top">
                  <div className="table-top-left">
                    <div className="search-box">
                      <svg
                        stroke="currentColor"
                        fill="currentColor"
                        strokeWidth="0"
                        viewBox="0 0 24 24"
                        height="1em"
                        width="1em"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M10 18a7.952 7.952 0 0 0 4.897-1.688l4.396 4.396 1.414-1.414-4.396-4.396A7.952 7.952 0 0 0 18 10c0-4.411-3.589-8-8-8s-8 3.589-8 8 3.589 8 8 8zm0-14c3.309 0 6 2.691 6 6s-2.691 6-6 6-6-2.691-6-6 2.691-6 6-6z"></path>
                      </svg>
                      <input
                        placeholder={translate("Search")}
                        type="search"
                        className="form-control"
                        value={searchString}
                        onChange={(e) => {}}
                      />
                    </div>
                    <div className="filter-box">
                      <Button
                        type="button"
                        className="btn btn-filter btn"
                        onClick={() => {}}
                      >
                        <svg
                          stroke="currentColor"
                          fill="currentColor"
                          strokeWidth="0"
                          viewBox="0 0 20 20"
                          height="1em"
                          width="1em"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            fillRule="evenodd"
                            d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L12 11.414V15a1 1 0 01-.293.707l-2 2A1 1 0 018 17v-5.586L3.293 6.707A1 1 0 013 6V3z"
                            clipRule="evenodd"
                          ></path>
                        </svg>{" "}
                        {translate("Filter")}
                      </Button>
                    </div>
                  </div>
                  {buttonVisible ? (
                    <div className="delete-items">
                      <div>
                        <span>{CheckboxListCount}</span> {translate("Selected")}
                      </div>
                      {CheckIsItAccessible("delete", "container") && (
                        <Button
                          className="btn-delete"
                          variant=""
                          onClick={() => {setShowMultipleDeleteModal(true)}}
                        >
                          {translate("Delete_Selected")}
                        </Button>
                      )}
                    </div>
                  ) : (
                    !isExpired &&
                    CheckIsItAccessible("add", "container") && (
                      <div className="table-top-right">
                        <CustomizedButton
                          variant=""
                          className="btn btn-opacity"
                          onClick={() => {
                            navigate("/admin/contract/add");
                          }}
                          icon={addIconColor}
                          name={translate("Add Contract")}
                        />
                      </div>
                    )
                  )}
                </div>
                <div className="dashboard-table location-table">
                  <div className="table-responsive">
                    <table className="table">
                      <thead>
                        <tr>
                          <th style={getLanguageBasedAlignmentTable()}>
                            <div className="table-check-box">
                              <input
                                aria-label="option 1"
                                type="checkbox"
                                className="form-check-input"
                                onChange={(e) => {}}
                              />
                            </div>
                          </th>
                          {headCells
                            .filter((el) => el?.visible)
                            .map((el) => (
                              <th style={getLanguageBasedAlignmentTable()}>
                                {el?.label}
                              </th>
                            ))}
                        </tr>
                      </thead>
                      <tbody>
                        {console.log("allContainers", allContainers)}
                        {allContainers?.map((item, index) => (
                          <tr key={index}>
                            <td style={getLanguageBasedAlignmentTable()}>
                              <div className="table-check-box">
                                {item?.disable_action === false && (
                                  <input
                                    aria-label="option 1"
                                    type="checkbox"
                                    className="form-check-input"
                                    onChange={(e) => {}}
                                    checked={CheckboxList[item.id]}
                                  />
                                )}
                              </div>
                            </td>
                            {headCells
                              .filter((el) => el?.visible)
                              .map((el) =>
                                el?.id === "UPDATED_AT" ? (
                                  <td style={getLanguageBasedAlignmentTable()}>
                                    <p style={{ minWidth: "72px" }}>
                                      {moment
                                        .utc(item?.UPDATED_AT)
                                        .tz("Israel")
                                        .format("LT ddd, MMM DD") ?? "-"}
                                    </p>
                                  </td>
                                ) : (
                                  <td style={getLanguageBasedAlignmentTable()}>
                                    {item[el?.id]}
                                  </td>
                                )
                              )}

                            <td style={getLanguageBasedAlignmentTable()}>
                              <Dropdown className="action-dropdown">
                                <Dropdown.Toggle variant="" id="dropdown-basic">
                                  {" "}
                                  {translate("Action")}{" "}
                                </Dropdown.Toggle>
                                <Dropdown.Menu>
                                  {CheckIsItAccessible("view", "container") ? (
                                    <Dropdown.Item
                                      href="#"
                                      onClick={() => {
                                        setViewContainerDialogShow(true);
                                        
                                      }}
                                    >
                                      {translate("View")}
                                    </Dropdown.Item>
                                  ) : (
                                    ""
                                  )}

                                  {item?.disable_action === false &&
                                  CheckIsItAccessible("change", "container") ? (
                                    <Dropdown.Item href="#" onClick={() => {}}>
                                      {translate("Edit")}{" "}
                                    </Dropdown.Item>
                                  ) : (
                                    ""
                                  )}
                                  {item?.disable_action === false &&
                                  CheckIsItAccessible("delete", "container") ? (
                                    <Dropdown.Item
                                      href="#"
                                      onClick={() => {setShowMultipleDeleteModal(true)}}

                                    >
                                      {" "}
                                      {translate("Delete")}
                                    </Dropdown.Item>
                                  ) : (
                                    ""
                                  )}
                                </Dropdown.Menu>
                              </Dropdown>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <Row style={{ display: "flex-end" }}>
                    <Col lg={12}>
                      <CustomPagination
                        className="pagination-bar"
                        currentPage={currentPage}
                        totalCount={totalLengthContainer}
                        pageSize={10}
                        onPageChange={(page) => {}}
                      />
                    </Col>
                  </Row>
                </div>
              </div>
            </Col>
          </Row>
          <Row>
            <Col lg={12}>
              <div className="footer">
                <div className="footer-left">
                  <p>
                    {translate("Created_by")}{" "}
                    <button>{translate("Projaix")}</button>
                  </p>
                </div>
                {/* <div className="footer-right">
                  <Nav.Link>About</Nav.Link>
                  <Nav.Link>Support</Nav.Link>
                  <Nav.Link>Purchase</Nav.Link>
                </div> */}
              </div>
            </Col>
          </Row>
          <DeleteAllContractDialog
        ShowMultipleDeleteModal={ShowMultipleDeleteModal}
        handleMultipleDeleteModalClose={handleMultipleDeleteModalClose}
        handleMultipleContainerGroupDelete={handleMultipleContainerGroupDelete}
      />
        </Container>
      </div>
    </LayoutContainer>
  );
};

export default ContractList;
