import React, { useEffect, useMemo, useState } from "react";
import {
  Col,
  Row,
  Form,
  Container,
  Button,
  Nav,
  Modal,
  Table,
  Dropdown,
} from "react-bootstrap";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import { BiSearch } from "react-icons/bi";
import moment from "moment";
import axios from "axios";
import { HiFilter } from "react-icons/hi";
import { MdOutlineAdd } from "react-icons/md";
import addIconColor from "../../assets/images/add-iconColor.svg";
import Header from "../../Components/Header";
import "../../Css/Customers.css";
import {
  getAllCustomers,
  getAllCustomerUsers,
  deleteSingleCustomer,
  setInitialVal,
  deleteSelectedCustomers,
  getAllCustomerTypes,
  AddCustomer,
  getSingleCustomer,
  updateSelectedCustomer,
} from "../../Redux/Action/userAction.js";
import { getZoneList } from "../../Redux/Action/zoneAction.js";
import { getAllCities } from "../../Redux/Action/cityAction.js";
import { useDispatch, useSelector } from "react-redux";
import CustomPagination from "../../CustomPagination";
import { ToastContainer, toast } from "react-toastify";

let PageSize = 10;
function Customers(props) {
  const { show, handleClose, handleShow } = props;
  const dispatch = useDispatch();
  const { allZone } = useSelector((state) => state.zoneReducer);
  const {
    allCustomerUsers,
    successDeleteCustomer,
    successDeleteSelectedCustomer,
    successAddCustomer,
    allCustomerType,
    SingleCustomer,
    successUpdatedCustomer,
  } = useSelector((state) => state.userReducer);
  const { allCity } = useSelector((state) => state.cityReducer);

  const [showFilterModal, setshowFilterModal] = useState(false);
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [showDeleteModal, deleteModaSetShow] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [CheckboxList, setCheckboxList] = useState([]);
  const [SelectedCustId, setSelectedCustId] = useState("");
  const [buttonVisible, setbuttonVisible] = useState(false);
  const [CheckboxListCount, setCheckboxListCount] = useState(0);
  const [SelectedCustomer, setSelectedCustomer] = useState([]);
  const [ShowMultipleDeleteModal, setShowMultipleDeleteModal] = useState(false);
  const [CustType, setCustType] = useState("");
  const [CustName, setCustName] = useState("");
  const [CustCity, setCustCity] = useState("");
  const [CustAddress, setCustAddress] = useState("");
  const [CustMobile, setCustMobile] = useState("");
  const [CustEmail, setCustEmail] = useState("");
  const [CustUserName, setCustUserName] = useState("");
  const [ButtonType, setButtonType] = useState("");
  const [CustPassword, setCustPassword] = useState("");
  const [CustConfirmPassword, setCustConfirmPassword] = useState("");
  const [CustZone, setCustZone] = useState([]);
  const [ActionType, setActionType] = useState("");
  const [EditId, setEditId] = useState("");

  const handleFilterModalClose = () => setshowFilterModal(false);
  const deleteModalHandleClose = () => deleteModaSetShow(false);
  const deleteModalhandleShow = () => deleteModaSetShow(true);
  const handleMultipleDeleteModalClose = () =>
    setShowMultipleDeleteModal(false);

  const editCustomerOpen = (type, id) => {
    setEditId(id);
    setActionType(type);
    handleShow();
    dispatch(getAllCustomerTypes());
    dispatch(getZoneList());
    dispatch(getAllCities());
    dispatch(getSingleCustomer(id));
  };

  useEffect(() => {
    if (SingleCustomer?.id) {
      setCustType(SingleCustomer.role);
      setCustName(SingleCustomer.first_name);
      setCustCity(SingleCustomer.city);
      setCustZone(SingleCustomer.zones);
      setCustAddress(SingleCustomer.address);
      setCustMobile(SingleCustomer.mobile);
      setCustEmail(SingleCustomer.email);
      setCustUserName(SingleCustomer.username);
    }
  }, [SingleCustomer]);

  const editCustomerOpenClose = () => {
    setModalIsOpen(false);
  };

  const handleDeleteCustomer = (id) => {
    deleteModalhandleShow();
    setSelectedCustId(id);
  };

  const currentTableData = useMemo(() => {
    const firstPageIndex = (currentPage - 1) * PageSize;
    const lastPageIndex = firstPageIndex + PageSize;
    return allCustomerUsers?.results?.slice(firstPageIndex, lastPageIndex);
  }, [currentPage, allCustomerUsers?.results]);

  /* start checkbox */
  const handleAllChange = (e) => {
    let newDatas = [];
    currentTableData?.map((data) => {
      if (CheckboxList.length > 0) {
        newDatas = CheckboxList?.map((Checkbox) => {
          return { ...Checkbox, [data.id]: e.target.checked };
        });
      } else {
        newDatas = { ...newDatas, [data.id]: e.target.checked };
      }
    });
    setCheckboxList(newDatas);
  };

  const handleSingleChecked = (e, id) => {
    setCheckboxList({ ...CheckboxList, [id]: e.target.checked });
  };

  const clearAllCheckbox = () => {
    setCheckboxList([]);
    setbuttonVisible(false);
  };

  useEffect(() => {
    if (CheckboxList) {
      let checkeduserList = 0;
      let selectedLocation = [];
      Object.keys(CheckboxList).map((key, i) => {
        if (CheckboxList[key]) {
          selectedLocation.push(key);
          checkeduserList++;
        }
      });
      if (checkeduserList > 0) {
        setCheckboxListCount(checkeduserList);
        setSelectedCustomer(selectedLocation);
        setbuttonVisible(true);
      } else {
        setbuttonVisible(false);
      }
    } else {
      setbuttonVisible(false);
    }
  }, [CheckboxList]);
  /* end checkbox */

  const DeleteCustomer = () => {
    dispatch(deleteSingleCustomer(SelectedCustId));
  };

  const handleMultipleCustomerDelete = () => {
    const Ids = SelectedCustomer.join(",");
    dispatch(deleteSelectedCustomers(Ids));
  };

  const handleAddCustomer = () => {
    setActionType("add");
    handleShow();
    dispatch(getAllCustomerTypes());
    dispatch(getZoneList());
    dispatch(getAllCities());
    setCustEmail("");
    setCustUserName("");
    setCustName("");
    setCustPassword("");
    setCustConfirmPassword("");
    setCustCity("");
    setCustAddress("");
    setCustMobile("");
    setCustType("");
    setCustZone("");
  };

  useEffect(() => {
    if (successDeleteSelectedCustomer === 204) {
      dispatch(getAllCustomerUsers());
      handleMultipleDeleteModalClose();
      dispatch(setInitialVal());
      clearAllCheckbox();
    }
  }, [successDeleteSelectedCustomer]);

  useEffect(() => {
    if (successDeleteCustomer === 204) {
      toast.success("Customer deleted successfully");
      deleteModalHandleClose();
      dispatch(getAllCustomerUsers());
      dispatch(setInitialVal());
      clearAllCheckbox();
      handleClose();
    }
  }, [successDeleteCustomer]);

  useEffect(() => {
    dispatch(getAllCustomerUsers());
  }, []);

  const handleSaveCustomer = (buttonType) => {
    setButtonType(buttonType);
    let requiredCheck = false;
    if (CustName === "") {
      toast.error("Please enter customer name");
      requiredCheck = true;
    }
    if (CustType === "") {
      toast.error("Please select customer type");
      requiredCheck = true;
    }
    if (CustUserName === "") {
      toast.error("Please enter username");
      requiredCheck = true;
    }
    if (CustMobile === "") {
      toast.error("Please enter customer mobile");
      requiredCheck = true;
    }
    if (CustEmail === "") {
      toast.error("Please enter customer email");
      requiredCheck = true;
    }
    if (CustPassword === "") {
      toast.error("Please enter password");
      requiredCheck = true;
    }
    if (CustConfirmPassword === "") {
      toast.error("Please enter confirm password");
      requiredCheck = true;
    }
    if (CustConfirmPassword != CustPassword) {
      toast.error("Password and confirm password should be same");
      requiredCheck = true;
    }
    if (requiredCheck) {
      return false;
    }
    const customerData = {
      email: CustEmail,
      username: CustUserName,
      first_name: CustName,
      password: CustPassword,
      password2: CustConfirmPassword,
      city: CustCity,
      address: CustAddress,
      mobile: CustMobile,
      role: "Admin",
      zones: CustZone != "" ? [CustZone] : [],
    };
    dispatch(AddCustomer(customerData));
  };

  // const baseURL = `http://132.145.149.69:8000/api/user/login/`;
  // useEffect(() => {
  //   axios
  //     .post(baseURL, {
  //       email: "abc@gmail.com",
  //       password: "Admin@123",
  //       // email: "admin@gmail.com",
  //       // password: "admin@123",
  //     })
  //     .then((response) => {
  //       const Token = response.data.token.access;
  //       localStorage.setItem("token", Token);
  //     });
  // }, []);

  useEffect(() => {
    if (successAddCustomer?.status === 201) {
      toast.success("Customer create successfully");
      dispatch(getAllCustomerUsers());
      dispatch(setInitialVal());
      clearAllCheckbox();
      if (ButtonType == "save") {
        handleClose();
      } else {
        setCustEmail("");
        setCustUserName("");
        setCustName("");
        setCustPassword("");
        setCustConfirmPassword("");
        setCustCity("");
        setCustAddress("");
        setCustMobile("");
        setCustType("");
        setCustZone("");
      }
    } else if (successAddCustomer?.status === 409) {
      toast.error(successAddCustomer.data);
      dispatch(setInitialVal());
    } else if (successAddCustomer?.status === 403) {
      toast.error(successAddCustomer.data);
      // dispatch(setInitialVal());
    }
  }, [successAddCustomer]);

  const handleUpdateCustomer = () => {
    let requiredCheck = false;
    if (CustName === "") {
      toast.error("Please enter customer name");
      requiredCheck = true;
    }
    if (CustType === "") {
      toast.error("Please select customer type");
      requiredCheck = true;
    }
    if (CustUserName === "") {
      toast.error("Please enter username");
      requiredCheck = true;
    }
    if (CustMobile === "") {
      toast.error("Please enter customer mobile");
      requiredCheck = true;
    }
    if (CustEmail === "") {
      toast.error("Please enter customer email");
      requiredCheck = true;
    }
    if (requiredCheck) {
      return false;
    }
    const customerData = {
      email: CustEmail,
      username: CustUserName,
      first_name: CustName,
      city: CustCity,
      address: CustAddress,
      mobile: CustMobile,
      role: "Admin",
      zones: CustZone != "" ? [CustZone] : [],
    };
    dispatch(updateSelectedCustomer(EditId, customerData));
  };

  useEffect(() => {
    if (successUpdatedCustomer === 200) {
      toast.success("Customer updated successfully");
      dispatch(getAllCustomerUsers());
      dispatch(setInitialVal());
      clearAllCheckbox();
      handleClose();
    }
  }, [successUpdatedCustomer]);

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
                className="new-wastemgmt-model"
                show={show}
                onHide={handleClose}
              >
                <Modal.Header closeButton>
                  <Modal.Title>
                    {ActionType == "add"
                      ? "Add New"
                      : ActionType == "edit"
                      ? "Edit"
                      : "View"}{" "}
                    Customer
                  </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Form>
                    <Row>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Customers Name
                            <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Control
                            type="name"
                            placeholder="Name Here"
                            onChange={(e) => setCustName(e.target.value)}
                            value={CustName}
                            readOnly={ActionType == "view"}
                          />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Customer Type<span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Select
                            onChange={(e) => setCustType(e.target.value)}
                            value={CustType}
                            disabled={ActionType == "view"}
                          >
                            <option value="">Select type</option>
                            {/* <option value="Admin">Admin</option>
                            <option value="Operator">Operator</option>
                            <option value="Zone Level Admin">
                              Zone Level Admin
                            </option>
                            <option value="Service & Support">
                              Service & Support
                            </option>
                            <option value="Reporter">Reporter</option> */}
                            {allCustomerType?.results?.map((cusData) => {
                              return (
                                <>
                                  <option value={cusData.id}>
                                    {cusData.name}
                                  </option>
                                </>
                              );
                            })}
                          </Form.Select>
                          <Form.Text className="text-muted my-2 d-block">
                            <Nav.Link>+ Create New Type</Nav.Link>
                          </Form.Text>
                        </Form.Group>
                      </Col>
                      <p className="model-fields-title">LOCATION INFORMATION</p>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>City </Form.Label>
                          <Form.Select
                            onChange={(e) => setCustCity(e.target.value)}
                            value={CustCity}
                            disabled={ActionType == "view"}
                          >
                            <option>Select City</option>
                            {allCity?.results?.map((cityData) => {
                              return (
                                <>
                                  <option value={cityData.id}>
                                    {cityData.name}
                                  </option>
                                </>
                              );
                            })}
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>Zone </Form.Label>
                          <Form.Select
                            onChange={(e) => setCustZone(e.target.value)}
                            value={CustZone}
                            disabled={ActionType == "view"}
                          >
                            <option value="">Select Zone</option>
                            {allZone?.results?.map((zoneData) => {
                              return (
                                <>
                                  <option value={zoneData.id}>
                                    {zoneData.name}
                                  </option>
                                </>
                              );
                            })}
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <p className="model-fields-title">Contact information</p>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Username<span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Control
                            type="name"
                            placeholder="Costas Costas"
                            onChange={(e) => setCustUserName(e.target.value)}
                            value={CustUserName}
                            readOnly={ActionType == "view"}
                          />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>Address</Form.Label>
                          <Form.Control
                            type="name"
                            placeholder="address 23"
                            onChange={(e) => setCustAddress(e.target.value)}
                            value={CustAddress}
                            readOnly={ActionType == "view"}
                          />
                        </Form.Group>
                      </Col>
                      <p className="model-fields-title">Location information</p>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Mobile<span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Control
                            type="name"
                            placeholder="+34 553 343 4343"
                            onChange={(e) => setCustMobile(e.target.value)}
                            value={CustMobile}
                            readOnly={ActionType == "view"}
                          />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Email<span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Control
                            type="name"
                            placeholder="Email@email.com"
                            onChange={(e) => setCustEmail(e.target.value)}
                            value={CustEmail}
                            readOnly={ActionType == "view"}
                          />
                        </Form.Group>
                      </Col>
                      {ActionType == "add" ? (
                        <>
                          <Col lg={6}>
                            <Form.Group className="mb-3" controlId="">
                              <Form.Label>
                                Password<span className="require-star">*</span>{" "}
                              </Form.Label>
                              <Form.Control
                                type="password"
                                onChange={(e) =>
                                  setCustPassword(e.target.value)
                                }
                                value={CustPassword}
                              />
                            </Form.Group>
                          </Col>
                          <Col lg={6}>
                            <Form.Group className="mb-3" controlId="">
                              <Form.Label>
                                Confirm Password
                                <span className="require-star">*</span>{" "}
                              </Form.Label>
                              <Form.Control
                                type="password"
                                onChange={(e) =>
                                  setCustConfirmPassword(e.target.value)
                                }
                                value={CustConfirmPassword}
                              />
                            </Form.Group>
                          </Col>
                        </>
                      ) : (
                        ""
                      )}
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
                    {ActionType == "add" ? (
                      <Button
                        className="btn-outline"
                        variant=""
                        onClick={() => handleSaveCustomer("save&add")}
                      >
                        Save & Add Another
                      </Button>
                    ) : (
                      ""
                    )}
                    {ActionType == "edit" || ActionType == "view" ? (
                      <Button
                        className="btn-outline"
                        variant=""
                        onClick={() => handleDeleteCustomer(EditId)}
                      >
                        Delete
                      </Button>
                    ) : (
                      ""
                    )}
                    {ActionType == "add" || ActionType == "edit" ? (
                      <Button
                        className="btn-fill"
                        variant=""
                        onClick={() => {
                          if (ActionType == "add") {
                            handleSaveCustomer("save");
                          }
                          if (ActionType == "edit") {
                            handleUpdateCustomer();
                          }
                        }}
                      >
                        Save
                      </Button>
                    ) : (
                      <Button
                        className="btn-fill"
                        variant=""
                        onClick={() => editCustomerOpen("edit", EditId)}
                      >
                        Edit
                      </Button>
                    )}
                  </div>
                </Modal.Footer>
              </Modal>
            </Col>
          </Row>

          <Row className="mt-3">
            <Col lg={12}>
              <div className="dashboard-table-box">
                <div className="table-top">
                  <div className="table-top-left">
                    <Form.Group
                      className="search-box"
                      controlId="formBasicEmail"
                    >
                      <BiSearch />
                      <Form.Control type="search" placeholder="Search" />
                    </Form.Group>
                    <Button
                      variant=""
                      className="btn btn-filter"
                      onClick={() => setshowFilterModal(true)}
                    >
                      <HiFilter /> Filter
                    </Button>
                    <Modal
                      show={showFilterModal}
                      className="new-wastemgmt-model filter"
                      onHide={handleFilterModalClose}
                    >
                      <Modal.Header closeButton>
                        <Modal.Title>Filter Options</Modal.Title>
                      </Modal.Header>
                      <Modal.Body>
                        <Form>
                          <Row>
                            <Col lg={12}>
                              <Form.Group className=" " controlId="">
                                <Form.Label>Location Type</Form.Label>
                                <Form.Select aria-label="Default select example">
                                  <option>Select Type</option>
                                  <option value="1">One</option>
                                  <option value="2">Two</option>
                                  <option value="3">Three</option>
                                </Form.Select>
                              </Form.Group>
                            </Col>

                            <Col lg={12} className="my-3">
                              <Form.Label>Created By</Form.Label>
                              <Form.Select>
                                <option>Select</option>
                                <option>1</option>
                              </Form.Select>
                            </Col>
                          </Row>
                        </Form>
                      </Modal.Body>
                      <Modal.Footer>
                        <div className="model-footer-right">
                          <Button
                            className="btn-null"
                            variant=""
                            onClick={handleFilterModalClose}
                          >
                            Reset
                          </Button>
                          <Button
                            className="btn-fill"
                            variant=""
                            onClick={handleClose}
                          >
                            Apply
                          </Button>
                        </div>
                      </Modal.Footer>
                    </Modal>
                  </div>
                  <div className="table-top-right">
                    {buttonVisible ? (
                      <div className="delete-items">
                        <a href="#">
                          <span>{CheckboxListCount}</span> Selected
                        </a>
                        <Button
                          className="btn-delete"
                          variant=""
                          onClick={() => setShowMultipleDeleteModal(true)}
                        >
                          Delete Selected
                        </Button>
                      </div>
                    ) : (
                      <>
                        <Button
                          variant=""
                          className="btn btn-opacity"
                          // onClick={handleShow}
                        >
                          <img src={addIconColor} alt="" /> Add Customer Type
                        </Button>
                        <Button
                          variant=""
                          className="btn btn-fill"
                          onClick={handleAddCustomer}
                        >
                          <img src={addIconColor} alt="" /> Add Customer
                        </Button>
                      </>
                    )}
                  </div>
                </div>
                <div className="dashboard-table customers-list-table">
                  <Modal
                    className="new-wastemgmt-model"
                    show={modalIsOpen}
                    onHide={editCustomerOpenClose}
                  >
                    <Modal.Header closeButton>
                      <Modal.Title>
                        {ActionType == "edit" ? "Edit" : "View"} Customer
                      </Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                      <Form>
                        <Row>
                          <Col lg={6}>
                            <Form.Group className="mb-3" controlId="">
                              <Form.Label>
                                Customers Name
                                <span className="require-star">*</span>{" "}
                              </Form.Label>
                              <Form.Control
                                type="name"
                                placeholder="Name Here"
                              />
                            </Form.Group>
                          </Col>
                          <Col lg={6}>
                            <Form.Group className="mb-3" controlId="">
                              <Form.Label>
                                Customer Type
                                <span className="require-star">*</span>{" "}
                              </Form.Label>
                              <Form.Select>
                                <option>Select Customer Type</option>
                                <option value="Admin">Admin</option>
                                <option value="Operator">Operator</option>
                                <option value="Zone Level Admin">
                                  Zone Level Admin
                                </option>
                                <option value="Service & Support">
                                  Service & Support
                                </option>
                                <option value="Reporter">Reporter</option>
                              </Form.Select>
                            </Form.Group>
                          </Col>
                          <p className="model-fields-title">
                            LOCATION INFORMATION
                          </p>
                          <Col lg={6}>
                            <Form.Group className="mb-3" controlId="">
                              <Form.Label>City </Form.Label>
                              <Form.Select>
                                <option>Select City</option>
                              </Form.Select>
                            </Form.Group>
                          </Col>
                          <Col lg={6}>
                            <Form.Group className="mb-3" controlId="">
                              <Form.Label>
                                Zone<span className="require-star">*</span>{" "}
                              </Form.Label>
                              <Form.Select>
                                <option>Select Zone</option>
                              </Form.Select>
                            </Form.Group>
                          </Col>
                          <p className="model-fields-title">
                            Contact information
                          </p>
                          <Col lg={6}>
                            <Form.Group className="mb-3" controlId="">
                              <Form.Label>
                                Name<span className="require-star">*</span>{" "}
                              </Form.Label>
                              <Form.Control
                                type="name"
                                placeholder="Costas Costas"
                              />
                            </Form.Group>
                          </Col>
                          <Col lg={6}>
                            <Form.Group className="mb-3" controlId="">
                              <Form.Label>Address</Form.Label>
                              <Form.Control
                                type="name"
                                placeholder="address 23"
                              />
                            </Form.Group>
                          </Col>
                          <p className="model-fields-title">
                            Location information
                          </p>
                          <Col lg={6}>
                            <Form.Group className="mb-3" controlId="">
                              <Form.Label>
                                Mobile<span className="require-star">*</span>{" "}
                              </Form.Label>
                              <Form.Control
                                type="name"
                                placeholder="+34 553 343 4343"
                              />
                            </Form.Group>
                          </Col>
                          <Col lg={6}>
                            <Form.Group className="mb-3" controlId="">
                              <Form.Label>
                                Email<span className="require-star">*</span>
                              </Form.Label>
                              <Form.Control
                                type="name"
                                placeholder="Email@email.com"
                              />
                            </Form.Group>
                          </Col>
                          <Col lg={6}>
                            <Form.Group className="mb-3" controlId="">
                              <Form.Label>Created by</Form.Label>
                              <Form.Control
                                className="custom-input"
                                type="name"
                                placeholder="Admin 23-08-2022"
                              />
                            </Form.Group>
                          </Col>
                        </Row>
                      </Form>
                    </Modal.Body>
                    <Modal.Footer>
                      <div className="model-footer-left">
                        <Button
                          className="btn-null"
                          variant=""
                          onClick={editCustomerOpenClose}
                        >
                          Cancel
                        </Button>
                      </div>
                      <div className="model-footer-right">
                        <Button className="btn-outline" variant="">
                          Delete
                        </Button>

                        <Button
                          className="btn-fill"
                          variant=""
                          onClick={editCustomerOpenClose}
                        >
                          Save
                        </Button>
                      </div>
                    </Modal.Footer>
                  </Modal>

                  <Table>
                    <thead>
                      <tr>
                        <th>
                          <Form.Check
                            className="table-check-box"
                            aria-label="option 1"
                            onChange={(e) => handleAllChange(e)}
                          />
                        </th>
                        <th>CUSTOMER Name</th>
                        <th>Type</th>
                        <th>City</th>
                        <th>ZONE</th>
                        <th>CONTACT INFORMATION</th>
                        <th>CREATED BY</th>
                        <th>CREATED AT</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentTableData?.map((data, index) => {
                        return (
                          <>
                            <tr>
                              <td>
                                <Form.Check
                                  className="table-check-box"
                                  aria-label="option 1"
                                  onChange={(e) =>
                                    handleSingleChecked(e, data.id)
                                  }
                                  checked={CheckboxList[data.id]}
                                />
                              </td>
                              <td>
                                {data.first_name} {data.last_name}
                              </td>
                              <td>{data?.role}</td>
                              <td>{data?.city?.name}</td>
                              <td>
                                {data.zones.length > 0 ? (
                                  <span class="table-badge">
                                    {data?.zones?.map((singleZone) => (
                                      <>{singleZone.name}</>
                                    ))}
                                  </span>
                                ) : (
                                  ""
                                )}
                              </td>
                              <td>
                                {/* Jhone | 23, street London +30 5678 445 454 */}
                                {data.address} {data.mobile}
                              </td>
                              <td>{data.created_by.username}</td>
                              <td>
                                {moment(data.created_at).format(
                                  "DD-MM-YYYY hh:mm:ss"
                                )}
                              </td>
                              <td>
                                <Dropdown className="action-dropdown">
                                  <Dropdown.Toggle
                                    variant=""
                                    id="dropdown-basic"
                                  >
                                    Action
                                  </Dropdown.Toggle>
                                  <Dropdown.Menu>
                                    <Dropdown.Item
                                      href="#"
                                      onClick={() =>
                                        editCustomerOpen("view", data.id)
                                      }
                                    >
                                      View
                                    </Dropdown.Item>
                                    <Dropdown.Item
                                      href="#"
                                      onClick={() =>
                                        editCustomerOpen("edit", data.id)
                                      }
                                    >
                                      Edit
                                    </Dropdown.Item>
                                    <Dropdown.Item
                                      href="#"
                                      onClick={() =>
                                        handleDeleteCustomer(data.id)
                                      }
                                    >
                                      Delete
                                    </Dropdown.Item>
                                  </Dropdown.Menu>
                                </Dropdown>
                              </td>
                            </tr>
                          </>
                        );
                      })}
                    </tbody>
                  </Table>
                  <Row>
                    <Col lg={12}>
                      <CustomPagination
                        className="pagination-bar"
                        currentPage={currentPage}
                        totalCount={allCustomerUsers?.results?.length}
                        pageSize={PageSize}
                        onPageChange={(page) => setCurrentPage(page)}
                      />
                    </Col>
                  </Row>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
      <Modal
        className="delete-location"
        show={showDeleteModal}
        onHide={deleteModalHandleClose}
      >
        <Modal.Header closeButton>
          <Modal.Title>Delete Customer</Modal.Title>
        </Modal.Header>
        <Modal.Body>Are you sure you want to delete this Customer?</Modal.Body>
        <Modal.Footer>
          <Button
            variant=""
            className="btn-null"
            onClick={deleteModalHandleClose}
          >
            Cancel
          </Button>
          <Button variant="" className="delete" onClick={DeleteCustomer}>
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
          <Modal.Title>Delete Location</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete all selected Location?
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
            onClick={handleMultipleCustomerDelete}
          >
            Delete
          </Button>
        </Modal.Footer>
      </Modal>

      <ToastContainer />
    </>
  );
}

export default Customers;
