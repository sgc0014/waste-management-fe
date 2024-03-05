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
import {
  DeleteSelectedContainerGroup,
  DeleteSingleContainerGroup,
  getAllContainerGroup,
  getAllContainerGroupUser,
} from "../../API/Container/ContainerGroup.js";
import { ToastContainer, toast } from "react-toastify";
import {
  ALL_CONTAINER,
  ALL_CONTAINER_GROUP,
  ALL_CONTAINER_GROUP_USER,
  ALL_CONTAINER_TYPE,
  ALL_CONTAINER_USER,
  Add_CONTAINER_GROUP,
  GET_ALL_OPERATIONAL_STATUS_SUCCESS,
  GET_ALL_WASTE_FRACTIONS_SUCCESS,
  GET_ALL_WORK_PLAN_SUCCESS,
  REMOVE_CONTAINER_GROUP,
  REMOVE_SINGLE_CONTAINER_GROUP_SUCCESS,
} from "../../Redux/Action/types.js";
import { allCustomersList, getAllCustomers } from "../../Redux/Action/userAction.js";
import {
  getAllContainerUser,
  getAllOerationalStatus,
  getAllWasteFractions,
  getAllWorkPlan,
  getContainerLimited,
} from "../../API/Container/Container.js";
import DeleteAllContainerGroupDialog from "./DeleteAllContainerGroupDialog.js";
import useDebounce from "../../Components/useDebounce/useDebounce.js";
import { FilterContainerGroupDialog } from "./FilterContainerGroupDialog.js";
import { getContainerTypeLimited } from "../../API/Container/ContainerType.js";
import { AddContainerDialog } from "../Container/AddContainerDialog.js";
import { getAllCitiesWithLimitedData } from "../../Redux/Action/cityAction.js";
import { getAllZonesWithLimitedData } from "../../Redux/Action/zoneAction.js";
import { getAllLocationWithLimitedData } from "../../Redux/Action/locationAction.js";
import {
  getAllVehicleLimited,
  getAllVehicles,
} from "../../Redux/Action/fleetAction.js";
import { getLanguageBasedAlignmentTable, translate } from "../../helpers/common.js";
// import { getAllContainerGroup } from "../../API/Container/ContainerGroup.js";

const Test = () => {
  const dispatch = useDispatch();
  const [addContainerGroupDialogShow, setAddContainerGroupDialogShow] =
    useState(false);
  const [addContainerDialogShow, setAddContainerDialogShow] = useState(false);
  const [editContainerGroupDialogShow, setEditContainerGroupDialogShow] =
    useState(false);
  const [viewContainerGroupDialogShow, setViewContainerGroupDialogShow] =
    useState(false);
  const [filterContainerGroupDialogShow, setFilterContainerGroupDialogShow] =
    useState(false);
  const [ShowMultipleDeleteModal, setShowMultipleDeleteModal] = useState(false);
  const [viewUpdateModal, setViewUpdateModal] = useState(false);
  const { allContainerGroup, allContainerGroupUser } = useSelector(
    (state) => state.containerReducer
  );
  const [currentPage, setCurrentPage] = useState(1);
  const [totalLengthContainerGroup, setTotalLengthContainerGroup] = useState(0);
  const { AllCustomer } = useSelector((state) => state.userReducer);
  const [singleContainerGroup, setSingleContainerGroup] = useState({});
  const [CheckboxList, setCheckboxList] = useState([]);
  const [CheckboxListCount, setCheckboxListCount] = useState(0);
  const {
    allContainerType,
    allContainerUser,
    allOperationalStatus,
    allWorkPlan,
    allWasteFractions,
    allContainersLimited,
  } = useSelector((state) => state.containerReducer);
  const [buttonVisible, setbuttonVisible] = useState(false);
  const [deleteSelectedId, setDeleteSelectedId] = useState(null);
  const [SelectedContainerGroup, setSelectedContainerGroup] = useState([]);
  const [searchString, setSearchString] = useState("");
  const debouncedSearch = useDebounce(searchString, 600);
  const [selectedCustomer, setSelectedCustomer] = useState([]);
  const [selectedContainer, setSelectedContainer] = useState([]);
  const [createdBy, setCreatedBy] = useState("");
  const { Zones } = useSelector((state) => state.zoneReducer);
  const { Cities } = useSelector((state) => state.cityReducer);
  const { Locations } = useSelector((state) => state.locationReducer);
  const { Vehicles } = useSelector((state) => state.fleetReducer);

  const handleSearch = (search) => {
    let value = search.toLowerCase();
    setSearchString(value);
  };

  const handleMultipleDeleteModalClose = () =>
    setShowMultipleDeleteModal(false);

  const getAllContainerGroupList = (
    page,
    customer,
    createdBy,
    container,
    search
  ) => {
    getAllContainerGroup(
      page ?? currentPage,
      10,
      customer,
      createdBy,
      container,
      search
    )
      .then((response) => {
        dispatch({
          type: ALL_CONTAINER_GROUP,
          payload: response?.data?.results,
        });
        setTotalLengthContainerGroup(response?.data?.total);
      })
      .catch((error) => {
        toast.error("Something went wrong. Please try again!!");
      });
  };
  const handleAllChange = (e) => {
    let newDatas = [];
    allContainerGroup?.forEach((data) => {
      if (data.disable_action === false) {
        if (CheckboxList.length > 0) {
          newDatas = CheckboxList?.forEach((Checkbox) => {
            return { ...Checkbox, [data.id]: e.target.checked };
          });
        } else {
          newDatas = { ...newDatas, [data.id]: e.target.checked };
        }
      }
    });
    setCheckboxList(newDatas);
  };
  useEffect(() => {
    const customerIds = selectedCustomer.map(
      (selectedWasteFractionsDetails) => selectedWasteFractionsDetails.id
    );
    const containerIds = selectedContainer.map((item) => item.id);
    getAllContainerGroupList(
      1,
      customerIds.join(","),
      createdBy,
      containerIds.join(","),
      debouncedSearch
    );
    setCurrentPage(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch]);
  const handleSingleChecked = (e, id) => {
    setCheckboxList({ ...CheckboxList, [id]: e.target.checked });
  };
  const handleMultipleContainerGroupDelete = () => {
    if (deleteSelectedId != null) {
      singlDeleteContainerGroup();
      return;
    }
    const Ids = SelectedContainerGroup.join(",");
    dispatch({
      type: REMOVE_CONTAINER_GROUP,
      payload: SelectedContainerGroup,
    });
    setShowMultipleDeleteModal(false);
    setbuttonVisible(false);
    setCheckboxList([]);
    DeleteSelectedContainerGroup(Ids)
      .then((response) => {
        dispatch({
          type: REMOVE_SINGLE_CONTAINER_GROUP_SUCCESS,
          payload: response?.data?.results,
        });

        toast.success("Container Group delete successfully!!");
      })
      .catch((error) => {
        dispatch({
          type: Add_CONTAINER_GROUP,
          payload: getAllContainerGroup?.filter((item) =>
            SelectedContainerGroup?.includes(item?.id)
          ),
        });
        toast.error("Something went wrong. Please try again!!");
      });
  };
  const singlDeleteContainerGroup = () => {
    let id = deleteSelectedId;
    const deletedData = allContainerGroup?.find((item) => item?.id === id);
    dispatch({ type: REMOVE_CONTAINER_GROUP, payload: id });
    DeleteSingleContainerGroup(id)
      .then((response) => {
        dispatch({
          type: REMOVE_SINGLE_CONTAINER_GROUP_SUCCESS,
          payload: response?.data?.results,
        });
        toast.success("Container Group delete successfully!!");
      })
      .catch((error) => {
        dispatch({
          type: Add_CONTAINER_GROUP,
          payload: deletedData,
        });
        toast.error("Something went wrong. Please try again!!");
      });
    setDeleteSelectedId(null);
    setShowMultipleDeleteModal(false);
  };
  const onSingleDelete = (id) => {
    setShowMultipleDeleteModal(true);
    setDeleteSelectedId(id);
  };
  useEffect(() => {
    // getAllContainerGroupList();
    CheckIsItAccessible("assignCustomer", "customer") &&
    dispatch(getAllCustomers());
    !Object.keys(allContainersLimited)?.includes("results") &&
      getContainerLimited()
        .then((response) => {
          dispatch({
            type: ALL_CONTAINER,
            payload: response?.data,
          });
        })
        .catch((error) => {
          toast.error("Something went wrong. Please try again!!");
        });
    allContainerGroupUser.length === 0 &&
      getAllContainerGroupUser()
        .then((response) => {
          dispatch({
            type: ALL_CONTAINER_GROUP_USER,
            payload: response?.data?.results,
          });
        })
        .catch((error) => {
          toast.error("Something went wrong. Please try again!!");
        });

    !Object.keys(AllCustomer)?.includes("results") &&
      dispatch(allCustomersList());

    allWorkPlan?.length === 0 &&
      getAllWorkPlan()
        .then((response) => {
          dispatch({
            type: GET_ALL_WORK_PLAN_SUCCESS,
            payload: response?.data?.results,
          });
        })
        .catch((error) => {
          toast.error("Something went wrong. Please try again!!");
        });
  }, []);
  const handlePageChange = (page) => {
    if (page !== currentPage) {
      setCurrentPage(page);
      getAllContainerGroupList(page);
    }
  };
  useEffect(() => {
    if (CheckboxList) {
      let checkeduserList = 0;
      let selectedLocation = [];
      Object.keys(CheckboxList).forEach((key, i) => {
        if (CheckboxList[key]) {
          selectedLocation.push(parseInt(key));
          checkeduserList++;
        }
      });
      if (checkeduserList > 0) {
        setCheckboxListCount(checkeduserList);
        setSelectedContainerGroup(selectedLocation);
        setbuttonVisible(true);
      } else {
        setbuttonVisible(false);
      }
    } else {
      setbuttonVisible(false);
    }
  }, [CheckboxList]);

  const handleApply = () => {
    const customerIds = selectedCustomer.map((item) => item.id);
    const containerIds = selectedContainer.map((item) => item.id);
    getAllContainerGroup(
      1,
      10,
      customerIds.join(","),
      createdBy,
      containerIds.join(","),
      debouncedSearch
    )
      .then((response) => {
        dispatch({
          type: ALL_CONTAINER_GROUP,
          payload: response?.data?.results,
        });
        setFilterContainerGroupDialogShow(false);
        setTotalLengthContainerGroup(response?.data?.total);
        setCurrentPage(1);
      })
      .catch((error) => {
        toast.error("Something went wrong. Please try again!!");
      });
  };
  const onHandleAddContainerModalShow = () => {
    setAddContainerDialogShow(true);
    !Object.keys(allContainerType)?.includes("results") &&
      getContainerTypeLimited()
        .then((response) => {
          dispatch({
            type: ALL_CONTAINER_TYPE,
            payload: response?.data,
          });
        })
        .catch((error) => {
          toast.error("Something went wrong. Please try again!!");
        });
    allContainerUser.length === 0 &&
      getAllContainerUser()
        .then((response) => {
          dispatch({
            type: ALL_CONTAINER_USER,
            payload: response?.data?.results,
          });
        })
        .catch((error) => {
          toast.error("Something went wrong. Please try again!!");
        });
    Cities.length === 0 && dispatch(getAllCitiesWithLimitedData());
    Zones.length === 0 && dispatch(getAllZonesWithLimitedData());
    Locations.length === 0 && dispatch(getAllLocationWithLimitedData());
    allWasteFractions?.length === 0 &&
      getAllWasteFractions()
        .then((response) => {
          dispatch({
            type: GET_ALL_WASTE_FRACTIONS_SUCCESS,
            payload: response?.data?.results,
          });
        })
        .catch((error) => {
          toast.error("Something went wrong. Please try again!!");
        });
    allOperationalStatus?.length === 0 &&
      getAllOerationalStatus()
        .then((response) => {
          dispatch({
            type: GET_ALL_OPERATIONAL_STATUS_SUCCESS,
            payload: response?.data?.results,
          });
        })
        .catch((error) => {
          toast.error("Something went wrong. Please try again!!");
        });
    Vehicles?.length === 0 && dispatch(getAllVehicleLimited());
  };
  return (
    <LayoutContainer>
      <div className="congroup dashboard-view">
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
                        onChange={(e) => handleSearch(e.target.value)}
                      />
                    </div>
                    <div className="filter-box">
                      <button
                        type="button"
                        className="btn btn-filter btn"
                        onClick={() => setFilterContainerGroupDialogShow(true)}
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
                      </button>
                      {filterContainerGroupDialogShow && (
                        <FilterContainerGroupDialog
                          onHide={() =>
                            setFilterContainerGroupDialogShow(false)
                          }
                          selectedCustomer={selectedCustomer}
                          setSelectedCustomer={setSelectedCustomer}
                          selectedContainer={selectedContainer}
                          setSelectedContainer={setSelectedContainer}
                          createdBy={createdBy}
                          setCreatedBy={setCreatedBy}
                          handleApply={handleApply}
                        />
                      )}
                    </div>
                  </div>
                  {buttonVisible ? (
                    <div className="delete-items">
                      <div>
                        <span>{CheckboxListCount}</span> {"Selected"}
                      </div>
                      {CheckIsItAccessible("delete", "containertype") && (
                        <Button
                          className="btn-delete"
                          variant=""
                          onClick={() => setShowMultipleDeleteModal(true)}
                        >
                          {translate("Delete_Selected")}
                        </Button>
                      )}
                    </div>
                  ) : (
                    <div className="table-top-right">
                      {CheckIsItAccessible("add", "container") && (
                        <CustomizedButton
                          variant=""
                          className="btn btn-opacity"
                          onClick={() => {
                            onHandleAddContainerModalShow();
                          }}
                          icon={addIconColor}
                          name={translate("Add Container")}
                        />
                      )}
                      {CheckIsItAccessible("add", "containergroup") && (
                        <CustomizedButton
                          variant=""
                          className="btn btn-opacity"
                          onClick={() => {
                            setAddContainerGroupDialogShow(true);
                          }}
                          icon={addIconColor}
                          name={translate("Add Container Group")}
                        />
                      )}
                    </div>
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
                                onChange={(e) => handleAllChange(e)}
                              />
                            </div>
                          </th>
                          <th style={getLanguageBasedAlignmentTable()}>{translate("Container Group Name")}</th>
                          <th style={getLanguageBasedAlignmentTable()}>{translate("Description")}</th>
                          <th style={getLanguageBasedAlignmentTable()}>{translate("GROUPED CONTAINERS")}</th>
                          {/* <th className="w-2">{translate("Workplan")}</th> */}
                          <th style={getLanguageBasedAlignmentTable()}>{translate("Created_by")}</th>

                          <th style={getLanguageBasedAlignmentTable()}>{translate("Actions")}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {allContainerGroup?.map((item) => {
                          return (
                            <tr key={item?.id}>
                              <td style={getLanguageBasedAlignmentTable()}>
                                <div className="table-check-box">
                                  <input
                                    aria-label="option 1"
                                    type="checkbox"
                                    className="form-check-input"
                                    onChange={(e) =>
                                      handleSingleChecked(e, item.id)
                                    }
                                    checked={CheckboxList[item.id]}
                                  />
                                </div>
                              </td>
                              <td style={getLanguageBasedAlignmentTable()}>
                                <span className="customer-list mb-1 ">
                                  {item?.name}
                                </span>
                              </td>

                              <td style={getLanguageBasedAlignmentTable()}>{item?.description}</td>
                              <td style={getLanguageBasedAlignmentTable()}>
                                {item?.containers?.length > 0 && (
                                  <div
                                    className="customer-box"
                                    onClick={() =>
                                      setViewUpdateModal(!viewUpdateModal)
                                    }
                                  >
                                    {item?.containers?.map((inner_item) => {
                                      return (
                                        <span
                                          className="customer-list mb-1"
                                          key={inner_item?.id}
                                        >
                                          {inner_item?.name}
                                        </span>
                                      );
                                    })}
                                  </div>
                                )}
                              </td>
                              {/* <td style={getLanguageBasedAlignmentTable()}>{item?.work_plan?.title}</td> */}
                              <td style={getLanguageBasedAlignmentTable()}>{item?.created_by?.username}</td>

                              <td style={getLanguageBasedAlignmentTable()}>
                                <Dropdown className="action-dropdown">
                                  <Dropdown.Toggle
                                    variant=""
                                    id="dropdown-basic"
                                  >
                                    {" "}
                                    {translate("Action")}{" "}
                                  </Dropdown.Toggle>
                                  <Dropdown.Menu>
                                    {CheckIsItAccessible(
                                      "view",
                                      "containergroup"
                                    ) ? (
                                      <Dropdown.Item
                                        href="#"
                                        onClick={() => {
                                          setSingleContainerGroup(item);
                                          setViewContainerGroupDialogShow(true);
                                        }}
                                      >
                                        {translate("View")}
                                      </Dropdown.Item>
                                    ) : (
                                      ""
                                    )}
                                    {CheckIsItAccessible(
                                      "change",
                                      "containergroup"
                                    ) ? (
                                      <Dropdown.Item
                                        href="#"
                                        onClick={() => {
                                          setSingleContainerGroup(item);
                                          setEditContainerGroupDialogShow(true);
                                        }}
                                      >
                                        {translate("Edit")}{" "}
                                      </Dropdown.Item>
                                    ) : (
                                      ""
                                    )}
                                    {CheckIsItAccessible(
                                      "delete",
                                      "containergroup"
                                    ) ? (
                                      <Dropdown.Item
                                        href="#"
                                        onClick={() => {
                                          onSingleDelete(item?.id);
                                          // getAllContainerTypeList();
                                        }}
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
                          );
                        })}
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
                  <Row style={{ display: "flex-end" }}>
                    <Col lg={12}>
                      <CustomPagination
                        className="pagination-bar"
                        currentPage={currentPage}
                        totalCount={totalLengthContainerGroup}
                        pageSize={10}
                        onPageChange={(page) => handlePageChange(page)}
                      />
                    </Col>
                  </Row>
                </div>
              </div>
              {/* Add New Container Group start */}
              {addContainerGroupDialogShow && (
                <AddContainerGroupDialog
                  onHide={() => setAddContainerGroupDialogShow(false)}
                />
              )}
              {/* Add New Container Group end */}
              {addContainerDialogShow && (
                <AddContainerDialog
                  onHide={() => setAddContainerDialogShow(false)}
                  setCurrentPage={setCurrentPage}
                />
              )}
              {/* ======================== */}
              {/* Edit Container Group start */}
              {editContainerGroupDialogShow && (
                <EditContainerGroupDialog
                  onHide={() => setEditContainerGroupDialogShow(false)}
                  singleContainerGroup={singleContainerGroup}
                  setSingleContainerGroup={setSingleContainerGroup}
                />
              )}
              {/*Edit Container Group end */}
              {/* ======================= */}
              {/*View Container Group start */}
              {viewContainerGroupDialogShow && (
                <ViewContainerGroupDialog
                  onHide={() => setViewContainerGroupDialogShow(false)}
                  singleContainerGroup={singleContainerGroup}
                  setEditContainerGroupDialogShow={
                    setEditContainerGroupDialogShow
                  }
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
        </Container>
      </div>
      <DeleteAllContainerGroupDialog
        ShowMultipleDeleteModal={ShowMultipleDeleteModal}
        handleMultipleDeleteModalClose={handleMultipleDeleteModalClose}
        handleMultipleContainerGroupDelete={handleMultipleContainerGroupDelete}
      />
    </LayoutContainer>
  );
};

export default Test;
