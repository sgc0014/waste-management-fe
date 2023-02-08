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
import { handleShowLoader } from "../../Redux/Action/contractAction.js";

let PageSize = 10;

const Users = () => {
  const dispatch = useDispatch();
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
  } = useSelector((state) => state.userReducer);
  // const [InviteUserShow, setShow] = useState(false);
  const [addUserShow, setAddShow] = useState(false);
  // const [userView, userSetShow] = useState(false);
  const [CheckboxList, setCheckboxList] = useState([]);
  const [currentPage, setcurrentPage] = useState(1);
  const [selectAllUsers, setselectAllUsers] = useState(false);
  const [buttonVisible, setbuttonVisible] = useState(false);
  const [showDeleteModal, deleteModaSetShow] = useState(false);
  const [CreatedByFilter, setCreatedByFilter] = useState("");
  const [RoleByFilter, setRoleByFilter] = useState("");
  // const [editUserShow, editUserSetShow] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [FirstName, setFirstName] = useState("");
  const [LastName, setLastName] = useState("");
  const [Customer, setCustomer] = useState([]);
  const [Email, setEmail] = useState("");
  const [Password, setPassword] = useState("");
  const [Role, setRole] = useState("");
  const [ChangePassword, setChangePassword] = useState(false);
  const [PasswordComplexity, setPasswordComplexity] = useState(false);
  const [ActionType, setActionType] = useState("");
  const [ActionId, setActionId] = useState("");
  const [ShowMultipleDeleteModal, setShowMultipleDeleteModal] = useState(false);
  const [SelectedUsers, setSelectedUsers] = useState([]);
  const [CheckboxListCount, setCheckboxListCount] = useState(0);
  const [RoleVal, setRoleVal] = useState("");
  const [queryString, setQueryString] = useState("");

  // const editUserHandleClose = () => editUserSetShow(false);
  // const editUserHandleShow = () => editUserSetShow(true);
  const deleteModalHandleClose = () => deleteModaSetShow(false);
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
    dispatch(getAllRoles());
    CheckIsItAccessible("assignCustomer", "customer") && dispatch(getAllCustomerNamesList());
  };

  useEffect(()=>{
    dispatch(getAllCreatedByUsers());
    dispatch(getAllRoles());
  },[])
  useEffect(() => {
    dispatch(getAllCustomerUsers(currentPage, PageSize));
    dispatch(getAllCustomerAdmins());
    dispatch(getAllServiceProviderAdmins());
    dispatch(getAllServiceProviderOwners());
    dispatch(getAllCustomerOwners());
    var roleVal = localStorage.getItem("role").trim();
    setRoleVal(roleVal);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [browserLocation]);

  const handlePageChange = (page) => {
    dispatch(handleShowLoader(true));
    if (page !== currentPage) {
      setcurrentPage(page);
      dispatch(getAllCustomerUsers(page, PageSize));
    }
  };

  /* start checkbox */
  const handleAllChange = (e) => {
    setselectAllUsers(e.target.checked);
    let newDatas = [];
    currentTableData?.forEach((data) => {
      if (CheckboxList.length > 0) {
        newDatas = CheckboxList?.forEach((Checkbox) => {
          return { ...Checkbox, [data.id]: e.target.checked };
        });
      } else {
        newDatas = { ...newDatas, [data.id]: e.target.checked };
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

  const handleCreateUser = () => {
    let requiredCheck = false;
    if (!FirstName) {
      toast.error("Please Enter First Name");
      requiredCheck = true;
    }
    if (!LastName) {
      toast.error("Please Enter Last Name");
      requiredCheck = true;
    }
    if (!Email) {
      toast.error("Please Enter Email");
      requiredCheck = true;
    }
    if (ActionType === "add" && !Password) {
      toast.error("Please Enter Password");
      requiredCheck = true;
    }
    if (!Role) {
      toast.error("Please select role");
      requiredCheck = true;
    }
    if (requiredCheck) {
      return false;
    }
    const createData = {
      first_name: FirstName,
      last_name: LastName,
      email: Email,
      customer: Customer.length > 0 ? Customer.at(0).id : null,
      password: Password,
      role: Role,
      change_password: ChangePassword ? true : false,
      password_complexity: PasswordComplexity ? true : false,
    };

    if (ActionType === "invite") {
      dispatch(InviteCustomerUser(createData));
    } else {
      dispatch(AddCustomerUser(createData));
    }
  };

  useEffect(() => {
    if (successAddCustomerUser?.status === 201) {
      dispatch(getAllCustomerUsers(currentPage, PageSize));
      addUserHandleClose();
      // dispatch(setInitialVal());
      toast.success("User Created Successfully.");
    } else {
      if (successAddCustomerUser?.data?.detail) {
        toast.error(successAddCustomerUser?.data?.detail);
      }
    } // eslint-disable-next-line react-hooks/exhaustive-deps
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
    dispatch(getAllRoles());
    dispatch(getSingleUser(id));
  };

  useEffect(() => {
    if (singleUser) {
      setFirstName(singleUser.first_name);
      setLastName(singleUser.last_name);
      setEmail(singleUser.email);
      setRole(singleUser?.role?.id);
      setPasswordComplexity(singleUser.password_complexity);
      setChangePassword(singleUser.change_password);
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [singleUser]);

  const handleUpdateUser = () => {
    let requiredCheck = false;
    if (!FirstName) {
      toast.error("Please Enter First Name");
      requiredCheck = true;
    }
    if (!LastName) {
      toast.error("Please Enter Last Name");
      requiredCheck = true;
    }
    if (!Email) {
      toast.error("Please Enter Email");
      requiredCheck = true;
    }
    // if (!Password) {
    //   toast.error("Please Enter Password");
    //   requiredCheck = true;
    // }
    if (!Role) {
      toast.error("Please select role");
      requiredCheck = true;
    }
    if (requiredCheck) {
      return false;
    }
    const createData = {
      first_name: FirstName,
      last_name: LastName,
      email: Email,
      customer: Customer.length > 0 ? Customer.at(0).id : null,
      // password: Password,
      role: Role,
      change_password: ChangePassword,
      password_complexity: PasswordComplexity,
    };
    dispatch(updateSingleUser(ActionId, createData));
  };

  useEffect(() => {
    if (successUpdateUser === 200) {
      dispatch(getAllCustomerUsers(currentPage, PageSize));
      addUserHandleClose();
      // dispatch(setInitialVal());
      toast.success("User updated successfully.");
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successUpdateUser]);

  const handleDeleteUser = () => {
    dispatch(deleteSingleUser(ActionId));
  };

  useEffect(() => {
    if (successDeleteUser === 204) {
      dispatch(getAllCustomerUsers(currentPage, PageSize));
      deleteModalHandleClose();
      // dispatch(setInitialVal());
      clearAllCheckbox();
      toast.success("User deleted successfully.");
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successDeleteUser]);

  const handleDeleteUserModal = (id) => {
    setActionId(id);
    deleteModaSetShow(true);
  };

  // START DELETE SELECTED  User
  const handledeleteSelectedUsers = () => {
    const Ids = SelectedUsers.join(",");
    dispatch(deleteSelectedUsers(Ids));
  };

    const applyFilter = (searchString="") => {
     let queryString = "";
      if (CreatedByFilter !== "") {
        queryString += "&created_by=" + CreatedByFilter;
      }
      if (RoleByFilter !== "") {
        queryString += "&role=" + RoleByFilter;
      }
      if (searchString !== "")
      {
        queryString += "&q=" + searchString;
      }
      setQueryString(queryString);
      dispatch(getAllCustomerUsers(1, PageSize,queryString));
      setShowFilterModal(false);
    };

  useEffect(() => {
    if (successDeleteSelectedUser === 204) {
      toast.success("Selected users Deleted Successfully!");
      dispatch(getAllCustomerUsers(currentPage, PageSize));
      // dispatch(setInitialVal());
      clearAllCheckbox();
      handleMultipleDeleteModalClose();
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successDeleteSelectedUser]);

  //END DELETE SELECTED  VEHICLE

  return (
    <LayoutContainer>
      <div className="dashboard-view">
        <Container fluid>
          <Row>
            <Col lg={12}>
              <Header />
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
                      <Form.Control type="search" placeholder="Search" onChange={(e)=>{
                        applyFilter(e.target.value)
                      }} />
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
                        <div
                          className="filter-model filter-model-detail"
                          show={showFilterModal}
                        >
                          <div className="filter-header">
                            <h3>Filter Options</h3>
                          </div>
                          <div className="filter-body">
                            <Row>
                              <Col lg={12} className="">
                                <Form.Label>Created By</Form.Label>
                                <Form.Select
                                  aria-label="Default select example"
                                  defaultValue={CreatedByFilter}
                                  onChange={(e) =>
                                    setCreatedByFilter(e.target.value)
                                  }
                                >
                                  <option value="">Select Created By</option>
                                  {getAllCreatedByUser?.map((data) => (
                                    <option value={data?.id}>
                                      {data?.username}
                                    </option>
                                  ))}
                                </Form.Select>
                              </Col>
                              <Col lg={12}>
                                <Form.Group className=" " controlId="">
                                  <Form.Label>
                                    Role
                                    <span className="require-star">*</span>{" "}
                                  </Form.Label>
                                  <Form.Select
                                    aria-label="Default select example"
                                    defaultValue={RoleByFilter}
                                    onChange={(e) =>
                                      setRoleByFilter(e.target.value)
                                    }
                                  >
                                    <option>Select Role </option>
                                    {allRoles?.results?.map((data) => (
                                      <option value={data?.id}>
                                        {data?.name}
                                      </option>
                                    ))}
                                  </Form.Select>
                                </Form.Group>
                              </Col>
                            </Row>
                          </div>
                          <div className="filter-footer modal-footer">
                            <div className="model-footer-left"></div>
                            <div className="model-footer-right">
                              <button
                                type="button"
                                class="btn-null btn"
                                onClick={() => setShowFilterModal(false)}
                              >
                                Cancel
                              </button>
                              <button
                                type="button"
                                class="btn-fill btn"
                                onClick={applyFilter}
                              >
                                Save Place
                              </button>
                            </div>
                          </div>
                        </div>
                      ) : null}
                    </div>
                  </div>
                  <div className="table-top-right">
                    {buttonVisible ? (
                      <div className="delete-items">
                        <button>
                          <span>{CheckboxListCount}</span> Selected
                        </button>
                        {CheckIsItAccessible("delete", "user_data") && (
                          <Button
                            className="btn-delete"
                            variant=""
                            onClick={() => setShowMultipleDeleteModal(true)}
                          >
                            Delete Selected
                          </Button>
                        )}
                      </div>
                    ) : (
                      <Button
                        variant=""
                        className="btn invite-user-btn"
                        onClick={() => addUserHandleShow("invite")}
                      >
                        <img src={addInviteUser} alt="" /> Invite User
                      </Button>
                    )}

                    {!buttonVisible &&
                    CheckIsItAccessible("add", "user_data") ? (
                      <Button
                        variant=""
                        className="btn btn-fill"
                        onClick={() => addUserHandleShow("add")}
                      >
                        <img src={addIconColor} alt="" /> Create User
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
                        <th>
                          <Form.Check
                            className="table-check-box"
                            aria-label="option 1"
                            checked={selectAllUsers}
                            onChange={(e) => handleAllChange(e)}
                          />
                        </th>
                        <th>User Name</th>
                        <th>ROLE</th>
                        <th>Service Provider</th>
                        <th>Customer</th>
                        <th>Created By</th>
                        <th>lAST LOGIN</th>
                        <th>Joined date</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {allCustomerUsers?.results?.map((data) => (
                        <tr>
                          <td>
                            <Form.Check
                              className="table-check-box"
                              aria-label="option 1"
                              onChange={(e) => handleSingleChecked(e, data.id)}
                              checked={CheckboxList[data.id]}
                            />
                          </td>
                          <td>
                            {data.first_name} {data.last_name} <br />
                            {data.email}
                          </td>
                          <td>{data?.role?.name}</td>
                          <td>{data?.contract?.contract_name}</td>
                          <td>{data?.customer?.customer_name}</td>
                          <td>{data?.created_by?.email}</td>
                          <td>
                            {moment(data.updated_at).format(
                              "DD-MM-YYYY hh:mm:ss"
                            )}
                          </td>
                          <td>
                            {moment(data.created_at).format(
                              "DD-MM-YYYY hh:mm:ss"
                            )}
                          </td>
                          <td>
                            <Nav.Link href="/contracts">
                              {/* <MdOutlineWork /> */}{" "}
                            </Nav.Link>
                            <Dropdown className="action-dropdown">
                              <Dropdown.Toggle variant="" id="dropdown-basic">
                                Action
                              </Dropdown.Toggle>
                              <Dropdown.Menu>
                                {CheckIsItAccessible("view", "user_data") && (
                                  <Dropdown.Item
                                    href={"/userdetails/" + data.id}
                                    // onClick={userViewHandleShow}
                                  >
                                    View
                                  </Dropdown.Item>
                                )}
                                {CheckIsItAccessible("edit", "user_data") && (
                                  <Dropdown.Item
                                    href=""
                                    onClick={() => handleUserUpdate(data.id)}
                                  >
                                    Edit
                                  </Dropdown.Item>
                                )}
                                {CheckIsItAccessible("delete", "user_data") && (
                                  <Dropdown.Item
                                    href=""
                                    onClick={() =>
                                      handleDeleteUserModal(data.id)
                                    }
                                  >
                                    Delete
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
          <Modal
            className="delete-location"
            show={showDeleteModal}
            onHide={deleteModalHandleClose}
          >
            <Modal.Header closeButton>
              <Modal.Title>Delete User</Modal.Title>
            </Modal.Header>
            <Modal.Body>Are you sure you want to delete this User?</Modal.Body>
            <Modal.Footer>
              <Button
                variant=""
                className="btn-null"
                onClick={deleteModalHandleClose}
              >
                Cancel
              </Button>

              <Button variant="" className="delete" onClick={handleDeleteUser}>
                Delete
              </Button>
            </Modal.Footer>
          </Modal>
          <Modal
            className="delete-location"
            show={ShowMultipleDeleteModal}
            onHide={handleMultipleDeleteModalClose}
          >
            <Modal.Header closeButton>
              {" "}
              <Modal.Title>Delete Users</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              {" "}
              Are you sure you want to delete all selected Users?
            </Modal.Body>
            <Modal.Footer>
              <Button
                variant=""
                className="btn-null"
                onClick={handleMultipleDeleteModalClose}
              >
                Cancel
              </Button>
              <Button
                variant=""
                className="delete"
                onClick={handledeleteSelectedUsers}
              >
                Delete{" "}
              </Button>
            </Modal.Footer>
          </Modal>
          {/* Add User model  */}
          <Modal
            show={addUserShow}
            className="invite-new-user-model invite-new-user-model-custom"
            onHide={addUserHandleClose}
          >
            <Modal.Header closeButton>
              <Modal.Title>
                {ActionType === "invite"
                  ? "Invite New User"
                  : ActionType === "edit"
                  ? "Edit User"
                  : "Add New User"}
              </Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Form className="model-user-fild">
                <Row>
                  <Col lg={6}>
                    <Form.Group className="mb-3" controlId="">
                      <Form.Label>
                        First Name <span className="require-star">*</span>{" "}
                      </Form.Label>
                      <Form.Control
                        type="text"
                        name="nameLocationType"
                        placeholder="First Name Here"
                        value={FirstName}
                        onChange={(e) => setFirstName(e.target.value)}
                      />
                    </Form.Group>
                  </Col>
                  <Col lg={6}>
                    <Form.Group className="mb-3" controlId="">
                      <Form.Label>
                        Last Name <span className="require-star">*</span>{" "}
                      </Form.Label>
                      <Form.Control
                        type="text"
                        name="nameLocationType"
                        placeholder="Last Name Here"
                        value={LastName}
                        onChange={(e) => setLastName(e.target.value)}
                      />
                    </Form.Group>
                  </Col>
                  <Col lg={6}>
                    <Form.Group className="mb-3" controlId="">
                      <Form.Label>
                        Email <span className="require-star">*</span>
                      </Form.Label>
                      <Form.Control
                        type="text"
                        name="nameLocationType"
                        placeholder="Email Here"
                        value={Email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </Form.Group>
                  </Col>
                  {ActionType !== "invite" && ActionType !== "edit" ? (
                    <Col lg={6}>
                      <Form.Group className="mb-3" controlId="">
                        <Form.Label>
                          Password <span className="require-star">*</span>
                        </Form.Label>
                        <Form.Control
                          type="password"
                          name="nameLocationType"
                          placeholder="Password Here"
                          value={Password}
                          onChange={(e) => setPassword(e.target.value)}
                        />
                      </Form.Group>
                    </Col>
                  ) : (
                    ""
                  )}
                  {CheckIsItAccessible("assignCustomer", "customer") && (
                    <Col lg={12} className="my-3">
                      <Form.Label>Customer</Form.Label>
                      <CustomMultiSelect
                        singleSelect
                        options={allCustomerNamesList}
                        displayValue="customer_name"
                        selectedValues={Customer}
                        onSelect={(data) => setCustomer(data)}
                        onRemove={(data) => setCustomer(data)}
                      />
                    </Col>
                  )}
                  {CheckIsItAccessible("view", "role") && (
                    <>
                      <Col lg={12}>
                        <Form.Group className="" controlId="">
                          <Form.Label>
                            Role <span className="require-star">*</span>
                          </Form.Label>
                        </Form.Group>
                      </Col>
                      <Col lg={12}>
                        <div className="new-user-role-list-box">
                          {allRoles?.results?.map((data) => {
                            return (
                              <div className="new-user-role-list">
                                <div className="new-user-role-check">
                                  <Form.Check
                                    inline
                                    type="checkbox"
                                    id="accountAdmin"
                                    checked={Role === data.id}
                                    onChange={() => setRole(data.id)}
                                  />
                                </div>
                                <div className="new-user-role-title">
                                  <Form.Group>
                                    <Form.Label htmlFor="accountAdmin">
                                      {data.name}
                                    </Form.Label>
                                    <p>
                                      Best for business owners and company
                                      administrators
                                    </p>
                                  </Form.Group>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </Col>
                    </>
                  )}
                  <Col lg={12}>
                    <Form.Group
                      className="security-options-heading"
                      controlId=""
                    >
                      <Form.Label>Security Options </Form.Label>
                    </Form.Group>
                  </Col>
                  <Col lg={12}>
                    <div className="security_options">
                      <div className="table-check-box">
                        <Form.Check
                          inline
                          label="User can change password on first time login"
                          type="checkbox"
                          id="changePassword"
                          checked={ChangePassword}
                          onChange={(e) => setChangePassword(e.target.checked)}
                        />
                      </div>
                    </div>
                    <div className="security_options">
                      <div className="table-check-box">
                        <Form.Check
                          inline
                          label="Password complexity"
                          type="checkbox"
                          id="complexity"
                          checked={PasswordComplexity}
                          onChange={(e) =>
                            setPasswordComplexity(e.target.checked)
                          }
                        />
                      </div>
                    </div>
                  </Col>
                </Row>
              </Form>
            </Modal.Body>
            <Modal.Footer>
              <div className="model-footer-left">
                <Button
                  variant=""
                  className="btn-null"
                  onClick={addUserHandleClose}
                >
                  Cancel
                </Button>
              </div>
              <div className="model-footer-right">
                <button
                  type="button"
                  class="zone-btn-save btn"
                  onClick={() => {
                    if (
                      ActionType === "add" ||
                      ActionType === "" ||
                      ActionType === "invite"
                    ) {
                      handleCreateUser();
                    } else if (ActionType === "edit") {
                      handleUpdateUser();
                    }
                  }}
                >
                  {ActionType === "invite"
                    ? "Invite"
                    : ActionType === "edit"
                    ? "Update"
                    : "Create"}
                </button>
              </div>
            </Modal.Footer>
          </Modal>
          {/* Add User model  over */}
        </Container>
        <ToastContainer />
      </div>
    </LayoutContainer>
  );
};

export default Users;
