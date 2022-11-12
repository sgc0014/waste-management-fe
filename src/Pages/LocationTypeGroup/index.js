import React, { useState, useMemo, useEffect, useRef } from "react";
import axios from "axios";
import {
  Col,
  Row,
  Form,
  Container,
  Button,
  Nav,
  Modal,
  Table,
  Pagination,
  Dropdown,
} from "react-bootstrap";
import { CustomizedButton } from "../../Components";
import { CheckIsItAccessible } from "../../Helper.js";
import moment from "moment";
import closeIcon from "../../assets/images/close.svg";
import CustomPagination from "../../CustomPagination";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import Header from "../../Components/Header";
import { BiSearch } from "react-icons/bi";
import { HiFilter } from "react-icons/hi";
import addIconColor from "../../assets/images/add-iconColor.svg";
import addLocation from "../../assets/images/add_location.svg";
import LocationClose from "../../assets/images/close.svg";
import "../../Css/LocationTypeGroup.css";
import { AddLocation, AddType, AddGroup } from "../../Components";
import {
  deleteLocationGroup,
  getLocationGroupsList,
  setInitialVal,
  getSingleLocationGroup,
  getLocationDetail,
  updateSingleLocationGroup,
  deleteSelectedLocationGroups,
  getAllLocationTypes,
} from "../../Redux/Action/locationAction.js";
import { getAllCustomers } from "../../Redux/Action/userAction.js";
import { ToastContainer, toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { Multiselect } from "multiselect-react-dropdown";
import "react-toastify/dist/ReactToastify.css";
import Tooltip from "@material-ui/core/Tooltip";
import { useLocation } from "react-router-dom";
let PageSize = 10;
function LocationTypeGroup(props) {
  var Token = "";
  // All Urls
  const browserLocation = useLocation();
  const data = [
    { Country: "India", id: 1 },
    { Country: "America", id: 2 },
    { Country: "France", id: 3 },
  ];

  const customerRef = React.useRef(null);

  const {
    suceessDeleteLocationGroup,
    allLocationGroup,
    singleLocationGroup,
    allLocation,
    successUpdatedSingleLocationGroup,
    successSelectedDeleteLocationGroup,
  } = useSelector((state) => state.locationReducer);
  const { allCustomer } = useSelector((state) => state.userReducer);
  const dispatch = useDispatch();
  const [options] = useState(data);
  const [currentPage, setCurrentPage] = useState(1);
  const { show, handleClose, handleShow } = props;
  const [showDeleteModal, setshowDeleteModal] = useState(false);
  const [showEditModal, setshowEditModal] = useState(false);
  const [showViewModal, setshowViewModal] = useState(false);
  const [showFilterModal, setshowFilterModal] = useState(false);
  const [getAccessToken, setAccessToken] = useState("");
  const [location, setLocation] = useState([]);
  const [CustomersOptions, setCustomersOptions] = useState([]);
  const [Customers, setCustomers] = useState([]);
  const [locationTypeGroup, setLocationTypeGroup] = React.useState(null);
  const [LocationTypeGroupData, setLocationTypeGroupData] = useState([]);
  const [locationTypeGroupName, setLocationTypeGroupName] = useState("");
  const [LocationTypeFilter, setLocationTypeFilter] = useState("")
  const [CreatedByFilter, setCreatedByFilter] = useState("");
  const [locationTypeGroupDescription, setLocationTypeGroupDescription] =
    useState("");
  const [locationTypeGroupLocation, setLocationTypeGroupLocation] =
    useState("");
  const [locationTypeGroupEditId, setLocationTypeGroupEditId] = useState("");
  const [locationTypeGroupEditName, setLocationTypeGroupEditName] =
    useState("");
  const [locationTypeGroupEditDesc, setLocationTypeGroupEditDesc] =
    useState("");
  const [locationTypeGroupEditLocation, setLocationTypeGroupEditLocation] =
    useState("");
  const [locationTypeGroupEditNameM, setLocationTypeGroupEditNameM] =
    useState("");
  const [locationTypeGroupEditDescM, setLocationTypeGroupEditDescM] =
    useState("");
  const [locationTypeGroupEditLocationM, setLocationTypeGroupEditLocationM] =
    useState("");
  const [showLocationModal, setshowLocationModal] = useState(false);
  const [showAddTypeModal, setshowAddTypeModal] = useState(false);
  const [locationTypeGroupDeleteId, setLocationTypeGroupDeleteId] =
    useState("");
  const [CheckboxList, setCheckboxList] = useState([]);
  const [CurrentPageLocationTypes, setCurrentPageLocationTypes] = useState(1);
  const [createdByEdit, setCreatedByEdit] = useState("");
  const [buttonVisible, setbuttonVisible] = useState(false);
  const [CheckboxListCount, setCheckboxListCount] = useState(0);
  const [ShowMultipleDeleteModal, setShowMultipleDeleteModal] = useState(false);
  const [SelectedLocationGroup, setSelectedLocationGroup] = useState([]);
  const [showFilterModal1, setShowFilterModal1] = useState(false);
  const [LocationTypeAndCreatedByFilter, setLocationTypeAndCreatedByFilter] = useState([])
  const [FilterModal, setFilterModal] = useState(false)
  const handleFilterModalClose = () => setshowFilterModal(false);
  const handleEditModalClose = () => setshowEditModal(false);
  const handleViewModalClose = () => setshowViewModal(false);
  const handleDeleteModalClose = () => setshowDeleteModal(false);
  const handleMultipleDeleteModalClose = () => setShowMultipleDeleteModal(false);
  const handleAddTypeModalClose = () => showAddTypeModal ? setshowAddTypeModal(false) : setshowAddTypeModal(true);
  const handleLocationModalClose = () => showLocationModal ? setshowLocationModal(false) : setshowLocationModal(true);

  let config = {
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${getAccessToken}`,
    },
  };
  useEffect(() => {
    let temp = [];
    allCustomer?.results?.map((data) => {
      temp.push({
        id: data.id,
        name: data.customer_name,
      });
    });
    setCustomersOptions(temp);
  }, [allCustomer]);

  //Start Location Type Group
  useEffect(() => {
    dispatch(getLocationGroupsList());
    dispatch(getAllCustomers());
  }, [browserLocation]);
  //End Location Type Group

  const LocationTypeGroupTableData = useMemo(() => {
    const firstPageIndex = (CurrentPageLocationTypes - 1) * PageSize;
    const lastPageIndex = firstPageIndex + PageSize;
    return allLocationGroup?.results?.slice(firstPageIndex, lastPageIndex);
  }, [CurrentPageLocationTypes, allLocationGroup]);

  // Start Location Type Group  Edit
  const handleLocationTypeGroupEdit = (type, editId) => {
    if (type === "edit") {
      setshowEditModal(true);
      setshowViewModal(false);
    }
    if (type === "view") {
      setshowViewModal(true);
      setshowEditModal(false);
    }

    setLocationTypeGroupEditId(editId);
    dispatch(getSingleLocationGroup(editId));
    dispatch(getLocationDetail());
    dispatch(getAllCustomers());
  };

  useEffect(() => {
    if (singleLocationGroup) {
      let temp = [];
      singleLocationGroup?.location &&
        singleLocationGroup?.location.map((locationdata) => {
          allLocation?.results?.map((data) => {
            if (data.id === locationdata.id) {
              temp.push({
                id: data.id,
                name: data.name,
                address: data.address,
              });
            }
          });
        });
      setLocationTypeGroupLocation([...temp]);
      let tempCustomers = [];
      singleLocationGroup?.customer &&
        singleLocationGroup?.customer.map((customerdata) => {
          allCustomer?.results?.map((data) => {
            if (data.id === customerdata.id) {
              tempCustomers.push({
                id: data.id,
                name: data.customer_name,
              });
            }
          });
        });
      setCustomers([...tempCustomers]);
      if (tempCustomers.length === 0) {
        customerRef?.current?.resetSelectedValues();
      }
      setLocationTypeGroupEditNameM(singleLocationGroup.name);
      setLocationTypeGroupEditDescM(singleLocationGroup.description);
      setCreatedByEdit(singleLocationGroup?.created_by?.username);
    }
  }, [singleLocationGroup, allLocation, customerRef]);

  const editLocationTypeGroup = () => {
    let tempLocation = [];
    locationTypeGroupLocation &&
      locationTypeGroupLocation?.map((data) => tempLocation.push(data.id));
    let requiredCheck = false;
    if (locationTypeGroupEditNameM === "") {
      toast.error("Please Enter Name");
      requiredCheck = true;
    }
    if (tempLocation.length <= 0) {
      toast.error("Please Select Location.");
      requiredCheck = true;
    }
    if (requiredCheck) {
      return false;
    }
    let tempCustomers = [];
    Customers &&
      Customers?.map((data) => tempCustomers.push(data.id));
    const updateData = {
      name: locationTypeGroupEditNameM,
      description: locationTypeGroupEditDescM,
      location: tempLocation,
      customer: tempCustomers
    };
    dispatch(updateSingleLocationGroup(locationTypeGroupEditId, updateData));
  };

  useEffect(() => {
    if (successUpdatedSingleLocationGroup === 200) {
      dispatch(getLocationGroupsList());
      handleEditModalClose();
      dispatch(setInitialVal());
      toast.success("Location Group Updated Sucessfully.");
    }
  }, [successUpdatedSingleLocationGroup]);
  // End Edit Location Type Group function

  // Start Location Type Group  Delete
  function handleLocationTypeGroupDelete(deleteId) {
    setshowDeleteModal(true);
    setLocationTypeGroupDeleteId(deleteId);
  }
  //End Location Type Delete

  /* start delete location group */
  const deleteLocationTypeGroup = () => {
    dispatch(deleteLocationGroup(locationTypeGroupDeleteId));
  };

  useEffect(() => {
    if (suceessDeleteLocationGroup === 204) {
      toast.success("Location Group Deleted Successfully");
      dispatch(getLocationGroupsList());
      handleDeleteModalClose();
      handleEditModalClose();
      handleViewModalClose();
      dispatch(setInitialVal());
    }
  }, [suceessDeleteLocationGroup]);
  /* end delete location group */

  /* start checkbox */
  const handleAllChange = (e) => {
    let newDatas = [];
    LocationTypeGroupTableData?.map((data) => {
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
    let temp = [];
    allLocation?.results?.map((data) => {
      temp.push({ id: data.id, name: data.name, address: data.address });
    });
    setLocation(temp);
  }, [allLocation]);
  /* end checkbox */

  const handleRemoveGroupedLocation = (id) => {
    setLocationTypeGroupLocation((locationTypeGroupLocation) =>
      locationTypeGroupLocation.filter((locationGroupLoc) => {
        return locationGroupLoc.id !== id;
      })
    );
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
        setSelectedLocationGroup(selectedLocation);
        setbuttonVisible(true);
      } else {
        setbuttonVisible(false);
      }
    } else {
      setbuttonVisible(false);
    }
  }, [CheckboxList]);

  const handleMultipleLocationDelete = () => {
    const Ids = SelectedLocationGroup.join(",");
    dispatch(deleteSelectedLocationGroups(Ids));
  };

  useEffect(() => {
    if (successSelectedDeleteLocationGroup === 204) {
      dispatch(getLocationGroupsList());
      handleMultipleDeleteModalClose();
      dispatch(setInitialVal());
      clearAllCheckbox();
      toast.success("Location Groups Deleted Successfully");
    }
  }, [successSelectedDeleteLocationGroup]);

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
                show={showEditModal}
                className="new-wastemgmt-model"
                onHide={handleEditModalClose}
              >
                <Modal.Header closeButton>
                  <Modal.Title>Edit New Location Group</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Form>
                    <Row>
                      <Col lg={6}>
                        <Form.Group className="zone-type-name" controlId="">
                          <Form.Label>
                            Location Group Name{" "}
                            <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Control
                            type="name"
                            placeholder="Name Here"
                            value={locationTypeGroupEditNameM}
                            onChange={(e) =>
                              setLocationTypeGroupEditNameM(e.target.value)
                            }
                          />
                        </Form.Group>
                      </Col>

                      <Col lg={12}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>Description </Form.Label>
                          <FloatingLabel controlId="floatingTextarea2">
                            <Form.Control
                              as="textarea"
                              placeholder="Short Description Here (50 words)"
                              style={{ height: "100px" }}
                              value={locationTypeGroupEditDescM}
                              onChange={(e) =>
                                setLocationTypeGroupEditDescM(e.target.value)
                              }
                            />
                          </FloatingLabel>
                        </Form.Group>
                      </Col>
                      <Col lg={12} className="hide-option-preview">
                        <Form.Group
                          className="mb-3 zone-type-created add-location-field"
                          controlId=""
                        >
                          <Form.Label>
                            Add Location(s)
                            <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Multiselect
                            options={location}
                            displayValue="name"
                            selectedValues={locationTypeGroupLocation}
                            onSelect={(data) =>
                              setLocationTypeGroupLocation(data)
                            }
                            onRemove={(data) =>
                              setLocationTypeGroupLocation(data)
                            }
                          />
                          <div className="position-relative"> <a href="#" className="add-location-icon"> <img src={addLocation} className alt="" /> </a> </div>

                        </Form.Group>
                      </Col>

                      {/*             
                      {CheckIsItAccessible("assignCustomer", "location_group") && (
                        <Col lg={12}>
                          <Form.Label>Assign Customer(s)</Form.Label>
                          <Multiselect
                            options={CustomersOptions}
                            ref={customerRef}
                            displayValue="name"
                            selectedValues={Customers}
                            onSelect={(data) => setCustomers(data)}
                            onRemove={(data) => setCustomers(data)}
                          />
                        </Col>
                      )} */}
                      <Col lg={6}>
                        <Form.Group
                          className="mb-3 zone-type-created"
                          controlId=""
                        >
                          <Form.Label>Created by</Form.Label>
                          <Form.Control
                            type="text"
                            placeholder="Admin 24-08-2022"
                            value={createdByEdit}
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
                    {CheckIsItAccessible("delete", "location_group") && (
                      <Button
                        className="btn-outline"
                        variant=""
                        onClick={() =>
                          handleLocationTypeGroupDelete(locationTypeGroupEditId)
                        }
                      >
                        Delete
                      </Button>
                    )}
                    <Button
                      className="btn-fill"
                      variant=""
                      onClick={editLocationTypeGroup}
                    >
                      Save
                    </Button>
                  </div>
                </Modal.Footer>
              </Modal>

              <Modal
                show={showViewModal}
                className="new-wastemgmt-model location-group-view-model"
                onHide={handleViewModalClose}
              >
                <Modal.Header closeButton>
                  <Modal.Title>View New Location Group</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Form>
                    <Row>
                      <Col lg={6}>
                        <Form.Group className="zone-type-name" controlId="">
                          <Form.Label>
                            Location Type Group Name{" "}
                            <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Control
                            type="name"
                            placeholder="Name Here"
                            value={locationTypeGroupEditNameM}
                            disabled
                          />
                        </Form.Group>
                      </Col>

                      <Col lg={12}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>Description </Form.Label>
                          <FloatingLabel controlId="floatingTextarea2">
                            <Form.Control
                              as="textarea"
                              placeholder="Short Description Here (50 words)"
                              style={{ height: "100px" }}
                              value={locationTypeGroupEditDescM}
                              disabled
                            />
                          </FloatingLabel>
                        </Form.Group>
                      </Col>

                      <Col lg={12}>
                        <Form.Group
                          className="mb-3 zone-type-created"
                          controlId=""
                        >
                          <Form.Label>Grouped Locations</Form.Label>
                          <div className="grouped-locations-box">
                            {locationTypeGroupLocation.length > 0 &&
                              locationTypeGroupLocation.map((locadata) => (
                                <div className="grouped-locations-list">
                                  <h3>{locadata.name}</h3>
                                  <Tooltip title={locadata.address}>
                                    <div className="grouped-address-cite">
                                      <span>{locadata.address}</span>
                                    </div>
                                  </Tooltip>

                                  {/* <a href="#" className="location-list-close-icon">
                                    <img src={LocationClose} alt="" />
                                  </a> */}
                                </div>
                              ))}
                          </div>
                        </Form.Group>
                      </Col>
                      {/* {CheckIsItAccessible("assignCustomer", "location_group") && (
                        <Col lg={6}>
                          <Form.Label>Assign Customer(s)</Form.Label>
                          <Multiselect
                            options={CustomersOptions}
                            displayValue="name"
                            selectedValues={Customers}
                            onSelect={(data) => setCustomers(data)}
                            onRemove={(data) => setCustomers(data)}
                            disable
                          />
                        </Col>
                      )} */}
                      <Col lg={6}>
                        <Form.Group
                          className="mb-3 zone-type-created"
                          controlId=""
                        >
                          <Form.Label>Created by</Form.Label>
                          <Form.Control
                            type="text"
                            placeholder="Admin 24-08-2022"
                            value={createdByEdit}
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
                    {CheckIsItAccessible("delete", "location_group") && (
                      <Button
                        className="btn-outline"
                        variant=""
                        onClick={() =>
                          handleLocationTypeGroupDelete(locationTypeGroupEditId)
                        }
                      >
                        Delete
                      </Button>)}
                    <Button
                      className="btn-fill"
                      variant=""
                      onClick={() =>
                        handleLocationTypeGroupEdit(
                          "edit",
                          locationTypeGroupEditId
                        )
                      }
                    >
                      Edit
                    </Button>
                  </div>
                </Modal.Footer>
              </Modal>
            </Col>
          </Row>

          <Row className="mt-3">
            <Col lg={12}>
              <div className="dashboard-table-box">
                {/* <div className="loader"></div> */}
                <div className="table-top">
                  <div className="table-top-left">
                    <Form.Group
                      className="search-box"
                      controlId="formBasicEmail"
                    >
                      <BiSearch />
                      <Form.Control
                        type="search"
                        placeholder="Search Location Types"
                      />
                    </Form.Group>
                    <div className="filter-box">
                      <Button variant="" className="btn btn-filter" onClick={() => setFilterModal(!FilterModal)}                      >
                        <HiFilter /> Filter
                      </Button>
                      {FilterModal ? (
                        <div className="filter-model filter-model-detail" show={FilterModal}>
                          <div className="filter-header">
                            <h3>Filter Options</h3>
                          </div>
                          <div className="filter-body">
                            <Row>
                              <Col lg={12}>
                                <Form.Group className="location-label" controlId="">
                                  <Form.Label>Location</Form.Label>
                                  <Form.Select aria-label="Default select example">
                                    <option>Select Location</option>
                                    {getAllLocationTypes?.results?.map(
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
                          </div>
                          <div className="filter-footer modal-footer">
                            <div className="model-footer-left"></div>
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
                    </Modal> */}
                  </div>
                  <div className="table-top-right">
                    {buttonVisible ? (
                      <div className="delete-items">
                        <a href="#">
                          <span>{CheckboxListCount}</span> Selected
                        </a>
                        {CheckIsItAccessible("delete", "location_group") && (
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
                        {CheckIsItAccessible("add", "location_type") && (
                          <CustomizedButton
                            variant=""
                            onClick={() => { setFilterModal(false); setshowAddTypeModal(true) }}
                            icon={addIconColor}
                            name="Add Location Type"
                          />
                        )}
                        {CheckIsItAccessible("add", "location") && (
                          <CustomizedButton
                            variant=""
                            onClick={() => { setFilterModal(false); setshowLocationModal(true) }}
                            icon={addIconColor}
                            name="Add Location"
                          />
                        )}
                        {CheckIsItAccessible("add", "location_group") && (
                          <CustomizedButton
                            variant=""
                            className="btn btn-fill"
                            onClick={() => { setFilterModal(false); handleShow() }}
                            icon={addIconColor}
                            name="Add Location Group"
                          />
                        )}
                      </>
                    )}

                    {show ? (
                      <AddGroup show={show} handleClose={handleClose} />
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
                  </div>
                </div>
                <div className="dashboard-table location-type">
                  <Table responsive>
                    <thead>
                      <tr>
                        <th>
                          {" "}
                          <Form.Check
                            className="table-check-box"
                            aria-label="option 1"
                            onChange={(e) => handleAllChange(e)}
                          />
                        </th>
                        <th>location Type Group Name</th>
                        <th>DESCRIPTION</th>
                        <th>grouped LOCATION TYPES</th>
                        <th>CREATED BY</th>
                        <th>CREATED AT</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {LocationTypeGroupTableData?.map((data, index) => {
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
                              <td>{data.description}</td>
                              <td>
                                {data.location.length > 0 ? (
                                  <span className="table-badge">
                                    {data?.location?.map((locationdata) => (
                                      <>
                                        {locationdata.name}
                                        <br />
                                      </>
                                    ))}
                                  </span>
                                ) : (
                                  ""
                                )}
                              </td>
                              <td>{data.created_by.username}</td>
                              <td>
                                {moment(data.createdAt).format(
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
                                    {CheckIsItAccessible("view", "location_group") && (<Dropdown.Item href="#" onClick={() => { handleLocationTypeGroupEdit("view", data.id) }} > View</Dropdown.Item>)}
                                    {CheckIsItAccessible("edit", "location_group") && (<Dropdown.Item href="#" onClick={() => { handleLocationTypeGroupEdit("edit", data.id); setCustomers([]); setCustomersOptions([]); }}>Edit</Dropdown.Item>)}
                                    {CheckIsItAccessible("delete", "location_group") && (<Dropdown.Item href="#" onClick={() => { handleLocationTypeGroupDelete(data.id); }}>  Delete </Dropdown.Item>)}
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
                        currentPage={CurrentPageLocationTypes}
                        totalCount={allLocationGroup?.results?.length}
                        pageSize={PageSize}
                        onPageChange={(page) =>
                          setCurrentPageLocationTypes(page)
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
                    Created by <a href="">Projaix</a>{" "}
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
        </Container>
        <ToastContainer />
      </div>
      <div className="table-models">
        <Modal
          className="delete-location"
          show={showDeleteModal}
          onHide={handleDeleteModalClose}
        >
          <Modal.Header closeButton>
            <Modal.Title>Delete Location Group</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            Are you sure you want to delete this location group?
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
              onClick={deleteLocationTypeGroup}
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
            Are you sure you want to delete all selected Location groups?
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
    </>
  );
}

export default LocationTypeGroup;
