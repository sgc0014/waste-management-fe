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
import axios from "axios";
import moment from "moment";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import { AddLocation, AddGroup, AddType } from "../../Components";
import { BiSearch } from "react-icons/bi";
import { HiFilter } from "react-icons/hi";
import addIconColor from "../../assets/images/add-iconColor.svg";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CustomPagination from "../../CustomPagination";
import { CustomizedButton } from "../../Components";
import { CheckIsItAccessible } from "../../Helper.js";
import {
  deleteLocationType,
  getLocationTypesList,
  setInitialVal,
  deleteSelectedLocationTypes,
  saveLocationType,
} from "../../Redux/Action/locationAction.js";
import addLocation from "../../assets/images/add_location.svg";
import { useDispatch, useSelector } from "react-redux";
import Header from "../../Components/Header";
import "../../Css/LocationTypes.css";
import { getAllCustomers } from "../../Redux/Action/userAction";
import { useLocation } from "react-router-dom";
import LayoutContainer from "../../Containers/LayoutContainer";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect";
import useDebounce from "../../Components/useDebounce/useDebounce.js";

let PageSize = 10;
function LocationTypes() {
  // All Urls
  const browserLocation = useLocation();
  const {
    suceessDeleteLocationType,
    allLocationType,
    successSelectedDeleteLocationType,
    successAddLocationType,
  } = useSelector((state) => state.locationReducer);
  const { total = 0, page = 1 } = allLocationType
  const dispatch = useDispatch();

  const [showLocationGroupModalLG, setshowLocationGroupModalLG] =
    useState(false);
  const [CurrentPageLocationTypes, setCurrentPageLocationTypes] = useState(1);

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  // const [showPopup, setshowPopup] = useState(false);
  const [showDeleteModal, setshowDeleteModal] = useState(false);
  const [showEditModal, setshowEditModal] = useState(false);
  const [showViewModal, setshowViewModal] = useState(false);
  // const [showFilterModal, setshowFilterModal] = useState(false);
  // const [LocationTy, setLcoationTy] = React.useState(null);
  const [getAccessToken, setAccessToken] = React.useState("");
  const [descriptionLocationType, setdescriptionLoationType] = useState("");
  const [nameLocationType, setnameLocationType] = useState("");
  const [locationTypeAttribute, setlocationTypeAttribute] = useState("");
  const [locationType, setLocationType] = useState("");
  const [locationTypeEditId, setLocationTypeEditId] = useState("");
  // const [errors, setErrors] = useState({});
  const [showLocationModal, setshowLocationModal] = useState(false);
  const [showAddTypeModal, setshowAddTypeModal] = useState(false);
  const [CheckboxList, setCheckboxList] = useState([]);
  const [ShowMultipleDeleteModal, setShowMultipleDeleteModal] = useState(false);
  const [SelectedLocationType, setSelectedLocationType] = useState([]);
  const [CheckboxListCount, setCheckboxListCount] = useState(0);
  const [buttonVisible, setbuttonVisible] = useState(false);
  const [buttonType, setbuttonType] = useState("");
  const [FilterModal, setFilterModal] = useState(false);
  const [CustomersOptions, setCustomersOptions] = useState([]);
  const [CustomerGroups, setCustomerGroups] = useState("");
  const [CustomerGroupsEdit, setCustomerGroupsEdit] = useState([]);
  const [CustomersFilter, setCustomersFilter] = useState([]);
  const [CreatedByFilter, setCreatedByFilter] = useState("");
  const [LocationTypeCreatedByFilter, setLocationTypeCreatedByFilter] = useState([]);
  // const [SearchFilter, setSearchFilter] = useState("");
  const [FilteredLocationTypes, setFilteredLocationTypes] = useState([]);
  const { allCustomer } = useSelector((state) => state.userReducer);

  const [currentPage, setCurrentPage] = useState(1);
  const [queryString, setQueryString] = useState("")
  const [searchString, setSearchString] = useState("")
  const [paginationMode, setPaginationMode] = useState("")
  const debouncedSearch = useDebounce(searchString, 600)

  const handleAddTypeModalClose = () =>
    showAddTypeModal ? setshowAddTypeModal(false) : setshowAddTypeModal(true);
  // const handleFilterModalClose = () => setshowFilterModal(false);
  const handleEditModalClose = () => setshowEditModal(false);
  const handleViewModalClose = () => setshowViewModal(false);
  const handleDeleteModalClose = () => setshowDeleteModal(false);
  const handleLocationGroupModalCloseLG = () =>
    setshowLocationGroupModalLG(false);
  const handleMultipleDeleteModalClose = () =>
    setShowMultipleDeleteModal(false);
  const handleLocationModalClose = () =>
    showLocationModal
      ? setshowLocationModal(false)
      : setshowLocationModal(true);

  const [descriptionLocationTypeEdit, setdescriptionLoationTypeEdit] =
    useState("");
  const [nameLocationTypeEdit, setnameLocationTypeEdit] = useState("");
  const [locationTypeAttributeEdit, setlocationTypeAttributeEdit] =
    useState("");
  const [createdbyLocationTypeEdit, setcreatedbyLocationTypeEdit] =
    useState("");
  const [locationTypedeleteId, setLocationTypeDeleteId] = useState("");

  /* start get list of location type */
  // const getLocationType = () => {
  //   dispatch(getLocationTypesList());
  // };
  /* end get list of location type */

  function openLocationGroupModal() {
    setshowLocationGroupModalLG(true);
  }

  useEffect(() => {
    setAccessToken(localStorage.getItem("token"));
    // getLocationType();
    // dispatch(getAllCustomers());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locationType, browserLocation]);

  // Get All Location Types API

  function createLocationTypes(type) {
    setbuttonType(type);
    let requiredCheck = false;
    if (nameLocationType === "") {
      toast.error("Please Enter Name.");
      requiredCheck = true;
    }
    if (locationTypeAttribute === "") {
      toast.error("Please Enter Attribute.");
      requiredCheck = true;
    }
    if (requiredCheck) {
      return false;
    }

    let tempCustomers = [];
    CustomerGroups &&
      CustomerGroups?.map((data) => tempCustomers.push(data.id));

    const locationtypeData = {
      name: nameLocationType,
      attribute: locationTypeAttribute,
      description: descriptionLocationType,
      customers: tempCustomers,
    };
    dispatch(saveLocationType(locationtypeData));
  }

  useEffect(() => {
    if (successAddLocationType?.id) {
      toast.success("Location Type Added Successfully.");
      if (buttonType === "save&add") {
        setnameLocationType("");
        setlocationTypeAttribute("");
        setdescriptionLoationType("");
      } else {
        handleClose();
        dispatch(getLocationTypesList(1, PageSize));
      }
      dispatch(setInitialVal());
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successAddLocationType]);

  useEffect(() => {
    let temp = [];
    allCustomer?.results?.forEach((data) => {
      temp.push({
        id: data.id,
        name: data.customer_name,
      });
    });
    setCustomersOptions(temp);
  }, [allCustomer]);

  const handleSearch = (search) => {
    let value = search.toLowerCase();
    setSearchString(value)
  }

  useEffect(() => {
    dispatch(getLocationTypesList(1, PageSize, "", debouncedSearch));
    setPaginationMode("search")
  }, [debouncedSearch, browserLocation])

  useEffect(() => {
    setCurrentPage(page)
    let repeatedTempCreatedBy = [];
    let tempCreatedBy = [];
    setFilteredLocationTypes(allLocationType?.results);
    allLocationType?.results?.forEach((data) => {
      if (repeatedTempCreatedBy.indexOf(data?.created_by?.username) === -1) {
        repeatedTempCreatedBy.push(data?.created_by?.username);
        tempCreatedBy.push({
          id: data?.created_by?.id,
          name: data?.created_by?.username,
        });
      }
    });
    if (CreatedByFilter.length === 0) {
      setLocationTypeCreatedByFilter(tempCreatedBy);
    }
  }, [allLocationType, CreatedByFilter]);

  const applyFilter = () => {
    setPaginationMode("filter")
    let tempCustomers = [];
    CustomersFilter &&
      CustomersFilter?.map((data) => tempCustomers.push(data.id));
    let queryString = "";
    if (CreatedByFilter !== "") {
      queryString += '&created_by=' + CreatedByFilter;
    }
    if (tempCustomers.length > 0) {
      queryString += '&customer=' + tempCustomers.join(",");
    }
    // setFilterModal(true);
    setQueryString(queryString)
    dispatch(getLocationTypesList(1, PageSize, queryString));
    setFilterModal(false);
  };

  // Start Lcoation Type Edit
  function handleLocationTypeEdit(type, editId) {
    if (type === "edit") {
      setshowEditModal(true);
      setshowViewModal(false);
    }
    if (type === "view") {
      setshowViewModal(true);
      setshowEditModal(false);
    }
    // setEditId(id);

    // setshowEditModal(true);
    setLocationTypeEditId(editId);
    axios
      .get(
        process.env.REACT_APP_BASE_API_URL +
        `location/accessSingleLocationType/${editId}/`,
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${getAccessToken}`,
          },
        }
      )
      .then((response) => {
        setcreatedbyLocationTypeEdit(response?.data?.created_by?.username + " " + moment(response?.data?.createdAt).format("DD-MM-YYYY"));
        setlocationTypeAttributeEdit(response.data.attribute);
        setnameLocationTypeEdit(response.data.name);
        setdescriptionLoationTypeEdit(response.data.description);
        let temp = [];
        response.data?.customers &&
          response.data?.customers.forEach((custdata) => {
            allCustomer?.results?.forEach((data) => {
              if (data.id === custdata.id) {
                temp.push({
                  id: data.id,
                  name: data.customer_name,
                });
              }
            });
          });
        setCustomerGroupsEdit(temp);
      });
  }
  //End Lcoation Type Edit

  // Start Lcoation Type Delete
  function handleLocationTypeDelete(deleteId) {
    setshowDeleteModal(true);
    setLocationTypeDeleteId(deleteId);
    // showDeleteModal();
  }
  //End Location Type Delete

  // Start Edit Location function
  function editLocationType() {
    let requiredCheck = false;
    if (nameLocationTypeEdit === "") {
      toast.error("Please Enter Name.");
      requiredCheck = true;
    }
    if (locationTypeAttributeEdit === "") {
      toast.error("Please Enter Attribute.");
      requiredCheck = true;
    }
    if (requiredCheck) {
      return false;
    }

    let tempCustomers = [];
    CustomerGroupsEdit &&
      CustomerGroupsEdit?.map((data) => tempCustomers.push(data.id));

    axios
      .put(
        process.env.REACT_APP_BASE_API_URL +
        `location/accessSingleLocationType/${locationTypeEditId}/`,
        {
          name: nameLocationTypeEdit,
          description: descriptionLocationTypeEdit,
          attribute: locationTypeAttributeEdit,
          customers: tempCustomers,
        },
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${getAccessToken}`,
          },
        }
      )
      .then((response) => {
        setLocationType(response);
        toast.success("Location Type Updated Succesfully.");
        handleEditModalClose();
        dispatch(getLocationTypesList(1, PageSize));
      })
      .catch((error) => {
        toast.error("Please Enter Correct Value.");
      });
  }

  /* start checkbox */
  const handleAllChange = (e) => {
    let newDatas = [];
    allLocationType?.results?.forEach((data) => {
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
  /* end checkbox */

  /* start Delete location type */
  const handledeleteLocationType = () => {
    dispatch(deleteLocationType(locationTypedeleteId));
  };

  useEffect(() => {
    if (suceessDeleteLocationType === 204) {
      dispatch(getLocationTypesList(1, PageSize));
      handleDeleteModalClose();
      dispatch(setInitialVal());
      clearAllCheckbox();
      handleEditModalClose();
      handleViewModalClose();
      toast.success("Location Type Deleted Successfully.");
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [suceessDeleteLocationType]);
  /* end Delete location type */

  const handleMultipleLocationDelete = () => {
    const Ids = SelectedLocationType.join(",");
    dispatch(deleteSelectedLocationTypes(Ids));
  };

  useEffect(() => {
    if (successSelectedDeleteLocationType === 204) {
      dispatch(getLocationTypesList(1, PageSize));
      handleMultipleDeleteModalClose();
      dispatch(setInitialVal());
      clearAllCheckbox();
      toast.success("Location Types Deleted Successfully");
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successSelectedDeleteLocationType]);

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
        setSelectedLocationType(selectedLocation);
        setbuttonVisible(true);
      } else {
        setbuttonVisible(false);
      }
    } else {
      setbuttonVisible(false);
    }
  }, [CheckboxList]);

  const handleAddLocationType = () => {
    setFilterModal(false);
    handleShow();
    dispatch(getAllCustomers());
    setCustomerGroups([]);
    setdescriptionLoationType("");
    setlocationTypeAttribute("");
    setnameLocationType("");
  };

  const hanldePageChange = (page) => {
    if (page !== currentPage) {
      setCurrentPage(page)
      if (paginationMode === "search") {
        dispatch(getLocationTypesList(page, PageSize, "", searchString));
        return
      }
      if (paginationMode === "filter") {
        dispatch(getLocationTypesList(page, PageSize, queryString, ""));
        return
      }
      dispatch(getLocationTypesList(page, PageSize));
    }
  }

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
                  <Modal.Title>Add New Location Type</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Form>
                    <Row>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Location Type Name{" "}
                            <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Control
                            type="text"
                            name="nameLocationType"
                            placeholder="Name Here"
                            onChange={(e) =>
                              setnameLocationType(e.target.value)
                            }
                            value={nameLocationType}
                          />
                          {/* <Form.Control.Feedback type="invalid">
                            {errors.nameLocationType}
                          </Form.Control.Feedback> */}
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className=" " controlId="">
                          <Form.Label>
                            Location Type Attribute{" "}
                            <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Select
                            aria-label="Default select example"
                            onChange={(e) =>
                              setlocationTypeAttribute(e.target.value)
                            }
                            value={locationTypeAttribute}
                          >
                            <option>select attribute </option>
                            <option value="STARTING POINT">
                              Starting Point
                            </option>
                            <option value="ENDING POINT">Ending Point</option>
                            <option value="DUMPING STATION">
                              Dumping Station
                            </option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col lg={12}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>Description </Form.Label>
                          <FloatingLabel controlId="floatingTextarea2">
                            <Form.Control
                              as="textarea"
                              placeholder="Short Description Here (50 words)"
                              style={{ height: "150px" }}
                              onChange={(e) =>
                                setdescriptionLoationType(e.target.value)
                              }
                            />
                          </FloatingLabel>
                        </Form.Group>
                      </Col>
                      {CheckIsItAccessible(
                        "assignCustomer",
                        "location_type"
                      ) && (
                          <Col lg={12} className="my-3">
                            <Form.Label>Assign Customer(s)</Form.Label>
                            <CustomMultiSelect
                              options={CustomersOptions}
                              displayValue="name"
                              selectedValues={CustomerGroups}
                              onSelect={(data) => setCustomerGroups(data)}
                              onRemove={(data) => setCustomerGroups(data)}
                            />
                            <div className="position-relative">
                              {" "}
                              <button className="add-location-icon">
                                {" "}
                                <img src={addLocation} className alt="" />{" "}
                              </button>{" "}
                            </div>
                          </Col>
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
                    <Button
                      className="btn-outline"
                      variant=""
                      onClick={() => createLocationTypes("save&add")}
                    >
                      Save & Add Another
                    </Button>
                    <Button
                      className="btn-fill"
                      variant=""
                      onClick={() => createLocationTypes("save")}
                    >
                      {/* Same as */}
                      Save
                    </Button>
                  </div>
                </Modal.Footer>
              </Modal>

              <Modal
                show={showEditModal}
                className="new-wastemgmt-model"
                onHide={handleEditModalClose}
              >
                <Modal.Header closeButton>
                  <Modal.Title>Edit Location Type </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Form>
                    <Row>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Location Type Name{" "}
                            <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Control
                            type="text"
                            name="nameLocationType"
                            placeholder="Name Here"
                            defaultValue={nameLocationTypeEdit}
                            value={nameLocationTypeEdit}
                            onChange={(e) =>
                              setnameLocationTypeEdit(e.target.value)
                            }
                          />
                          {/* <Form.Control.Feedback type="invalid">
                            {errors.nameLocationType}
                          </Form.Control.Feedback> */}
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className=" " controlId="">
                          <Form.Label>
                            Location Type Attribute{" "}
                            <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Select
                            aria-label="Default select example"
                            defaultValue={locationTypeAttributeEdit}
                            value={locationTypeAttributeEdit}
                            onChange={(e) =>
                              setlocationTypeAttributeEdit(e.target.value)
                            }
                          >
                            <option>Select Attribute </option>

                            <option value="STARTING POINT">
                              Starting Point
                            </option>
                            <option value="ENDING POINT">Ending Point</option>
                            <option value="DUMPING STATION">
                              Dumping Station
                            </option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col lg={12}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>Description </Form.Label>
                          <FloatingLabel controlId="floatingTextarea2">
                            <Form.Control
                              as="textarea"
                              placeholder="Short Description Here (50 words)"
                              style={{ height: "150px" }}
                              defaultValue={descriptionLocationTypeEdit}
                              value={descriptionLocationTypeEdit}
                              onChange={(e) =>
                                setdescriptionLoationTypeEdit(e.target.value)
                              }
                            />
                          </FloatingLabel>
                        </Form.Group>
                        {CheckIsItAccessible(
                          "assignCustomer",
                          "location_type"
                        ) && (
                            <Col lg={12} className="my-3">
                              <Form.Label>Assign Customer(s)</Form.Label>
                              <CustomMultiSelect
                                options={CustomersOptions}
                                displayValue="name"
                                selectedValues={CustomerGroupsEdit}
                                onSelect={(data) => setCustomerGroupsEdit(data)}
                                onRemove={(data) => setCustomerGroupsEdit(data)}
                              />
                              <div className="position-relative">
                                {" "}
                                <button className="add-location-icon">
                                  {" "}
                                  <img src={addLocation} className alt="" />{" "}
                                </button>{" "}
                              </div>
                            </Col>
                          )}
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>Created by</Form.Label>
                          <Form.Control
                            type="text"
                            placeholder=""
                            value={createdbyLocationTypeEdit}
                            disabled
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
                      onClick={handleEditModalClose}
                    >
                      Cancel
                    </Button>
                  </div>
                  <div className="model-footer-right">
                    <Button
                      className="btn-outline"
                      variant=""
                      onClick={() =>
                        handleLocationTypeDelete(locationTypeEditId)
                      }
                    >
                      Delete
                    </Button>
                    <Button
                      className="btn-fill"
                      variant=""
                      onClick={editLocationType}
                    >
                      Save
                    </Button>
                  </div>
                </Modal.Footer>
              </Modal>

              <Modal
                show={showViewModal}
                className="new-wastemgmt-model"
                onHide={handleViewModalClose}
              >
                <Modal.Header closeButton>
                  <Modal.Title>View Location Type </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Form>
                    <Row>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Location Type Name{" "}
                            <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Control
                            type="text"
                            name="nameLocationType"
                            placeholder="Name Here"
                            defaultValue={nameLocationTypeEdit}
                            value={nameLocationTypeEdit}
                            onChange={(e) =>
                              setnameLocationTypeEdit(e.target.value)
                            }
                            readOnly
                          />
                          {/* <Form.Control.Feedback type="invalid">
                            {errors.nameLocationType}
                          </Form.Control.Feedback> */}
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className=" " controlId="">
                          <Form.Label>
                            Location Type Attribute{" "}
                            <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Select
                            aria-label="Default select example"
                            defaultValue={locationTypeAttributeEdit}
                            value={locationTypeAttributeEdit}
                            onChange={(e) =>
                              setlocationTypeAttributeEdit(e.target.value)
                            }
                            disabled
                          >
                            <option>Select Attribute </option>

                            <option value="STARTING POINT">
                              Starting Point
                            </option>
                            <option value="ENDING POINT">Ending Point</option>
                            <option value="DUMPING STATION">
                              Dumping Station
                            </option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col lg={12}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>Description </Form.Label>
                          <FloatingLabel controlId="floatingTextarea2">
                            <Form.Control
                              as="textarea"
                              placeholder="Short Description Here (50 words)"
                              style={{ height: "150px" }}
                              defaultValue={descriptionLocationTypeEdit}
                              value={descriptionLocationTypeEdit}
                              onChange={(e) =>
                                setdescriptionLoationTypeEdit(e.target.value)
                              }
                              readOnly
                            />
                          </FloatingLabel>
                        </Form.Group>
                      </Col>
                      {CheckIsItAccessible(
                        "assignCustomer",
                        "location_type"
                      ) && (
                          <Col lg={12} className="my-3">
                            <Form.Label>Assign Customer(s)</Form.Label>
                            <CustomMultiSelect
                              options={CustomersOptions}
                              displayValue="name"
                              selectedValues={CustomerGroupsEdit}
                              onSelect={(data) => setCustomerGroupsEdit(data)}
                              onRemove={(data) => setCustomerGroupsEdit(data)}
                              disable
                            />
                            <div className="position-relative">
                              {" "}
                              <button className="add-location-icon">
                                {" "}
                                <img src={addLocation} className alt="" />{" "}
                              </button>{" "}
                            </div>
                          </Col>
                        )}
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>Created by</Form.Label>
                          <Form.Control
                            type="text"
                            placeholder=""
                            value={createdbyLocationTypeEdit}
                            disabled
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
                      onClick={handleViewModalClose}
                    >
                      Cancel
                    </Button>
                  </div>
                  <div className="model-footer-right">
                    {CheckIsItAccessible("delete", "location_type") && (
                      <Button
                        className="btn-outline"
                        variant=""
                        onClick={() =>
                          handleLocationTypeDelete(locationTypeEditId)
                        }
                      >
                        Delete
                      </Button>
                    )}
                    <Button
                      className="btn-fill"
                      variant=""
                      onClick={() => {
                        handleLocationTypeEdit("edit", locationTypeEditId);
                      }}
                    >
                      Edit
                    </Button>
                  </div>
                </Modal.Footer>
              </Modal>
            </Col>
          </Row>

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
                      <Form.Control type="search" placeholder="Search" onChange={(e) => handleSearch(e.target.value)}
                      // onKeyUp={(e) => setSearchFilter(e.target.value)} 
                      />
                    </Form.Group>
                    <div className="filter-box">
                      <Button
                        variant=""
                        className="btn btn-filter"
                        onClick={() => { setFilterModal(!FilterModal); dispatch(getAllCustomers()); }}
                      >
                        <HiFilter /> Filter
                      </Button>
                      {FilterModal ? (
                        <div
                          className="filter-model filter-model-detail"
                          show={FilterModal}
                        >
                          <div className="filter-header">
                            <h3>Filter Options</h3>
                          </div>
                          <div className="filter-body">
                            <Row>
                              <Col lg={12}>
                                <Form.Label>Customer(s)</Form.Label>
                                <CustomMultiSelect
                                  options={CustomersOptions}
                                  displayValue="name"
                                  selectedValues={CustomersFilter}
                                  onSelect={(data) => setCustomersFilter(data)}
                                  onRemove={(data) => setCustomersFilter(data)}
                                />
                                <div className="position-relative">
                                  {" "}
                                  <button className="add-location-icon">
                                    {" "}
                                    <img
                                      src={addLocation}
                                      className
                                      alt=""
                                    />{" "}
                                  </button>{" "}
                                </div>
                              </Col>

                              <Col lg={12}>
                                <Form.Label>Created By</Form.Label>
                                <Form.Select
                                  aria-label="Default select example"
                                  defaultValue={CreatedByFilter}
                                  onChange={(e) =>
                                    setCreatedByFilter(e.target.value)
                                  }
                                >
                                  <option value="">Select Created By</option>
                                  {LocationTypeCreatedByFilter?.map((data, key) => (
                                    <option
                                      key={key}
                                      value={data?.id}
                                    >
                                      {data?.name}
                                    </option>
                                  ))}
                                </Form.Select>
                              </Col>
                            </Row>
                          </div>
                          <div className="filter-footer modal-footer">
                            <div className="model-footer-left"></div>
                            <div className="model-footer-right">
                              <button
                                type="button"
                                class="btn-null btn"
                                onClick={() => setFilterModal(false)}
                              >
                                Cancel
                              </button>
                              <button
                                type="button"
                                class="btn-fill btn"
                                onClick={() => applyFilter()}
                              >
                                Apply
                              </button>
                            </div>
                          </div>
                        </div>
                      ) : null}
                    </div>

                    {/* <Button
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
                                  {allLocationType?.results?.map(
                                    (data, index) => {
                                      return (
                                        <>
                                          <option value={data.id}>
                                            {data.name}
                                          </option>
                                          <br />
                                        </>
                                      );
                                    }
                                  )}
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
                    </Modal>  */}
                  </div>
                  <div className="table-top-right">
                    {buttonVisible ? (
                      <div className="delete-items">
                        <div>
                          <span>{CheckboxListCount}</span> Selected
                        </div>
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
                        {CheckIsItAccessible("add", "location_group") ? (
                          <CustomizedButton
                            onClick={() => {
                              setFilterModal(false);
                              openLocationGroupModal();
                            }}
                            icon={addIconColor}
                            name="Add Group Type"
                          />
                        ) : (
                          ""
                        )}
                        {CheckIsItAccessible("add", "location") ? (
                          <CustomizedButton
                            onClick={() => {
                              setFilterModal(false);
                              setshowLocationModal(true);
                            }}
                            icon={addIconColor}
                            name="Add Location"
                          />
                        ) : (
                          ""
                        )}
                        {CheckIsItAccessible("add", "location_type") ? (
                          <CustomizedButton
                            onClick={() => handleAddLocationType()}
                            icon={addIconColor}
                            name="Add Location Type"
                            className="btn btn-fill"
                          />
                        ) : (
                          ""
                        )}
                      </>
                    )}
                  </div>
                </div>
                <div className="dashboard-table location-type">
                  <Table responsive>
                    <thead>
                      <tr>
                        <th>
                          <Form.Check
                            className="table-check-box"
                            aria-label="option 1"
                            onChange={(e) => handleAllChange(e)}
                          />
                        </th>
                        <th>Location Type Name</th>
                        <th>Attribute(opt.)</th>
                        <th>DESCRIPTION</th>
                        <th>CREATED BY</th>
                        <th>CREATED AT</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {allLocationType?.results?.length > 0
                        ? allLocationType?.results?.map((data, index) => {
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
                                <td>{data.name}</td>
                                <td>{data.attribute}</td>
                                <td>
                                  <p className="description-data">
                                    {data.description}
                                  </p>
                                </td>
                                <td>{data?.created_by?.username}</td>
                                <td>
                                  <p className="date-data">
                                    {moment(data.updatedAt).format(
                                      "DD-MM-YYYY hh:mm:ss"
                                    )}
                                  </p>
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
                                      {CheckIsItAccessible(
                                        "view",
                                        "location_type"
                                      ) && (
                                          <Dropdown.Item
                                            href="#"
                                            onClick={() => {
                                              handleLocationTypeEdit(
                                                "view",
                                                data.id
                                              );
                                            }}
                                          >
                                            View
                                          </Dropdown.Item>
                                        )}
                                      {CheckIsItAccessible(
                                        "edit",
                                        "location_type"
                                      ) && (
                                          <Dropdown.Item
                                            href="#"
                                            // onClick={() => setshowEditModal(true)}
                                            onClick={() => {
                                              handleLocationTypeEdit(
                                                "edit",
                                                data.id
                                              );
                                            }}
                                          >
                                            Edit
                                          </Dropdown.Item>
                                        )}
                                      {CheckIsItAccessible(
                                        "delete",
                                        "location_type"
                                      ) && (
                                          <Dropdown.Item
                                            href="#"
                                            onClick={() => {
                                              handleLocationTypeDelete(data.id);
                                            }}
                                          >
                                            Delete
                                          </Dropdown.Item>
                                        )}
                                    </Dropdown.Menu>
                                  </Dropdown>
                                </td>
                              </tr>
                            </>
                          );
                        })
                        : <tr>
                          <td colspan="7">
                            <div className="no-record-found">
                              <p>no record found</p>
                            </div>
                          </td>
                        </tr>}
                    </tbody>
                  </Table>
                  <Row>
                    <Col lg={12}>
                      <CustomPagination
                        className="pagination-bar"
                        currentPage={currentPage}
                        totalCount={total}
                        pageSize={PageSize}
                        onPageChange={(page) =>
                          hanldePageChange(page)
                        }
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
                    Created by <button>Projaix</button>{" "}
                  </p>
                </div>
                <div className="footer-right">
                  <Nav.Link>About</Nav.Link>
                  <Nav.Link>Support</Nav.Link>
                  <Nav.Link>Purchase</Nav.Link>
                </div>
              </div>
            </Col>
          </Row>
          <ToastContainer />
          <Col lg={12}>
            {showLocationGroupModalLG ? (
              <AddGroup
                show={showLocationGroupModalLG}
                handleClose={handleLocationGroupModalCloseLG}
              />
            ) : (
              ""
            )}

            {showLocationModal ? (
              <AddLocation
                show={showLocationModal}
                handleClose={handleLocationModalClose}
                handleAddType={handleAddTypeModalClose}
              />
            ) : (
              ""
            )}
            {showAddTypeModal ? (
              <AddType
                show={showAddTypeModal}
                handleClose={handleAddTypeModalClose}
                handleAddLocation={handleLocationModalClose}
              />
            ) : (
              ""
            )}
          </Col>
          {/* Add Group Model */}
        </Container>
      </div>
      <div className="table-models">
        <Modal
          className="delete-location"
          show={showDeleteModal}
          onHide={handleDeleteModalClose}
        >
          <Modal.Header closeButton>
            <Modal.Title>Delete Location Type</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            Are you sure you want to delete this location type?
          </Modal.Body>
          <Modal.Footer>
            <Button
              variant=""
              className="btn-null"
              onClick={handleDeleteModalClose}
            >
              Cancel
            </Button>

            <Button
              variant=""
              className="delete"
              onClick={handledeleteLocationType}
            >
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
            Are you sure you want to delete all selected Location types?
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
              onClick={handleMultipleLocationDelete}
            >
              Delete
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </LayoutContainer>
  );
}

export default LocationTypes;
