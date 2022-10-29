import React, { useState, useMemo, useEffect } from "react";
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
import FloatingLabel from "react-bootstrap/FloatingLabel";
import closeIcon from "../../assets/images/close.svg";
import Header from "../../Components/Header";
import { BiSearch } from "react-icons/bi";
import { HiFilter } from "react-icons/hi";
import addIconColor from "../../assets/images/add-iconColor.svg";
import addLocation from "../../assets/images/add_location.svg";
import LocationClose from "../../assets/images/close.svg";
import "../../Css/LocationTypeGroup.css";
import { AddLocation, AddType, AddGroup } from "../../Components";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useDispatch, useSelector } from "react-redux";
import Tooltip from "@material-ui/core/Tooltip";
import {
  getZoneGroupList,
  getZoneList,
  setInitialVal,
  deleteSelectedZoneGroup,
  saveZoneGroup,
  updateZoneGroup,
  getSingleZoneGroup,
  deleteSingleZoneGroup,
} from "../../Redux/Action/zoneAction.js";
import { getAllCustomers } from "../../Redux/Action/userAction.js";
import CustomPagination from "../../CustomPagination";
import { Multiselect } from "multiselect-react-dropdown";

let PageSize = 10;

function ZoneGroup(props) {
  var Token = "";
  // All Urls
  const locationTypeGroupUrl = `https://api.genio.co.il/api/location/addLocationGroup/`;
  const alllocationTypeGroupUrl = `https://api.genio.co.il/api/location/allLocationGroups/`;
  const baseURL = `https://api.genio.co.il/api/user/login/`;
  const dispatch = useDispatch();
  const {
    allZoneGroups,
    allZone,
    SuccessDeleteSelectedZoneGroup,
    SuccessAddZoneGroup,
    SuccessUpdateZoneGroup,
    SingleZoneGroup,
    SuccessDeleteZoneGroup,
  } = useSelector((state) => state.zoneReducer);
  const data = [
    { Country: "India", id: 1 },
    { Country: "America", id: 2 },
    { Country: "France", id: 3 },
  ];
  const { allCustomer } = useSelector((state) => state.userReducer);
  const [zoneGroupName, setZoneGroupName] = React.useState("");
  const [zoneGorups, setZoneGroups] = useState([]);
  const [EditZoneGroupName, setEditZoneGroupName] = React.useState("");
  const [EditZoneGroupDesc, setEditZoneGroupDesc] = useState("");
  const [EditZoneGroupedList, setEditZoneGroupedList] = useState([]);
  const [options] = useState(data);
  const [currentPage, setCurrentPage] = useState(1);
  const [CurrentPageZoneGroup, SetCurrentPageZoneGroup] = useState(1);
  const { show, handleClose, handleShow } = props;
  const [showDeleteModal, setshowDeleteModal] = useState(false);
  const [showEditModal, setshowEditModal] = useState(false);
  const [showViewModal, setshowViewModal] = useState(false);
  const [showFilterModal, setshowFilterModal] = useState(false);
  const [getAccessToken, setAccessToken] = useState("");
  const [locationTypeGroup, setLocationTypeGroup] = React.useState(null);
  const [LocationTypeGroupData, setLocationTypeGroupData] = useState([]);
  const [locationTypeGroupName, setLocationTypeGroupName] = useState("");
  const [zoneGroupDescription, setZoneGroupDescription] = useState("");
  const [locationTypeGroupLocation, setLocationTypeGroupLocation] = useState(
    []
  );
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
  const [buttonVisible, setbuttonVisible] = useState(false);
  const [CheckboxListCount, setCheckboxListCount] = useState(0);
  const [SelectedLocation, setSelectedLocation] = useState([]);
  const [ShowMultipleDeleteModal, setShowMultipleDeleteModal] = useState(false);
  const [addZoneShow, addZonesetShow] = useState(false);
  const [ZoneGroupBtnType, setZoneGroupBtnType] = useState("");
  const [ActionType, setActionType] = useState("");
  const [CustomersOptions, setCustomersOptions] = useState([]);
  const [Customers, setCustomers] = useState([]);
  const [EditCustomers, setEditCustomers] = useState([]);

  const addZoneHandleClose = () => addZonesetShow(false);
  const addZoneHandleShow = () => { dispatch(getAllCustomers()); addZonesetShow(true); }
  const handleFilterModalClose = () => setshowFilterModal(false);
  const handleEditModalClose = () => setshowEditModal(false);
  const handleViewModalClose = () => setshowViewModal(false);
  const handleDeleteModalClose = () => setshowDeleteModal(false);
  const handleAddTypeModalClose = () =>
    showAddTypeModal ? setshowAddTypeModal(false) : setshowAddTypeModal(true);
  const handleLocationModalClose = () =>
    showLocationModal
      ? setshowLocationModal(false)
      : setshowLocationModal(true);
  const handleMultipleDeleteModalClose = () =>
    setShowMultipleDeleteModal(false);

  let config = {
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${getAccessToken}`,
    },
  };

  //Start Location Type Group
  useEffect(() => {
    setAccessToken(localStorage.getItem("token"));
    axios
      .get(`${alllocationTypeGroupUrl}`, {
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${Token}`,
        },
      })
      .then((response) => {
        setLocationTypeGroupData([...response.data.results]);
        console.log("All Location", response.data);
      });
    // getLocation();
  }, [locationTypeGroup]);
  //End Location Type Group

  useEffect(() => {
    let temp = [];
    allZone?.results?.map((data) => {
      temp.push({ id: data.id, name: data.name });
    });
    setZoneGroups(temp);
  }, [allZone]);

  useEffect(() => {
    dispatch(getZoneList());
    dispatch(getZoneGroupList());
  }, []);

  const currentTableData = useMemo(() => {
    const firstPageIndex = (CurrentPageZoneGroup - 1) * PageSize;
    const lastPageIndex = firstPageIndex + PageSize;
    return allZoneGroups?.results?.slice(firstPageIndex, lastPageIndex);
  }, [CurrentPageZoneGroup, allZoneGroups?.results]);

  // Start zone Group  Edit
  const handleZoneGroupEdit = (type, editId) => {
    setActionType(type);
    setshowViewModal(true);
    setLocationTypeGroupEditId(editId);
    dispatch(getSingleZoneGroup(editId));
  };

  useEffect(() => {
    if (SingleZoneGroup) {
      setEditZoneGroupName(SingleZoneGroup.name);
      setEditZoneGroupDesc(SingleZoneGroup.description);
      setEditZoneGroupedList(SingleZoneGroup.zones);
      let temp = [];
      SingleZoneGroup.customer &&
        SingleZoneGroup.customer.map((custdata) => {
          allCustomer?.results?.map((data) => {
            if (data.id == custdata.id) {
              temp.push({
                id: data.id,
                name: data.customer_name,
              });
            }
          });
        });
      setEditCustomers(temp);
    }
  }, [SingleZoneGroup]);
  //End Location Type Group Edit

  // Start Edit Location Group function

  const handleUpdateZoneGroup = () => {
    let requiredCheck = false;
    let tempZoneGroup = [];
    EditZoneGroupedList &&
      EditZoneGroupedList?.map((data) => tempZoneGroup.push(data.id));
    if (EditZoneGroupName === "") {
      toast.error("Please add zone group name");
      requiredCheck = true;
    }
    if (tempZoneGroup <= 0) {
      toast.error("Please select zone");
      requiredCheck = true;
    }
    if (requiredCheck) {
      return false;
    }
    let tempCustomers = [];
    EditCustomers &&
      EditCustomers?.map((data) => tempCustomers.push(data.id));
    const insertData = {
      name: EditZoneGroupName,
      description: EditZoneGroupDesc,
      zones: tempZoneGroup,
      customer: tempCustomers
    };
    dispatch(updateZoneGroup(insertData, locationTypeGroupEditId));
  };

  useEffect(() => {
    if (SuccessUpdateZoneGroup == 200) {
      dispatch(getZoneGroupList());
      handleViewModalClose();
      dispatch(setInitialVal());
      clearAllCheckbox();
      toast.success("Zone group updated successfully");
    }
  }, [SuccessUpdateZoneGroup]);
  // End Edit Location Type Group function

  // Start Location Type Group  Delete
  function handleLocationTypeGroupDelete(deleteId) {
    setshowDeleteModal(true);
    setLocationTypeGroupDeleteId(deleteId);
  }
  //End Location Type Delete

  function deleteLocationTypeGroup() {
    console.log("Delete Button Activated : ");
    dispatch(deleteSingleZoneGroup(locationTypeGroupDeleteId));
  }

  useEffect(() => {
    if (SuccessDeleteZoneGroup === 204) {
      dispatch(getZoneGroupList());
      handleDeleteModalClose();
      dispatch(setInitialVal());
      clearAllCheckbox();
      handleViewModalClose();
      toast.success("Zone group Deleted");
    }
  }, [SuccessDeleteZoneGroup]);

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
        setSelectedLocation(selectedLocation);
        setbuttonVisible(true);
      } else {
        setbuttonVisible(false);
      }
    } else {
      setbuttonVisible(false);
    }
  }, [CheckboxList]);

  /* end checkbox */
  /* start checkbox functionality */
  const handleMultipleZoneGroupDelete = () => {
    const Ids = SelectedLocation.join(",");

    dispatch(deleteSelectedZoneGroup(Ids));
  };

  useEffect(() => {
    if (SuccessDeleteSelectedZoneGroup === 204) {
      dispatch(getZoneGroupList());
      handleMultipleDeleteModalClose();
      dispatch(setInitialVal());
      clearAllCheckbox();
      toast.success("Zone Group Deleted Successfully");
    }
  }, [SuccessDeleteSelectedZoneGroup]);
  /* end checkbox functionality */
  // ---------------

  // ---------------
  const handleRemoveGroupedLocation = (id) => {
    setLocationTypeGroupLocation((locationTypeGroupLocation) =>
      locationTypeGroupLocation.filter((locationGroupLoc) => {
        return locationGroupLoc.id !== id;
      })
    );
  };

  const handleRemoveEditGroupedLocation = (id) => {
    setEditZoneGroupedList((EditZoneGroupedList) =>
      EditZoneGroupedList.filter((locationGroupLoc) => {
        return locationGroupLoc.id !== id;
      })
    );
  };

  const handleCreateZoneGroup = (buttontype) => {
    setZoneGroupBtnType(buttontype);
    let requiredCheck = false;
    let tempZoneGroup = [];
    locationTypeGroupLocation &&
      locationTypeGroupLocation?.map((data) => tempZoneGroup.push(data.id));
    if (zoneGroupName === "") {
      toast.error("Please add zone group name");
      requiredCheck = true;
    }
    if (tempZoneGroup <= 0) {
      toast.error("Please select zone");
      requiredCheck = true;
    }
    if (requiredCheck) {
      return false;
    }
    let tempCustomers = [];
    Customers &&
      Customers?.map((data) => tempCustomers.push(data.id));
    const insertData = {
      name: zoneGroupName,
      description: zoneGroupDescription,
      zones: tempZoneGroup,
      customer: tempCustomers
    };
    dispatch(saveZoneGroup(insertData));
  };

  useEffect(() => {
    if (SuccessAddZoneGroup === 201) {
      dispatch(getZoneGroupList());
      dispatch(setInitialVal());
      clearAllCheckbox();
      toast.success("Zone group created successfully");
      if (ZoneGroupBtnType === "Add another") {
        setZoneGroupName("");
        setZoneGroupDescription("");
        setLocationTypeGroupLocation([]);
      } else {
        setZoneGroupName("");
        setZoneGroupDescription("");
        setLocationTypeGroupLocation([]);
        addZoneHandleClose();
      }
    }
  }, [SuccessAddZoneGroup]);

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
                show={addZoneShow}
                className="new-wastemgmt-model"
                onHide={addZoneHandleClose}
              >
                <Modal.Header closeButton>
                  <Modal.Title>Add New Zone Group</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Form>
                    <Row>
                      <Col lg={6}>
                        <Form.Group className="zone-type-name" controlId="">
                          <Form.Label>
                            Zone Group Name
                            <span className="require-star">*</span>
                          </Form.Label>
                          <Form.Control
                            type="name"
                            placeholder="Name Here"
                            value={zoneGroupName}
                            onChange={(e) => setZoneGroupName(e.target.value)}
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
                              value={zoneGroupDescription}
                              onChange={(e) =>
                                setZoneGroupDescription(e.target.value)
                              }
                            />
                          </FloatingLabel>
                        </Form.Group>
                      </Col>
                      <Col lg={6} className="hide-option-preview">
                        <Form.Group
                          className="mb-3 zone-type-created add-location-field"
                          controlId=""
                        >
                          <Form.Label>
                            Add Zone(s)<span className="require-star">*</span>
                          </Form.Label>
                          <Multiselect
                            options={zoneGorups}
                            displayValue="name"
                            selectedValues={locationTypeGroupLocation}
                            onSelect={(data) =>
                              setLocationTypeGroupLocation(data)
                            }
                          // onRemove={(data) =>
                          //   setLocationTypeGroupLocation(data)
                          // }
                          />

                          {/* <Form.Control
                            type="text"
                            placeholder="Search Location"
                            onChange={(e) =>
                              setLocationTypeGroupLocation(e.target.value)
                            }
                          /> */}
                           <div className="position-relative">
                          <a href="#" className="add-location-icon">
                            <img src={addLocation} className alt="" />
                          </a>
                          </div>
                        </Form.Group>
                      </Col>

                      <Col lg={6}>
                        <Form.Group
                          className="mb-3 zone-type-created"
                          controlId=""
                        >
                          <Form.Label>Grouped Zones</Form.Label>
                          <div className="grouped-locations-box">
                            {locationTypeGroupLocation?.length > 0 &&
                              locationTypeGroupLocation.map((locadata) => (
                                <div className="grouped-locations-list">
                                  <h3>{locadata.name}</h3>
                                  {/* <Tooltip title={locadata.address}>
                                    <div className="grouped-address-cite">
                                      <span>
                                        {locadata.address.substr(0, 13)}
                                      </span>
                                    </div>
                                  </Tooltip> */}
                                  <a
                                    href="#"
                                    className="location-list-close-icon"
                                    onClick={() =>
                                      handleRemoveGroupedLocation(locadata.id)
                                    }
                                  >
                                    <img src={closeIcon} alt="remove" />
                                  </a>
                                </div>
                              ))}
                          </div>
                        </Form.Group>
                      </Col>
                      {CheckIsItAccessible("assignCustomer", "zone_group") && (
                        <Col lg={6} className="my-3">
                          <Form.Label>Assign Customer(s)</Form.Label>
                          <Multiselect
                            options={CustomersOptions}
                            displayValue="name"
                            selectedValues={Customers}
                            onSelect={(data) => setCustomers(data)}
                            onRemove={(data) => setCustomers(data)}
                          />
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
                      onClick={addZoneHandleClose}
                    >
                      Cancel
                    </Button>
                  </div>
                  <div className="model-footer-right">
                    <Button
                      className="btn-outline"
                      variant=""
                      onClick={(e) => handleCreateZoneGroup("Add another")}
                    >
                      Save & Add Another
                    </Button>
                    <Button
                      className="btn-fill"
                      variant=""
                      onClick={(e) => handleCreateZoneGroup("Save")}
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
                  <Modal.Title>
                    {ActionType == "edit" ? "Edit" : "View"} New Zone Group
                  </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Form>
                    <Row>
                      <Col lg={6}>
                        <Form.Group className="zone-type-name" controlId="">
                          <Form.Label>
                            Location Group Name
                            <span className="require-star">*</span>
                          </Form.Label>
                          <Form.Control
                            type="name"
                            placeholder="Name Here"
                            value={EditZoneGroupName}
                            readOnly={ActionType == "view"}
                            onChange={(e) =>
                              setEditZoneGroupName(e.target.value)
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
                              value={EditZoneGroupDesc}
                              readOnly={ActionType == "view"}
                              onChange={(e) =>
                                setEditZoneGroupDesc(e.target.value)
                              }
                            />
                          </FloatingLabel>
                        </Form.Group>
                      </Col>
                      {ActionType == "edit" ? (
                        <Col lg={6} className="hide-option-preview">
                          <Form.Group
                            className="mb-3 zone-type-created add-location-field"
                            controlId=""
                          >
                            <Form.Label>
                              Add Zone(s)<span className="require-star">*</span>
                            </Form.Label>
                            <Multiselect
                              options={zoneGorups}
                              displayValue="name"
                              selectedValues={EditZoneGroupedList}
                              onSelect={(data) => setEditZoneGroupedList(data)}
                              onRemove={(data) => setEditZoneGroupedList(data)}
                            />
                          </Form.Group>
                        </Col>
                      ) : (
                        ""
                      )}

                      <Col lg={ActionType == "edit" ? 6 : 12}>
                        <Form.Group
                          className="mb-3 zone-type-created"
                          controlId=""
                        >
                          <Form.Label>Grouped Zones</Form.Label>
                          <div className="grouped-locations-box">
                            {EditZoneGroupedList?.length > 0 &&
                              EditZoneGroupedList.map((locadata) => (
                                <div className="grouped-locations-list">
                                  <h3>{locadata.name}</h3>
                                  {/* <Tooltip title={locadata.address}>
                                  <div className="grouped-address-cite">
                                    <span>
                                      {locadata.address.substr(0, 13)}
                                    </span>
                                  </div>
                                </Tooltip> */}
                                  {ActionType == "edit" ? (
                                    <a
                                      href="#"
                                      className="location-list-close-icon"
                                      onClick={() =>
                                        handleRemoveEditGroupedLocation(
                                          locadata.id
                                        )
                                      }
                                    >
                                      <img src={closeIcon} alt="remove" />
                                    </a>
                                  ) : (
                                    ""
                                  )}
                                </div>
                              ))}
                          </div>
                        </Form.Group>
                      </Col>
                      {CheckIsItAccessible("assignCustomer", "zone_group") && (
                        <Col lg={6} className="my-3">
                          <Form.Label>Assign Customer(s)</Form.Label>
                          <Multiselect
                            options={CustomersOptions}
                            displayValue="name"
                            selectedValues={EditCustomers}
                            onSelect={(data) => setEditCustomers(data)}
                            onRemove={(data) => setEditCustomers(data)}
                            disable={ActionType == 'view'}
                          />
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
                      onClick={handleViewModalClose}
                    >
                      Cancel
                    </Button>
                  </div>
                  <div className="model-footer-right">
                    <Button
                      className="btn-outline"
                      variant=""
                      onClick={() =>
                        handleLocationTypeGroupDelete(locationTypeGroupEditId)
                      }
                    >
                      Delete
                    </Button>
                    {ActionType == "edit" ? (
                      <Button
                        className="btn-fill"
                        variant=""
                        onClick={handleUpdateZoneGroup}
                      >
                        Save
                      </Button>
                    ) : (
                      <Button
                        className="btn-fill"
                        variant=""
                        onClick={() =>
                          handleZoneGroupEdit("edit", locationTypeGroupEditId)
                        }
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
                      <Form.Control
                        type="search"
                        placeholder="Search Location Types"
                      />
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
                        {CheckIsItAccessible("delete", "zone_group") && (
                          <Button
                            className="btn-delete"
                            variant=""
                            onClick={() => setShowMultipleDeleteModal(true)}
                          >
                            Delete Selected
                          </Button>)}
                      </div>
                    ) : (
                      <>
                        {CheckIsItAccessible("add", "zone_group") && (
                          <Button
                            variant=""
                            className="btn btn-fill"
                            onClick={addZoneHandleShow}
                            name="Add Zone Group "
                          >
                            <img src={addIconColor} alt="" /> Add Zone Group
                          </Button>)}
                      </>
                    )}
                  </div>
                </div>
                <div className="dashboard-table location-type">
                  <Table>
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
                        <th>ZONE Type Name</th>
                        <th>DESCRIPTION</th>
                        <th>Grouped zones</th>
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
                              <td>{data.name}</td>
                              <td>{data.description}</td>
                              <td>
                                {data.zones.length > 0 ? (
                                  <span className="table-badge">
                                    {data?.zones?.map((zonesdata) => (
                                      <>
                                        {zonesdata.name}
                                        <br />
                                      </>
                                    ))}
                                  </span>
                                ) : (
                                  ""
                                )}

                                {/* <span className="table-badge">Zone 1</span> */}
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
                                    {CheckIsItAccessible("view", "zone_group") && (
                                      <Dropdown.Item
                                        href="#"
                                        onClick={() => {
                                          handleZoneGroupEdit("view", data.id);
                                        }}
                                      >
                                        View
                                      </Dropdown.Item>)}
                                    {CheckIsItAccessible("edit", "zone_group") && (
                                      <Dropdown.Item
                                        href="#"
                                        onClick={() => {
                                          handleZoneGroupEdit("edit", data.id);
                                        }}
                                      >
                                        Edit
                                      </Dropdown.Item>)}
                                    {CheckIsItAccessible("delete", "zone_group") && (
                                      <Dropdown.Item
                                        href="#"
                                        onClick={() => {
                                          handleLocationTypeGroupDelete(data.id);
                                        }}
                                      >
                                        Delete
                                      </Dropdown.Item>)}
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
                        currentPage={CurrentPageZoneGroup}
                        totalCount={allZoneGroups?.results?.length}
                        pageSize={PageSize}
                        onPageChange={(page) => SetCurrentPageZoneGroup(page)}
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
            <Modal.Title>Delete Zone Group</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            Are you sure you want to delete this Zone Group?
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
            <Modal.Title>Delete Zone Group</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            Are you sure you want to delete all selected Zone Groups?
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
              onClick={handleMultipleZoneGroupDelete}
            >
              Delete
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </>
  );
}

export default ZoneGroup;
