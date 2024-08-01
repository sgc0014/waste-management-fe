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
import { CheckIsItAccessible, containsForbiddenSymbols } from "../../Helper.js";
import { BiSearch } from "react-icons/bi";
import moment from "moment";
import { HiFilter } from "react-icons/hi";
import addIconColor from "../../assets/images/add-iconColor.svg";
import addLocation from "../../assets/images/add_location.svg";
import Header from "../../Components/Header";
import "../../Css/Customers.css";
import { CustomerType } from "../../Components";
import {
  getAllCustomers,
  deleteSingleCustomer,
  setInitialVal,
  deleteSelectedCustomers,
  getAllCustomerTypes,
  AddCustomer,
  getSingleCustomer,
  updateSelectedCustomer,
  getAllCreatedByCustomer,
} from "../../Redux/Action/userAction.js";
import {
  getZoneGroupList,
  getAllZonesWithLimitedData,
} from "../../Redux/Action/zoneAction.js";
import { getAllCitiesWithLimitedData } from "../../Redux/Action/cityAction.js";
import { useDispatch, useSelector } from "react-redux";
import CustomPagination from "../../CustomPagination";
import { ToastContainer, toast } from "react-toastify";
import { useLocation } from "react-router-dom";
import LayoutContainer from "../../Containers/LayoutContainer/index.js";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect.js";
import useDebounce from "../../Components/useDebounce/useDebounce.js";
import { getLanguageBasedAlignmentTable, translate } from "@/helpers/common.js";
import { Box, Typography, Button as MuiButton } from "@mui/material";
import { setAsMemberAsync } from "@/Redux/Action/authAction.js";

let PageSize = 10;
function Customers() {
  const isExpired = !!(localStorage.getItem("is_expired") === "true");
  const browserLocation = useLocation();
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const dispatch = useDispatch();
  const { Zones, allZoneGroups } = useSelector((state) => state.zoneReducer);
  const {
    allCustomer,
    successDeleteCustomer,
    successDeleteSelectedCustomer,
    successAddCustomer,
    allCustomerType,
    SingleCustomer,
    successUpdatedCustomer,
    successAddCustomerType,
    createdByCustomerList,
  } = useSelector((state) => state.userReducer);
  const { total = 0, page = 1 } = allCustomer;
  const { Cities } = useSelector((state) => state.cityReducer);
  const { AuthData, userProfile } = useSelector((state) => state.authReducer);

  // const [showFilterModal, setshowFilterModal] = useState(false);
  // const [modalIsOpen, setModalIsOpen] = useState(false);
  const [showDeleteModal, deleteModaSetShow] = useState(false);
  const [CheckboxList, setCheckboxList] = useState([]);
  const [SelectedCustId, setSelectedCustId] = useState("");
  const [buttonVisible, setbuttonVisible] = useState(false);
  const [CheckboxListCount, setCheckboxListCount] = useState(0);
  const [SelectedCustomer, setSelectedCustomer] = useState([]);
  const [ShowMultipleDeleteModal, setShowMultipleDeleteModal] = useState(false);
  const [CustType, setCustType] = useState("");
  const [CustName, setCustName] = useState("");
  const [CustCity, setCustCity] = useState([]);
  const [CustAddress, setCustAddress] = useState("");
  const [CustMobile, setCustMobile] = useState("");
  const [CustEmail, setCustEmail] = useState("");
  const [CustUserName, setCustUserName] = useState("");
  const [ButtonType, setButtonType] = useState("");
  const [CustZone, setCustZone] = useState([]);
  const [CustZoneGroup, setCustZoneGroup] = useState([]);
  const [ActionType, setActionType] = useState("");
  const [EditId, setEditId] = useState("");
  const [showCustomerType, setshowCustomerType] = useState(false);
  const [CustomerTypeFrom, setCustomerTypeFrom] = useState("");
  const [TypeCreatedBy, setTypeCreatedBy] = useState("");
  const [FilterModal, setFilterModal] = useState(false);
  const [CustomerCreatedByFilter, setCustomerCreatedByFilter] = useState([]);
  const [FilteredCustomers, setFilteredCustomers] = useState([]);

  const [currentPage, setCurrentPage] = useState(1);
  const [queryString, setQueryString] = useState("");
  const [searchString, setSearchString] = useState("");
  const [paginationMode, setPaginationMode] = useState("");
  const debouncedSearch = useDebounce(searchString, 600);

  const deleteModalHandleClose = () => deleteModaSetShow(false);
  const deleteModalhandleShow = () => deleteModaSetShow(true);
  const handleMultipleDeleteModalClose = () =>
    setShowMultipleDeleteModal(false);
  const handleCustomerTypeClose = () => {
    if (CustomerTypeFrom === "add") {
      handleShow();
    }
    setshowCustomerType(false);
  };

  const editCustomerOpen = (type, id) => {
    setEditId(id);
    setActionType(type);
    handleShow();
    dispatch(getAllCustomerTypes());
    Zones.length === 0 && dispatch(getAllZonesWithLimitedData());
    dispatch(getZoneGroupList());
    Cities.length === 0 && dispatch(getAllCitiesWithLimitedData());
    dispatch(getSingleCustomer(id));
  };

  useEffect(() => {
    if (SingleCustomer?.id) {
      setCustType(SingleCustomer?.customer_type?.id);
      setCustName(SingleCustomer.customer_name);
      let tempCities = [];
      let tempZones = [];
      let tempZoneGroups = [];
      if (SingleCustomer?.city?.length > 0) {
        SingleCustomer?.city &&
          SingleCustomer?.city.forEach((custdata) => {
            Cities?.forEach((data) => {
              if (data.id === custdata.id) {
                tempCities.push({
                  id: data.id,
                  name: data.name,
                });
              }
            });
          });
      }
      setCustCity(tempCities);
      if (SingleCustomer?.zones?.length > 0) {
        SingleCustomer?.zones &&
          SingleCustomer?.zones.forEach((custdata) => {
            Zones?.forEach((data) => {
              if (data.id === custdata.id) {
                tempZones.push(data);
              }
            });
          });
      }
      setCustZone(tempZones);
      if (SingleCustomer?.zone_group?.length > 0) {
        SingleCustomer?.zone_group &&
          SingleCustomer?.zone_group.forEach((custdata) => {
            Zones?.forEach((data) => {
              if (data.id === custdata.id) {
                tempZoneGroups.push(data);
              }
            });
          });
      }
      setCustZoneGroup(tempZoneGroups);
      setCustAddress(SingleCustomer.address);
      setCustMobile(SingleCustomer.mobile);
      setCustEmail(SingleCustomer.email);
      setCustUserName(SingleCustomer.name);
      var createdByVal =
        SingleCustomer?.created_by?.username +
        " " +
        moment(SingleCustomer.createdAt).format("DD-MM-YYYY");
      setTypeCreatedBy(createdByVal);
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [SingleCustomer]);

  // const editCustomerOpenClose = () => {
  //   setModalIsOpen(false);
  // };

  const handleDeleteCustomer = (id) => {
    deleteModalhandleShow();
    setSelectedCustId(id);
  };

  /* start checkbox */
  const handleAllChange = (e) => {
    let newDatas = [];
    allCustomer?.results?.forEach((data) => {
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
      Object.keys(CheckboxList).forEach((key, i) => {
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
    Zones.length === 0 && dispatch(getAllZonesWithLimitedData());
    dispatch(getZoneGroupList());
    Cities.length === 0 && dispatch(getAllCitiesWithLimitedData());
    setCustEmail("");
    setCustUserName("");
    setCustName("");
    setCustCity([]);
    setCustAddress("");
    setCustMobile("");
    setCustType("");
    setCustZone([]);
    setCustZoneGroup([]);
  };

  const [LocationTypeFilter, setLocationTypeFilter] = useState("");
  // const [LocationTypeAndCreatedByFilter, setLocationTypeAndCreatedByFilter] =
  //   useState([]);
  const [CreatedByFilter, setCreatedByFilter] = useState("");

  useEffect(() => {
    if (successDeleteSelectedCustomer === 204) {
      toast.success("Customer deleted successfully");
      dispatch(getAllCustomers(1, PageSize));
      handleMultipleDeleteModalClose();
      // dispatch(setInitialVal());
      clearAllCheckbox();
    } else if (successDeleteSelectedCustomer === 500) {
      toast.error("Something went wrong!!");
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successDeleteSelectedCustomer]);

  useEffect(() => {
    if (successDeleteCustomer === 204) {
      toast.success("Customer deleted successfully");
      deleteModalHandleClose();
      dispatch(getAllCustomers(1, PageSize));
      // dispatch(setInitialVal());
      clearAllCheckbox();
      handleClose();
    } else if (successDeleteCustomer === 500) {
      toast.error("Something went wrong!!");
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successDeleteCustomer]);

  useEffect(() => {
    dispatch(getAllCustomers(1, PageSize, queryString, debouncedSearch));
    setPaginationMode("search");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch, browserLocation]);

  useEffect(() => {
    dispatch(getAllCreatedByCustomer());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const validateCustomerDetails = (customerProps) => {
    const { CustName, CustType, CustUserName, CustMobile, CustEmail } =
      customerProps;
    if (CustName === "") {
      toast.error("Please enter customer name");
      return false;
    }
    if (CustType === "") {
      toast.error("Please select customer type");
      return false;
    }
    if (CustUserName === "") {
      toast.error("Please enter username");
      return false;
    }
    if (CustMobile === "") {
      toast.error("Please enter customer mobile");
      return false;
    }
    if (CustEmail === "") {
      toast.error("Please enter customer email");
      return false;
    }
    return true;
  };
  const handleSaveCustomer = (buttonType) => {
    if (containsForbiddenSymbols(CustName)) {
      toast.error(
        translate("Forbidden symbol detected in name. Please remove it")
      );
      return;
    }
    setButtonType(buttonType);
    const validateStatus = validateCustomerDetails({
      CustName,
      CustType,
      CustUserName,
      CustMobile,
      CustEmail,
    });
    let tempCities = [];
    let tempZones = [];
    let tempZoneGroups = [];
    CustCity && CustCity?.map((data) => tempCities.push(data.id));
    CustZone && CustZone?.map((data) => tempZones.push(data.id));
    CustZoneGroup && CustZoneGroup?.map((data) => tempZoneGroups.push(data.id));
    const customerData = {
      email: CustEmail,
      name: CustUserName,
      customer_name: CustName,
      city: tempCities,
      address: CustAddress,
      mobile: CustMobile,
      customer_type: CustType,
      zones: tempZones,
      zone_group: tempZoneGroups,
    };
    if (validateStatus) {
      dispatch(AddCustomer(customerData));
      setCurrentPage(1);
    }
  };

  useEffect(() => {
    if (successAddCustomer?.status === 201) {
      toast.success("Customer create successfully");
      dispatch(getAllCustomers(1, PageSize));
      // dispatch(setInitialVal());
      clearAllCheckbox();
      if (ButtonType === "save") {
        handleClose();
      } else {
        setCustEmail("");
        setCustUserName("");
        setCustName("");
        setCustCity([]);
        setCustAddress("");
        setCustMobile("");
        setCustType("");
        setCustZone([]);
        setCustZoneGroup([]);
      }
    } else if (successAddCustomer?.status === 409) {
      toast.error(successAddCustomer.data);
      // dispatch(setInitialVal());
    } else if (successAddCustomer?.status === 403) {
      toast.error(successAddCustomer.data);
      // // dispatch(setInitialVal());
    } else if (successAddCustomer?.status === 500) {
      toast.error("Something went wrong!!");
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successAddCustomer]);

  const handleUpdateCustomer = () => {
    if (containsForbiddenSymbols(CustName)) {
      toast.error(
        translate("Forbidden symbol detected in name. Please remove it")
      );
      return;
    }
    const validateStatus = validateCustomerDetails({
      CustName,
      CustType,
      CustUserName,
      CustMobile,
      CustEmail,
    });
    let tempCities = [];
    let tempZones = [];
    let tempZoneGroups = [];
    CustCity && CustCity?.map((data) => tempCities.push(data.id));
    CustZone && CustZone?.map((data) => tempZones.push(data.id));
    CustZoneGroup && CustZoneGroup?.map((data) => tempZoneGroups.push(data.id));
    const customerData = {
      email: CustEmail,
      name: CustUserName,
      customer_name: CustName,
      city: tempCities,
      address: CustAddress,
      mobile: CustMobile,
      customer_type: CustType,
      zones: tempZones,
      zone_group: tempZoneGroups,
    };
    validateStatus && dispatch(updateSelectedCustomer(EditId, customerData));
  };

  useEffect(() => {
    if (successUpdatedCustomer === 200) {
      toast.success("Customer updated successfully");
      dispatch(getAllCustomers(1, PageSize));
      // dispatch(setInitialVal());
      clearAllCheckbox();
      handleClose();
    } else if (successUpdatedCustomer === 500) {
      toast.error("Something went wrong!!");
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successUpdatedCustomer]);

  useEffect(() => {
    if (successAddCustomerType.status === 201) {
      toast.success("Customer type created successfully");
      dispatch(getAllCustomerTypes());
      // dispatch(setInitialVal());
    } else if (successDeleteSelectedCustomer === 500) {
      toast.error("Something went wrong!!");
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successAddCustomerType]);

  const handleAddNewCustomerType = () => {
    setCustomerTypeFrom("add");
    setshowCustomerType(true);
    handleClose();
  };

  const handleSearch = (search) => {
    let value = search.toLowerCase();
    setSearchString(value);
  };

  useEffect(() => {
    setCurrentPage(page);
    let repeatedTempCreatedBy = [];
    let tempCreatedBy = [];
    if (allCustomer?.results?.length > 0) {
      setFilteredCustomers(allCustomer?.results);
      allCustomer?.results?.map((data) => {
        if (repeatedTempCreatedBy.indexOf(data?.created_by?.username) === -1) {
          repeatedTempCreatedBy.push(data?.created_by?.username);
          tempCreatedBy.push({
            id: data?.created_by?.id,
            name: data?.created_by?.username,
          });
        }
      });
      if (CreatedByFilter.length === 0) {
        setCustomerCreatedByFilter(tempCreatedBy);
      }
    }
  }, [allCustomer]);

  const applyFilter = (event) => {
    setPaginationMode("filter");
    let queryString = "";
    if (CreatedByFilter !== "") {
      queryString += "&created_by=" + CreatedByFilter;
    }
    if (LocationTypeFilter != "") {
      queryString += "&customer_type=" + LocationTypeFilter;
    }
    setQueryString(queryString);
    dispatch(getAllCustomers(1, PageSize, queryString, searchString));
    setFilterModal(false);
  };

  const hanldePageChange = (page) => {
    if (page !== currentPage) {
      setCurrentPage(page);
      dispatch(getAllCustomers(page, PageSize, queryString, searchString));
    }
  };

  const handleFilterModal = () => {
    if (!FilterModal) {
      setFilterModal(true);
      dispatch(getAllCustomerTypes());
    } else setFilterModal(false);
  };

  const handleChangeView = (id) => {
    dispatch(setAsMemberAsync(id));
  };
console.log('userProfile?.view_by_customer_id',userProfile?.view_by_customer_id,)
  return (
    <LayoutContainer>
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
                    {ActionType === "add"
                      ? "Add New"
                      : ActionType === "edit"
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
                            placeholder={translate("Name_Here")}
                            onChange={(e) => {
                              if (containsForbiddenSymbols(e.target.value)) {
                                toast.error(
                                  translate(
                                    "Forbidden symbol detected in name. Please remove it"
                                  )
                                );
                              }
                              setCustName(e.target.value);
                            }}
                            value={CustName}
                            readOnly={ActionType === "view"}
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
                            disabled={ActionType === "view"}
                          >
                            <option value="">Select type</option>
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
                          {ActionType === "add" || ActionType === "edit" ? (
                            <Form.Text className="text-muted my-2 d-block">
                              <Nav.Link
                                onClick={() => handleAddNewCustomerType()}
                              >
                                + Create New Type
                              </Nav.Link>
                            </Form.Text>
                          ) : (
                            ""
                          )}
                        </Form.Group>
                      </Col>
                      <p className="model-fields-title">LOCATION INFORMATION</p>
                      <Col lg={12}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>City </Form.Label>
                          <CustomMultiSelect
                            options={Cities}
                            displayValue="name"
                            selectedValues={CustCity}
                            onSelect={(data) => setCustCity(data)}
                            onRemove={(data) => setCustCity(data)}
                            // disablePreSelectedValues={ActionType === "view"}
                            disable={ActionType === "view"}
                          />
                        </Form.Group>
                      </Col>
                      {/* <Col lg={12}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>Zone </Form.Label>
                          <CustomMultiSelect
                            options={allZone?.results}
                            displayValue="name"
                            selectedValues={CustZone}
                            onSelect={(data) => setCustZone(data)}
                            onRemove={(data) => setCustZone(data)}
                            // disablePreSelectedValues={ActionType === "view"}
                            disable={ActionType === "view"}
                          />
                        </Form.Group>
                      </Col> */}

                      <p className="model-fields-title">Contact information</p>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Name<span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Control
                            type="name"
                            placeholder="Costas Costas"
                            onChange={(e) => setCustUserName(e.target.value)}
                            value={CustUserName}
                            readOnly={ActionType === "view"}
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
                            readOnly={ActionType === "view"}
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
                            readOnly={ActionType === "view"}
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
                            readOnly={ActionType === "view"}
                          />
                        </Form.Group>
                      </Col>
                      {ActionType === "view" || ActionType === "edit" ? (
                        <Col lg={6}>
                          <Form.Group className="mb-3" controlId="">
                            <Form.Label>Created by</Form.Label>
                            <Form.Control
                              className="custom-input"
                              type="name"
                              placeholder="Admin 23-08-2022"
                              readOnly
                              value={TypeCreatedBy}
                            />
                          </Form.Group>
                        </Col>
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
                    {ActionType === "add" ? (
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
                    {(ActionType === "edit" || ActionType === "view") &&
                    CheckIsItAccessible("delete", "customer") ? (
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
                    {ActionType === "add" || ActionType === "edit" ? (
                      <Button
                        className="btn-fill"
                        variant=""
                        onClick={() => {
                          if (ActionType === "add") {
                            handleSaveCustomer("save");
                          }
                          if (ActionType === "edit") {
                            handleUpdateCustomer();
                          }
                        }}
                      >
                        Save
                      </Button>
                    ) : (
                      CheckIsItAccessible("change", "customer") && (
                        <Button
                          className="btn-fill"
                          variant=""
                          onClick={() => editCustomerOpen("edit", EditId)}
                        >
                          Edit
                        </Button>
                      )
                    )}
                  </div>
                </Modal.Footer>
              </Modal>
            </Col>
          </Row>
          {userProfile?.view_by_customer_id && (
            <Row>
              <Box
                padding={"7px 25px"}
                borderRadius={"7px"}
                color="white"
                display={"flex"}
                alignItems={"center"}
                justifyContent={"space-between"}
                width={"98%"}
                sx={{ background: "#5068E8" }}
                m={"10px auto"}
              >
                <Typography fontSize={"15px"} color="white">
                  You are viewing this page as Member
                </Typography>
                <MuiButton
                  onClick={() => {
                    dispatch(setAsMemberAsync(AuthData?.user_id));
                  }}
                  style={{ height: "27px", borderRadius: "20px" }}
                  color="inherit"
                  variant={"outlined"}
                >
                  <Typography
                    fontSize={"13px"}
                    textTransform={"capitalize"}
                    color="white"
                  >
                    View as Admin
                  </Typography>
                </MuiButton>
              </Box>
            </Row>
          )}
          <Row>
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
                        placeholder={translate("Search")}
                        onChange={(e) => handleSearch(e.target.value)}
                      />
                    </Form.Group>

                    <div className="filter-box">
                      <Button
                        variant=""
                        className="btn btn-filter"
                        onClick={handleFilterModal}
                      >
                        <HiFilter /> Filter
                      </Button>
                      {FilterModal ? (
                        <div
                          className="filter-model filter-model-detail"
                          show={FilterModal}
                        >
                          <div
                            className="filter-header"
                            style={getLanguageBasedAlignmentTable()}
                          >
                            <h3>Filter Options</h3>
                          </div>
                          <div className="filter-body">
                            <Row>
                              {CheckIsItAccessible(
                                "assignCustomer",
                                "customer"
                              ) && (
                                <Col
                                  lg={12}
                                  style={getLanguageBasedAlignmentTable()}
                                >
                                  <Form.Label>Customer Type</Form.Label>
                                  <Form.Select
                                    aria-label="Default select example"
                                    defaultValue={LocationTypeFilter}
                                    onChange={(e) =>
                                      setLocationTypeFilter(e.target.value)
                                    }
                                  >
                                    <option value="">Select Type</option>
                                    {allCustomerType?.results?.map(
                                      (cusData) => {
                                        return (
                                          <>
                                            <option value={cusData.id}>
                                              {cusData.name}
                                            </option>
                                          </>
                                        );
                                      }
                                    )}
                                  </Form.Select>
                                </Col>
                              )}
                              <Col
                                lg={12}
                                style={getLanguageBasedAlignmentTable()}
                              >
                                <Form.Label>Created By</Form.Label>
                                <Form.Select
                                  aria-label="Default select example"
                                  defaultValue={CreatedByFilter}
                                  onChange={(e) =>
                                    setCreatedByFilter(e.target.value)
                                  }
                                >
                                  <option value="">Select Created By</option>
                                  {createdByCustomerList?.map((data, key) => (
                                    <option key={key} value={data?.id}>
                                      {data?.username}
                                    </option>
                                  ))}
                                </Form.Select>
                              </Col>
                            </Row>
                          </div>
                          <div className="filter-footer modal-footer">
                            <div
                              className="model-footer-left"
                              style={
                                localStorage.getItem("language") === "he"
                                  ? { gap: "10px" }
                                  : {
                                      width: "100%",
                                      justifyContent: "end",
                                      gap: "10px",
                                    }
                              }
                            >
                              <button
                                type="button"
                                className="btn-null btn"
                                onClick={() => setFilterModal(false)}
                              >
                                {" "}
                                Cancel{" "}
                              </button>
                              <button
                                type="button"
                                className="btn-fill btn"
                                onClick={() => applyFilter()}
                              >
                                Apply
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
                        <div>
                          <span>{CheckboxListCount}</span> Selected
                        </div>
                        {CheckIsItAccessible("delete", "customer") && (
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
                      <>
                        {!isExpired &&
                          CheckIsItAccessible("add", "customer_type") && (
                            <Button
                              variant=""
                              className="btn btn-opacity"
                              onClick={() => {
                                setCustomerTypeFrom("");
                                setshowCustomerType(true);
                                setFilterModal(false);
                              }}
                            >
                              <img src={addIconColor} alt="" /> Add Customer
                              Type
                            </Button>
                          )}
                        {/* {CheckIsItAccessible("add", "customer") && (
                          <Button
                            variant=""
                            className="btn btn-fill"
                            onClick={() => {
                              setFilterModal(false);
                              handleAddCustomer();
                            }}
                          >
                            <img src={addIconColor} alt="" /> Add Customer
                          </Button>
                        )} */}
                      </>
                    )}
                  </div>
                </div>
                <div className="dashboard-table customers-list-table">
                  <Table responsive>
                    <thead>
                      <tr>
                        <th style={getLanguageBasedAlignmentTable()}>
                          <Form.Check
                            className="table-check-box"
                            aria-label="option 1"
                            onChange={(e) => handleAllChange(e)}
                          />
                        </th>
                        <th style={getLanguageBasedAlignmentTable()}>
                          CUSTOMER Name
                        </th>
                        <th style={getLanguageBasedAlignmentTable()}>Type</th>
                        <th style={getLanguageBasedAlignmentTable()}>City</th>
                        {/* <th style={getLanguageBasedAlignmentTable()}>ZONE</th>
                        <th style={getLanguageBasedAlignmentTable()}>ZONE GROUP</th> */}
                        <th style={getLanguageBasedAlignmentTable()}>
                          CONTACT INFORMATION
                        </th>
                        <th style={getLanguageBasedAlignmentTable()}>
                          CREATED BY
                        </th>
                        <th style={getLanguageBasedAlignmentTable()}>
                          CREATED AT
                        </th>
                        <th style={getLanguageBasedAlignmentTable()}>
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {allCustomer?.results?.map((data, index) => {
                        return (
                          <>
                            <tr>
                              <td style={getLanguageBasedAlignmentTable()}>
                                <Form.Check
                                  className="table-check-box"
                                  aria-label="option 1"
                                  onChange={(e) =>
                                    handleSingleChecked(e, data.id)
                                  }
                                  checked={CheckboxList[data.id]}
                                />
                              </td>
                              <td style={getLanguageBasedAlignmentTable()}>
                                {data.customer_name}
                              </td>
                              <td style={getLanguageBasedAlignmentTable()}>
                                {data?.customer_type?.name}
                              </td>
                              <td style={getLanguageBasedAlignmentTable()}>
                                {data.city.length > 0 ? (
                                  <span className="table-badge">
                                    {data?.city?.map((singleZone) => (
                                      <>
                                        {singleZone.name}
                                        <br />
                                      </>
                                    ))}
                                  </span>
                                ) : (
                                  ""
                                )}
                              </td>
                              <td style={getLanguageBasedAlignmentTable()}>
                                {/* Jhone | 23, street London +30 5678 445 454 */}
                                {data.name} | {data.address} {data.mobile}
                              </td>
                              <td style={getLanguageBasedAlignmentTable()}>
                                {data?.created_by?.email}
                              </td>
                              <td style={getLanguageBasedAlignmentTable()}>
                                <p className="date-data">
                                  {moment(data?.updated_at).format(
                                    "DD-MM-YYYY hh:mm:ss"
                                  )}
                                </p>
                              </td>
                              <td style={getLanguageBasedAlignmentTable()}>
                                <Dropdown className="action-dropdown">
                                  <Dropdown.Toggle
                                    variant=""
                                    id="dropdown-basic"
                                  >
                                    Action
                                  </Dropdown.Toggle>
                                  <Dropdown.Menu style={{ height: "177px" }}>
                                    {CheckIsItAccessible(
                                      "view",
                                      "customer"
                                    ) && (
                                      <Dropdown.Item
                                        href="#"
                                        onClick={() =>
                                          editCustomerOpen("view", data.id)
                                        }
                                      >
                                        View
                                      </Dropdown.Item>
                                    )}
                                    {CheckIsItAccessible(
                                      "change",
                                      "customer"
                                    ) && (
                                      <Dropdown.Item
                                        href="#"
                                        onClick={() =>
                                          editCustomerOpen("edit", data.id)
                                        }
                                      >
                                        Edit
                                      </Dropdown.Item>
                                    )}
                                    {CheckIsItAccessible(
                                      "delete",
                                      "customer"
                                    ) && (
                                      <Dropdown.Item
                                        href="#"
                                        onClick={() =>
                                          handleDeleteCustomer(data.id)
                                        }
                                      >
                                        Delete
                                      </Dropdown.Item>
                                    )}
                                    <Dropdown.Item
                                      href="#"
                                      onClick={() => handleChangeView(data.id)}
                                    >
                                      View as Member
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
                        totalCount={total}
                        pageSize={PageSize}
                        onPageChange={(page) => hanldePageChange(page)}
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
          <Modal.Title>Delete Customers</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete all selected Customers?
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
      {showCustomerType ? (
        <CustomerType
          show={showCustomerType}
          handleClose={handleCustomerTypeClose}
          ActionType="add"
        />
      ) : (
        ""
      )}
      <ToastContainer />
    </LayoutContainer>
  );
}

export default Customers;
