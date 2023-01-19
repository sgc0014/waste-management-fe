import React, { useEffect, useState } from "react";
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
  getAllCreatedByLocationTypes,
} from "../../Redux/Action/locationAction.js";
import { useDispatch, useSelector } from "react-redux";
import Header from "../../Components/Header";
import "../../Css/LocationTypes.css";
import { getAllCustomers } from "../../Redux/Action/userAction";
import { useLocation } from "react-router-dom";
import LayoutContainer from "../../Containers/LayoutContainer";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect";
import useDebounce from "../../Components/useDebounce/useDebounce.js";
import AddLocationTypeModal from './AddLocationTypeModal';
import EditLocationTypeModal from './EditLocationTypeModal';
import ViewLocationTypeModel from './ViewLocationTypeModel';
import DeleteAllLocationTypeModel from "./DeleteAllLocationModel";
import DeleteLocationTypeModel from './DeleteLocationModel';
import FilterLocationTypeModel from "./FilterLocationTypeModel";

let PageSize = 10;
function LocationTypes() {
  // All Urls
  const browserLocation = useLocation();
  const {
    suceessDeleteLocationType,
    allLocationType,
    successSelectedDeleteLocationType,
    successAddLocationType,
    createdByLocationTypeList
  } = useSelector((state) => state.locationReducer);
  const { total = 0, page = 1 } = allLocationType

  const dispatch = useDispatch();

  const [selectAllLocationType, setSelectAllLocationType] = useState(false);
  const [selectedLocationTypeList, setSelectedLocationTypeList] = useState({});

  const [visibilityFilterModel, setVisibilityFilterModel] = useState(false);

  const [visibilityAddLocationTypeModal, setVisibilityAddLocationTypeModal] = useState(false);

  const [visibilityEditLocationTypeModal, setVisibilityEditLocationTypeModal] = useState(false);
  const [locationTypeDetailsForEdit, setLocationTypeDetailsForEdit] = useState({});
  const [editLocationTypeModelBase, setEditLocationTypeModelBase] = useState("");

  const [visibilityViewLocationTypeModal, setVisibilityViewLocationTypeModal] = useState(false);
  const [locationTypeDetailsForView, setLocationTypeDetailsForView] = useState({});

  const [visibilityDeleteLocationTypeModal, setVisibilityDeleteLocationTypeModal] = useState(false);
  const [locationTypeDetailsForDelete, setLocationTypeDetailsForDelete] = useState({});
  const [deleteLocationTypeModelBase, setDeleteLocationTypeModelBase] = useState("");

  const [visibilityDeleteAllLocationTypeModal, setVisibilityDeleteAllLocationTypeModal] = useState(false);
  const [locationTypeDetailsForDeleteAll, setLocationTypeDetailsForDeleteAll] = useState({});

  const [visibilityDeleteButton, setVisibilityDeleteButton] = useState(false);


  useEffect(() => {
    const selectedItem = {};
    allLocationType?.results?.map((locationTypeDetails) => {
      selectedItem[locationTypeDetails.id] = selectAllLocationType
    });
    setSelectedLocationTypeList(selectedItem);
  }, [selectAllLocationType]);

  const [showLocationGroupModalLG, setshowLocationGroupModalLG] = useState(false);

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [showDeleteModal, setshowDeleteModal] = useState(false);
  const [showEditModal, setshowEditModal] = useState(false);
  const [showViewModal, setshowViewModal] = useState(false);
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
  const [AttributeByFilter, setAttributeByFilter] = useState("");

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
  const [locationTypedeleteId, setLocationTypeDeleteId] = useState("");

  function openLocationGroupModal() {
    setshowLocationGroupModalLG(true);
  }

  useEffect(() => {
    setAccessToken(localStorage.getItem("token"));
  }, [locationType, browserLocation]);

  useEffect(() => {
    let isExist = false;
    for (const key in selectedLocationTypeList) {
      if (selectedLocationTypeList[key]) {
        isExist = true;
        break;
      }
    }
    setVisibilityDeleteButton(isExist);
    console.log(selectedLocationTypeList)
  }, [selectedLocationTypeList]);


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

  const applyFilter = (selectedCustomers, selectedCreatedBy, selectedAttributes) => {
    const selectedCustomersIds = selectedCustomers && selectedCustomers?.map(data => data.id);

    let queryString = "";
    if (CreatedByFilter !== "") {
      queryString += '&created_by=' + selectedCreatedBy;
    }
    if (AttributeByFilter !== "") {
      queryString += '&attribute=' + selectedAttributes;
    }
    if (selectedCustomersIds.length > 0) {
      queryString += '&customer=' + selectedCustomersIds.join(",");
    }

    setQueryString(queryString)
    dispatch(getLocationTypesList(1, PageSize, queryString));
    setVisibilityFilterModel(false)
  };

  // Start Lcoation Type Delete
  // function handleLocationTypeDelete(deleteId) {
  //   setshowDeleteModal(true);
  //   setLocationTypeDeleteId(deleteId);
  //   // showDeleteModal();
  // }

  /* start checkbox */
  // const handleAllChange = (e) => {
  //   let newDatas = [];
  //   allLocationType?.results?.forEach((data) => {
  //     if (CheckboxList.length > 0) {
  //       newDatas = CheckboxList?.forEach((Checkbox) => {
  //         return { ...Checkbox, [data.id]: e.target.checked };
  //       });
  //     } else {
  //       newDatas = { ...newDatas, [data.id]: e.target.checked };
  //     }
  //   });
  //   setCheckboxList(newDatas);
  // };

  // const handleSingleChecked = (e, id) => {
  //   setCheckboxList({ ...CheckboxList, [id]: e.target.checked });
  // };

  // const clearAllCheckbox = () => {
  //   setCheckboxList([]);
  //   setbuttonVisible(false);
  // };
  /* end checkbox */

  /* start Delete location type */
  // const handledeleteLocationType = () => {
  //   dispatch(deleteLocationType(locationTypedeleteId));
  // };

  // useEffect(() => {
  //   if (suceessDeleteLocationType === 204) {
  //     dispatch(getLocationTypesList(1, PageSize));
  //     handleDeleteModalClose();
  //     dispatch(setInitialVal());
  //     clearAllCheckbox();
  //     handleEditModalClose();
  //     handleViewModalClose();
  //     toast.success("Location Type Deleted Successfully.");
  //   } // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [suceessDeleteLocationType]);
  // /* end Delete location type */

  // const handleMultipleLocationDelete = () => {
  //   const Ids = SelectedLocationType.join(",");
  //   dispatch(deleteSelectedLocationTypes(Ids));
  // };

  // useEffect(() => {
  //   if (successSelectedDeleteLocationType === 204) {
  //     dispatch(getLocationTypesList(1, PageSize));
  //     handleMultipleDeleteModalClose();
  //     dispatch(setInitialVal());
  //     clearAllCheckbox();
  //     toast.success("Location Types Deleted Successfully");
  //   } // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [successSelectedDeleteLocationType]);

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

  const handleFilterModal = () => {
    if (!FilterModal) {
      setFilterModal(true);
      dispatch(getAllCustomers());
      dispatch(getAllCreatedByLocationTypes());
    } else setFilterModal(false)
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
              {
                visibilityAddLocationTypeModal &&
                <AddLocationTypeModal
                  visibility={visibilityAddLocationTypeModal}
                  onHide={() => setVisibilityAddLocationTypeModal(false)}
                  onCancel={() => setVisibilityAddLocationTypeModal(false)}
                  onSave={() => setVisibilityAddLocationTypeModal(false)}
                />
              }
              {
                visibilityEditLocationTypeModal &&
                <EditLocationTypeModal
                  visibility={visibilityEditLocationTypeModal}
                  onHide={() => {
                    if (editLocationTypeModelBase === 'VIEW') {
                      setLocationTypeDetailsForView(locationTypeDetailsForEdit);
                      setVisibilityViewLocationTypeModal(true);
                    }
                    setVisibilityEditLocationTypeModal(false)
                    setLocationTypeDetailsForEdit({});
                  }}
                  onCancel={() => {
                    if (editLocationTypeModelBase === 'VIEW') {
                      setLocationTypeDetailsForView(locationTypeDetailsForEdit);
                      setVisibilityViewLocationTypeModal(true);
                    }
                    setVisibilityEditLocationTypeModal(false)
                    setLocationTypeDetailsForEdit({});
                  }}
                  onSave={() => {
                    dispatch(getLocationTypesList(1, PageSize));
                    setVisibilityEditLocationTypeModal(false)
                  }}
                  onDelete={() => {
                    setLocationTypeDetailsForDelete(locationTypeDetailsForEdit);
                    setLocationTypeDetailsForEdit({});
                    setDeleteLocationTypeModelBase('EDIT');
                    setVisibilityEditLocationTypeModal(false);
                    setVisibilityDeleteLocationTypeModal(true);
                  }}
                  locationTypeDetails={locationTypeDetailsForEdit}
                />
              }
              {
                visibilityViewLocationTypeModal &&
                <ViewLocationTypeModel
                  visibility={visibilityViewLocationTypeModal}
                  onHide={() => {
                    setVisibilityViewLocationTypeModal(false);
                    setLocationTypeDetailsForView({});
                  }}
                  onCancel={() => {
                    setVisibilityViewLocationTypeModal(false);
                    setLocationTypeDetailsForView({});
                  }}
                  onEdit={() => {
                    setEditLocationTypeModelBase('VIEW');
                    setLocationTypeDetailsForEdit(locationTypeDetailsForView);
                    setVisibilityEditLocationTypeModal(true);
                    setLocationTypeDetailsForView({});
                    setVisibilityViewLocationTypeModal(false);
                  }}
                  onDelete={() => {
                    setDeleteLocationTypeModelBase('VIEW');
                    setLocationTypeDetailsForDelete(locationTypeDetailsForView);
                    setVisibilityDeleteLocationTypeModal(true);
                    setLocationTypeDetailsForView({});
                    setVisibilityViewLocationTypeModal(false);
                  }}
                  locationTypeDetails={locationTypeDetailsForView}
                />
              }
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
                      <Form.Control type="search" placeholder="Search" onChange={(e) => handleSearch(e.target.value)} />
                    </Form.Group>
                    <div className="filter-box">
                      <Button
                        variant=""
                        className="btn btn-filter"
                        onClick={() => setVisibilityFilterModel(!visibilityFilterModel)}
                      >
                        <HiFilter /> Filter
                      </Button>
                      {
                        visibilityFilterModel &&
                        <FilterLocationTypeModel
                          visibility={visibilityFilterModel}
                          onCancel={() => { setVisibilityFilterModel(false) }}
                          onApply={applyFilter}
                        />
                      }
                    </div>
                  </div>
                  <div className="table-top-right">
                    {visibilityDeleteButton ? (
                      <div className="delete-items">
                        <div>
                          <span>{CheckboxListCount}</span> Selected
                        </div>
                        <Button
                          className="btn-delete"
                          variant=""
                          onClick={() => {
                            setVisibilityDeleteAllLocationTypeModal(true);
                            setLocationTypeDetailsForDeleteAll(selectedLocationTypeList)
                          }}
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
                            onClick={() => setVisibilityAddLocationTypeModal(true)}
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
                            onChange={(e) => setSelectAllLocationType(e.target.checked)}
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
                              <tr key={data.id}>
                                <td>
                                  <Form.Check
                                    className="table-check-box"
                                    aria-label="option 1"
                                    onChange={(e) => {
                                      setSelectedLocationTypeList({ ...selectedLocationTypeList, [data.id]: e.target.checked })
                                    }}
                                    checked={selectedLocationTypeList[data.id]}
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
                                            onClick={() => { setVisibilityViewLocationTypeModal(true); setLocationTypeDetailsForView(data) }}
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
                                            onClick={() => {
                                              setLocationTypeDetailsForEdit(data);
                                              setVisibilityEditLocationTypeModal(true);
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
                                              setVisibilityDeleteLocationTypeModal(true);
                                              setLocationTypeDetailsForDelete(data);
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
                          <td colSpan="7">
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
        {
          visibilityDeleteLocationTypeModal &&
          <DeleteLocationTypeModel
            visibility={visibilityDeleteLocationTypeModal}
            onHide={() => {
              if (deleteLocationTypeModelBase === 'EDIT') {
                setLocationTypeDetailsForEdit(locationTypeDetailsForDelete);
                setVisibilityEditLocationTypeModal(true);
              } else if (deleteLocationTypeModelBase === 'VIEW') {
                setLocationTypeDetailsForView(locationTypeDetailsForDelete);
                setVisibilityViewLocationTypeModal(true);
              }
              setDeleteLocationTypeModelBase('');
              setLocationTypeDetailsForDelete({});
              setVisibilityDeleteLocationTypeModal(false);
            }}
            onCancel={() => {
              if (deleteLocationTypeModelBase === 'EDIT') {
                setLocationTypeDetailsForEdit(locationTypeDetailsForDelete);
                setVisibilityEditLocationTypeModal(true);
              } else if (deleteLocationTypeModelBase === 'VIEW') {
                setLocationTypeDetailsForView(locationTypeDetailsForDelete);
                setVisibilityViewLocationTypeModal(true);
              }
              setDeleteLocationTypeModelBase('');
              setLocationTypeDetailsForDelete({});
              setVisibilityDeleteLocationTypeModal(false)
            }}
            onDelete={() => {
              setVisibilityDeleteLocationTypeModal(false);
              dispatch(getLocationTypesList(1, PageSize));
              dispatch(setInitialVal());
              setSelectAllLocationType(false);
            }}
            locationTypeDetails={locationTypeDetailsForDelete}
          />
        }

        {
          visibilityDeleteAllLocationTypeModal &&
          <DeleteAllLocationTypeModel
            visibility={visibilityDeleteAllLocationTypeModal}
            onHide={() => setVisibilityDeleteAllLocationTypeModal(false)}
            onCancel={() => setVisibilityDeleteAllLocationTypeModal(false)}
            onDelete={() => {
              setVisibilityDeleteAllLocationTypeModal(false);
              dispatch(getLocationTypesList(1, PageSize));
              dispatch(setInitialVal());
              setSelectAllLocationType(false);
              setVisibilityDeleteButton(false);
            }}
            selectLocationTypes={selectedLocationTypeList}
          />
        }
      </div>
    </LayoutContainer>
  );
}

export default LocationTypes;
