import React, { useState, useMemo, useEffect } from "react";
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
import CustomPagination from "../../CustomPagination";
import addIconColor from "../../assets/images/add-iconColor.svg";
import addInviteUser from "../../assets/images/add-Invite-User.svg";
import { HiFilter } from "react-icons/hi";
import Header from "../../Components/Header";
import { useDispatch, useSelector } from "react-redux";
import { ToastContainer, toast } from "react-toastify";
import moment from "moment";
import "../../Css/UserList.css";
import {
  getAllCustomerUsers,
  setInitialVal,
  getAllRoles,
  AddCustomerUser,
  InviteCustomerUser,
  getSingleUser,
  updateSingleUser,
  deleteSingleUser,
  deleteSelectedUsers,
  getAllCustomerOwners,
  getAllServiceProviderOwners,
  getAllServiceProviderAdmins,
  getAllCustomerAdmins,
  getAllCustomerNamesList,
  getAllCreatedByUsers,
} from "../../Redux/Action/userAction.js";
import { useLocation } from "react-router-dom";
import LayoutContainer from "../../Containers/LayoutContainer";
import { CheckIsItAccessible } from "../../Helper";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect";
import {
  getAllContracts,
  handleShowLoader,
} from "../../Redux/Action/contractAction.js";
import { AddAndEditUserModal } from "./AddAndEditUserModal";
import { FilterUserModal } from "./FilterUserModal";
import { DeleteSingleUserModal } from "./DeleteSingleUserModal";
import { DeleteMultipleUserModal } from "./DeleteMultipleUserModal";
import {
  GET_SUCCESS_ADD_CUSTOMER_USER,
  GET_SUCCESS_DELETE_SELECTED_USER,
  GET_SUCCESS_DELETE_SINGLE_USER,
  GET_SUCCESS_UPDATE_SINGLE_USER,
} from "../../Redux/Action/types";
import { Switch } from "@mui/material";
import Drivers from "../Drivers";
import { getLanguageBasedAlignmentTable } from "@/helpers/common";
import { useTranslation } from "react-i18next";

let PageSize = 10;

const Users = () => {
  const dispatch = useDispatch();
  const {t:translate} = useTranslation()

  const browserLocation = useLocation();
  const {
    allCustomerUsers,
    allRoles,
    successAddCustomerUser,
    successInviteCustomerUser,
    singleUser,
    successUpdateUser,
    successDeleteUser,
    successDeleteSelectedUser,
    allCustomerNamesList,
    total,
    getAllCreatedByUser,
    currentAction,
  } = useSelector((state) => state.userReducer);
  // const [InviteUserShow, setShow] = useState(false);
  const [addUserShow, setAddShow] = useState(false);
  // const [userView, userSetShow] = useState(false);
  const [CheckboxList, setCheckboxList] = useState([]);
  const [currentPage, setcurrentPage] = useState(1);
  const [selectAllUsers, setselectAllUsers] = useState(false);
  const [buttonVisible, setbuttonVisible] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [CreatedByFilter, setCreatedByFilter] = useState("");
  const [RoleByFilter, setRoleByFilter] = useState("");
  // const [editUserShow, editUserSetShow] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [ActionType, setActionType] = useState("");
  const [ActionId, setActionId] = useState("");
  const [ShowMultipleDeleteModal, setShowMultipleDeleteModal] = useState(false);
  const [SelectedUsers, setSelectedUsers] = useState([]);
  const [CheckboxListCount, setCheckboxListCount] = useState(0);
  const [RoleVal, setRoleVal] = useState("");
  const [queryString, setQueryString] = useState("");
  const [singleUserForEdit, setSingleUserForEdit] = useState({});
  const [initial, setInitial] = useState(true);
  const [CustomersFilter, setCustomersFilter] = useState([]);

  const [getChangePage, setChangePage] = useState("users");

  // const editUserHandleClose = () => editUserSetShow(false);
  // const editUserHandleShow = () => editUserSetShow(true);
  // const deleteModalhandleShow = () => deleteModaSetShow(true);
  // const InviteUserHandleClose = () => setShow(false);
  // const InviteUserHandleShow = () => setShow(true);
  const addUserHandleClose = () => setAddShow(false);
  // const userViewHandleClose = () => userSetShow(false);
  // const userViewHandleShow = () => userSetShow(true);
  const handleMultipleDeleteModalClose = () =>
    setShowMultipleDeleteModal(false);

  const addUserHandleShow = (type) => {
    setActionType(type);
    setAddShow(true);
  };

  useEffect(() => {
    if (Object.keys(allCustomerUsers).includes("results") && initial) {
      dispatch(getAllCreatedByUsers());
      dispatch(getAllRoles());
      dispatch(getAllCustomerAdmins());
      dispatch(getAllServiceProviderAdmins());
      dispatch(getAllServiceProviderOwners());
      dispatch(getAllCustomerOwners());
      if (
        CheckIsItAccessible("assignCustomer", "customer") &&
        localStorage.getItem("is_admin") === "false"
      ) {
        dispatch(getAllCustomerNamesList());
      }
      localStorage.getItem("is_admin") === "true" &&
        dispatch(getAllContracts("", true));
      setInitial(false);
    }
  }, [allCustomerUsers]);

  useEffect(() => {
    dispatch(getAllCustomerUsers(currentPage, PageSize));
    var roleVal = localStorage.getItem("role").trim();
    setRoleVal(roleVal);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [browserLocation]);

  const handlePageChange = (page) => {
    dispatch(handleShowLoader(true));
    if (page !== currentPage) {
      setcurrentPage(page);
      dispatch(getAllCustomerUsers(page, PageSize, queryString));
    }
  };

  /* start checkbox */
  const handleAllChange = (e) => {
    setselectAllUsers(e.target.checked);
    let newDatas = [];
    currentTableData?.forEach((data) => {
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

  const handleSingleChecked = (e, id) => {
    setselectAllUsers(false);
    setCheckboxList({ ...CheckboxList, [id]: e.target.checked });
  };

  useEffect(() => {
    if (CheckboxList) {
      let checkeduserList = 0;
      let selectedLocation = [];
      Object.keys(CheckboxList).forEach((key, i) => {
        if (CheckboxList[key]) {
          selectedLocation.push(key);
          checkeduserList++;
        }
      });
      if (checkeduserList > 0) {
        setCheckboxListCount(checkeduserList);
        setSelectedUsers(selectedLocation);
        setbuttonVisible(true);
      } else {
        setbuttonVisible(false);
      }
    } else {
      setbuttonVisible(false);
    }
  }, [CheckboxList]);

  

  const clearAllCheckbox = () => {
    setCheckboxList([]);
    setbuttonVisible(false);
  };
  /* end checkbox */

  const currentTableData = useMemo(() => {
    const firstPageIndex = (currentPage - 1) * PageSize;
    const lastPageIndex = firstPageIndex + PageSize;
    return allCustomerUsers?.results?.slice(firstPageIndex, lastPageIndex);
  }, [currentPage, allCustomerUsers?.results]);

  useEffect(() => {
    if (successAddCustomerUser?.status === 201) {
      dispatch(getAllCustomerUsers(currentPage, PageSize));
      addUserHandleClose();
      // dispatch(setInitialVal());
      toast.success("User Created Successfully.");
      dispatch({ type: GET_SUCCESS_ADD_CUSTOMER_USER, payload: {} });
    } else {
      if (successAddCustomerUser?.data?.detail) {
        toast.error(successAddCustomerUser?.data?.detail);
      }
    } // eslint-disable-next-line react-hooks/exhaustive-deps
    if (successAddCustomerUser?.status === 500) {
      toast.error("Something went wrong!!");
      dispatch({ type: GET_SUCCESS_ADD_CUSTOMER_USER, payload: {} });
    }
  }, [successAddCustomerUser]);

  useEffect(() => {
    if (successInviteCustomerUser?.status === 201) {
      dispatch(getAllCustomerUsers(currentPage, PageSize));
      addUserHandleClose();
      // dispatch(setInitialVal());
      toast.success("An invitation was successfully sent to this user.");
    } else if (
      successInviteCustomerUser?.status === 400 ||
      successInviteCustomerUser?.status === 409 ||
      successInviteCustomerUser?.status === 403
    ) {
      // if (successInviteCustomerUser?.data?.detail != "") {
      toast.error(successInviteCustomerUser?.data?.detail);
      // dispatch(setInitialVal());
      // }
    }
  }, [successInviteCustomerUser]);

  const handleUserUpdate = (id) => {
    setAddShow(true);
    setActionId(id);
    setActionType("edit");
    dispatch(getSingleUser(id));
  };

  useEffect(() => {
    if (Object.keys(singleUser).length > 0) {
      setSingleUserForEdit(singleUser);
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [singleUser]);

  useEffect(() => {
    if (successUpdateUser === 200) {
      toast.success("User updated successfully.");
      dispatch(getAllCustomerUsers(currentPage, PageSize));
      addUserHandleClose();
      dispatch({ type: GET_SUCCESS_UPDATE_SINGLE_USER, payload: {} });
      // dispatch(setInitialVal());
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successUpdateUser]);

  useEffect(() => {
    if (
      successDeleteUser === 200 &&
      currentAction === GET_SUCCESS_DELETE_SINGLE_USER
    ) {
      dispatch(getAllCustomerUsers(currentPage, PageSize));
      // dispatch(setInitialVal());
      setShowDeleteModal(false);
      clearAllCheckbox();
      toast.success("User deleted successfully.");
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successDeleteUser, currentAction]);

  const handleDeleteUserModal = (id) => {
    setActionId(id);
    setShowDeleteModal(true);
  };

  // START DELETE SELECTED  User

  const applyFilter = (searchString = "") => {
    let queryString = "";
    if (CreatedByFilter !== "") {
      queryString += "&created_by=" + CreatedByFilter;
    }
    if (RoleByFilter !== "") {
      queryString += "&role=" + RoleByFilter;
    }
    if (searchString !== "") {
      queryString += "&q=" + searchString;
    }
    setQueryString(queryString);
    dispatch(getAllCustomerUsers(1, PageSize, queryString));
    setShowFilterModal(false);
  };

  useEffect(() => {
    if (
      successDeleteSelectedUser === 204 &&
      currentAction === GET_SUCCESS_DELETE_SELECTED_USER
    ) {
      toast.success("Selected users Deleted Successfully!");
      dispatch(getAllCustomerUsers(currentPage, PageSize));
      // dispatch(setInitialVal());
      clearAllCheckbox();
      handleMultipleDeleteModalClose();
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successDeleteSelectedUser, currentAction]);

  const setChange = () => {
    setChangePage(getChangePage !== "users" ? "users" : "drivers");
  };
  //END DELETE SELECTED  VEHICLE
  const label = {
    inputProps: { "aria-label": "Size switch demo", color: "#7239EA" },
  };
  return (
    <>
      {getChangePage === "users" ? (
        <LayoutContainer>
          <div className="dashboard-view">
            <Container fluid>
              <Row>
                <Col lg={12}>
                  <Header userPageStatus={getChangePage} />
                </Col>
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
                            placeholder={"Search"}
                            onChange={(e) => {
                              applyFilter(e.target.value);
                            }}
                          />
                        </Form.Group>
                        <div className="filter-box">
                          <Button
                            variant=""
                            className="btn btn-filter"
                            onClick={() => setShowFilterModal(!false)}
                          >
                            <HiFilter />
                            {translate("Filter")}
                          </Button>
                          {showFilterModal === true ? (
                            <FilterUserModal
                              PageSize={PageSize}
                              onHide={() => setShowFilterModal(false)}
                              CreatedByFilter={CreatedByFilter}
                              RoleByFilter={RoleByFilter}
                              setCreatedByFilter={setCreatedByFilter}
                              setRoleByFilter={setRoleByFilter}
                              CustomersFilter={CustomersFilter}
                              setCustomersFilter={setCustomersFilter}
                              queryString={queryString}
                              setQueryString={setQueryString}
                            />
                          ) : null}
                        </div>
                        {
                          localStorage.getItem('language') === 'he' ?
                            <>
                              {translate("Users List")}

                              <Switch
                                {...label}
                                defaultChecked
                                onChange={() => setChange()}
                              />{" "}
                              {translate("Drivers")}

                            </>
                            :
                            <>
                              {translate("Drivers")}
                              <Switch
                                {...label}
                                defaultChecked
                                onChange={() => setChange()}
                              />{" "}
                              {translate("Users List")}
                            </>
                        }

                      </div>
                      <div className="table-top-right" style={{ flexDirection: localStorage.getItem('language') === 'he' ? 'row-reverse' : 'row' }}>
                        {buttonVisible ? (
                          <div className="delete-items">
                            <button>
                              <span>{CheckboxListCount}</span>{" "}
                              {translate("Selected")}
                            </button>
                            {CheckIsItAccessible("delete", "user_data") && (
                              <Button
                                className="btn-delete"
                                variant=""
                                onClick={() => setShowMultipleDeleteModal(true)}
                              >
                                {translate("Delete Selected")}
                              </Button>
                            )}
                          </div>
                        ) : (
                          <Button
                            variant=""
                            className="btn invite-user-btn"
                            onClick={() => addUserHandleShow("invite")}
                          >
                            <img src={addInviteUser} alt="" />
                            {translate("Invite User")}
                          </Button>
                        )}

                        {!buttonVisible &&
                          CheckIsItAccessible("add", "user_data") ? (
                          <Button
                            variant=""
                            className="btn btn-fill"
                            onClick={() => addUserHandleShow("add")}
                          >
                            <img src={addIconColor} alt="" />{" "}
                            {translate("Create User")}
                          </Button>
                        ) : (
                          ""
                        )}
                      </div>
                    </div>
                    <div className="dashboard-table user-list-table">
                      <Table responsive>
                        <thead>
                          <tr>
                            <th style={getLanguageBasedAlignmentTable()}>
                              <Form.Check
                                className="table-check-box"
                                aria-label="option 1"
                                checked={selectAllUsers}
                                onChange={(e) => handleAllChange(e)}
                              />
                            </th>
                            <th style={getLanguageBasedAlignmentTable()}>{translate("User Name")}</th>
                            <th style={getLanguageBasedAlignmentTable()}> {translate("ROLE")}</th>
                            <th style={getLanguageBasedAlignmentTable()}>{translate("Service Provider")}</th>
                            <th style={getLanguageBasedAlignmentTable()}>{translate("Customer")}</th>
                            <th style={getLanguageBasedAlignmentTable()}>{translate("Created By")}</th>
                            <th style={getLanguageBasedAlignmentTable()}>{translate("LAST LOGIN")}</th>
                            <th style={getLanguageBasedAlignmentTable()}>{translate("Joined date")}</th>
                            <th style={getLanguageBasedAlignmentTable()}>{translate("Actions")}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {allCustomerUsers?.results?.map((data, index) => (
                            <tr>
                              <td style={getLanguageBasedAlignmentTable()}>
                                {data.disable_action === false && (
                                  <Form.Check
                                    className="table-check-box"
                                    aria-label="option 1"
                                    onChange={(e) =>
                                      handleSingleChecked(e, data.id)
                                    }
                                    checked={CheckboxList[data.id]}
                                  />
                                )}
                              </td>
                              <td style={getLanguageBasedAlignmentTable()}>
                                {data.first_name} {data.last_name} <br />
                                {data.username}
                              </td>
                              <td style={getLanguageBasedAlignmentTable()}>{data?.role?.name}</td>
                              <td style={getLanguageBasedAlignmentTable()}>{data?.contract?.contract_name}</td>
                              <td style={getLanguageBasedAlignmentTable()}>{data?.customer?.customer_name}</td>
                              <td style={getLanguageBasedAlignmentTable()}>{data?.created_by?.email}</td>
                              <td style={getLanguageBasedAlignmentTable()}>
                                {moment(data.updated_at).format(
                                  "DD-MM-YYYY hh:mm:ss"
                                )}
                              </td>
                              <td style={getLanguageBasedAlignmentTable()}>
                                {moment(data.created_at).format(
                                  "DD-MM-YYYY hh:mm:ss"
                                )}
                              </td>
                              <td style={getLanguageBasedAlignmentTable()}>
                                <Nav.Link href="/contracts">
                                  {/* <MdOutlineWork /> */}{" "}
                                </Nav.Link>
                                <Dropdown className="action-dropdown">
                                  <Dropdown.Toggle
                                    variant=""
                                    id="dropdown-basic"
                                  >
                                    {translate("Action")}
                                  </Dropdown.Toggle>
                                  <Dropdown.Menu>
                                    {CheckIsItAccessible(
                                      "view",
                                      "user_data"
                                    ) && (
                                        <Dropdown.Item
                                          href={"/userdetails/" + data.id}
                                        // onClick={userViewHandleShow}
                                        >
                                          {translate("View")}
                                        </Dropdown.Item>
                                      )}
                                    {data.disable_action === false &&
                                      CheckIsItAccessible(
                                        "change",
                                        "user_data"
                                      ) && (
                                        <Dropdown.Item
                                          href=""
                                          onClick={() =>
                                            handleUserUpdate(data.id)
                                          }
                                        >
                                          {translate("Edit")}
                                        </Dropdown.Item>
                                      )}
                                    {data.disable_action === false &&
                                      CheckIsItAccessible(
                                        "delete",
                                        "user_data"
                                      ) && (
                                        <Dropdown.Item
                                          href=""
                                          onClick={() =>
                                            handleDeleteUserModal(data.id)
                                          }
                                        >
                                          {translate("Delete")}
                                        </Dropdown.Item>
                                      )}
                                  </Dropdown.Menu>
                                </Dropdown>
                              </td>
                            </tr>
                          ))}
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
              <Row>{/* <DataTable /> */}</Row>
              <DeleteSingleUserModal
                userId={ActionId}
                visibility={showDeleteModal}
                onHide={() => setShowDeleteModal(false)}
              />
              <DeleteMultipleUserModal
                visibility={ShowMultipleDeleteModal}
                SelectedUsers={SelectedUsers}
                onHide={() => setShowMultipleDeleteModal(false)}
              />
              {/* Add User model  */}
              <AddAndEditUserModal
                visibility={addUserShow}
                onHide={() => {
                  setAddShow(false);
                  setSingleUserForEdit({});
                }}
                ActionType={ActionType}
                ActionId={ActionId}
                singleUserForEdit={singleUserForEdit}
              />
              {/* Add User model  over */}
            </Container>
            <ToastContainer />
          </div>
        </LayoutContainer>
      ) : (
        <Drivers
          getChangePage={getChangePage}
          isFromUser setChange={setChange} />
      )}
    </>
  );
};

export default Users;
