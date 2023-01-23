import React, { useEffect, useState } from "react";
import {
  Col,
  Row,
  Form,
  Container,
  Button,
  Nav,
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
  const dispatch = useDispatch();
  const browserLocation = useLocation();

  const {
    suceessDeleteLocationType,
    allLocationType,
    successSelectedDeleteLocationType,
    successAddLocationType,
    createdByLocationTypeList
  } = useSelector((state) => state.locationReducer);

  const { total = 0, page = 1 } = allLocationType;

  const [currentPage, setCurrentPage] = useState(1);
  const [queryString, setQueryString] = useState("")
  const [searchString, setSearchString] = useState("")
  const [paginationMode, setPaginationMode] = useState("")
  const debouncedSearch = useDebounce(searchString, 600)


  const { allCustomer } = useSelector((state) => state.userReducer);

  const [selectAllLocationType, setSelectAllLocationType] = useState(false);
  const [selectedLocationTypeList, setSelectedLocationTypeList] = useState({});
  const [selectedLocationTypeCount, setSelectedLocationTypeCount] = useState(0);

  const [visibilityFilterModel, setVisibilityFilterModel] = useState(false);
  const [filteredCustomers, setFilteredCustomers] = useState([]);
  const [filteredCreatedBy, setFilteredCreatedBy] = useState("");
  const [filteredAttribute, setFilteredAttribute] = useState("");

  const [visibilityAddLocationModel, setVisibilityAddLocationModel] = useState(false);
  const [visibilityLocationGroupModal, setVisibilityLocationGroupModal] = useState(false);

  const [visibilityAddLocationTypeModal, setVisibilityAddLocationTypeModal] = useState(false);
  const [addLocationTypeModelBase, setAddLocationTypeModelBase] = useState("");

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
    setSelectedLocationTypeCount(0);
    setSelectedLocationTypeList(selectedItem);
    if (selectAllLocationType) {
      setSelectedLocationTypeCount(PageSize);
    }
  }, [selectAllLocationType]);

  useEffect(() => {
    setVisibilityDeleteButton(Boolean(selectedLocationTypeCount));
  }, [selectedLocationTypeCount]);


  useEffect(() => {
    if (successAddLocationType?.id) {
      toast.success("Location Type Added Successfully.");
      dispatch(getLocationTypesList(1, PageSize));
      dispatch(setInitialVal());
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successAddLocationType]);

  const handleSearch = (search) => {
    let value = search.toLowerCase();
    setSearchString(value)
  }

  useEffect(() => {
    dispatch(getLocationTypesList(1, PageSize, "", debouncedSearch));
  }, [debouncedSearch])

  const handlePageChange = (page) => {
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

  const applyFilter = () => {
    const selectedCustomersIds = filteredCustomers && filteredCustomers?.map(data => data.id);
    let queryString = "";
    if (filteredCreatedBy !== "") {
      queryString += '&created_by=' + filteredCreatedBy;
    }
    if (filteredAttribute !== "") {
      queryString += '&attribute=' + filteredAttribute;
    }
    if (filteredCustomers.length > 0) {
      queryString += '&customer=' + selectedCustomersIds.join(",");
    }

    setQueryString(queryString)
    dispatch(getLocationTypesList(1, PageSize, queryString));
    setVisibilityFilterModel(false)
  };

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
                  onHide={() => {
                    if (addLocationTypeModelBase === 'ADD_LOCATION') {
                      setVisibilityAddLocationModel(true);
                    }
                    setVisibilityAddLocationTypeModal(false);
                  }}
                  onCancel={() => {
                    if (addLocationTypeModelBase === 'ADD_LOCATION') {
                      setVisibilityAddLocationModel(true);
                    }
                    setVisibilityAddLocationTypeModal(false)
                  }}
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
                      setEditLocationTypeModelBase('');
                    }
                    setVisibilityEditLocationTypeModal(false)
                    setLocationTypeDetailsForEdit({});
                  }}
                  onCancel={() => {
                    if (editLocationTypeModelBase === 'VIEW') {
                      setLocationTypeDetailsForView(locationTypeDetailsForEdit);
                      setVisibilityViewLocationTypeModal(true);
                      setEditLocationTypeModelBase('');
                    }
                    setVisibilityEditLocationTypeModal(false)
                    setLocationTypeDetailsForEdit({});
                  }}
                  onSave={() => {
                    dispatch(getLocationTypesList(1, PageSize));
                    setVisibilityEditLocationTypeModal(false);
                    setEditLocationTypeModelBase('');
                    dispatch(setInitialVal());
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
                          selectedCustomers={filteredCustomers}
                          selectedCreatedBy={filteredCreatedBy}
                          selectedAttribute={filteredAttribute}
                          onCustomerSelect={setFilteredCustomers}
                          onCreatedBySelect={setFilteredCreatedBy}
                          onAttributeSelect={setFilteredAttribute}
                        />
                      }
                    </div>
                  </div>
                  <div className="table-top-right">
                    {visibilityDeleteButton ? (
                      <div className="delete-items">
                        <div>
                          <span>{selectedLocationTypeCount}</span> Selected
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
                        {
                          CheckIsItAccessible("add", "location_group") &&
                          <CustomizedButton
                            onClick={() => {
                              setVisibilityFilterModel(false);
                              setVisibilityLocationGroupModal(true);
                            }}
                            icon={addIconColor}
                            name="Add Group Type"
                          />
                        }

                        {
                          CheckIsItAccessible("add", "location") &&
                          <CustomizedButton
                            icon={addIconColor}
                            name="Add Location"
                            onClick={() => {
                              setVisibilityFilterModel(false);
                              setVisibilityAddLocationModel(true);
                            }}
                          />
                        }
                        {CheckIsItAccessible("add", "location_type") ? (
                          <CustomizedButton
                            icon={addIconColor}
                            name="Add Location Type"
                            className="btn btn-fill"
                            onClick={() => setVisibilityAddLocationTypeModal(true)}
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
                                      if (e.target.checked) {
                                        setSelectedLocationTypeCount(selectedLocationTypeCount + 1);
                                      } else {
                                        setSelectedLocationTypeCount(selectedLocationTypeCount - 1);
                                      }
                                      setSelectedLocationTypeList({ ...selectedLocationTypeList, [data.id]: e.target.checked });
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
                          handlePageChange(page)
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
            {
              visibilityLocationGroupModal &&
              <AddGroup
                show={visibilityLocationGroupModal}
                handleClose={setVisibilityLocationGroupModal}
              />
            }

            {
              visibilityAddLocationModel &&
              <AddLocation
                show={visibilityAddLocationModel}
                handleClose={() => setVisibilityAddLocationModel(false)}
                handleAddType={() => {
                  setAddLocationTypeModelBase('ADD_LOCATION');
                  setVisibilityAddLocationModel(false);
                  setVisibilityAddLocationTypeModal(true);
                }}
              />
            }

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
