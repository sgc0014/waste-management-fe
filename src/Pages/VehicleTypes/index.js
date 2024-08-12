import { useEffect, useState } from "react";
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
import { useDispatch, useSelector } from "react-redux";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { AddGroup, AddLocation, CustomizedButton } from "../../Components";
import Header from "../../Components/Header";
import useDebounce from "../../Components/useDebounce/useDebounce.js";
import LayoutContainer from "../../Containers/LayoutContainer";
import "../../Css/LocationTypes.css";
import CustomPagination from "../../CustomPagination";
import { CheckIsItAccessible } from "../../Helper.js";
import {
  getAllVehicleManufacturer,
  getAllVehicleTypes,
  setInitialVal,
} from "../../Redux/Action/fleetTypeAction";
import addIconColor from "../../assets/images/add-iconColor.svg";
import {
  getLanguageBasedAlignmentTable,
} from "../../helpers/common";
import AddLocationTypeModal from "./AddLocationTypeModal";
import DeleteAllLocationTypeModel from "./DeleteAllLocationModel";
import DeleteLocationTypeModel from "./DeleteLocationModel";
import EditLocationTypeModal from "./EditLocationTypeModal";
import FilterLocationTypeModel from "./FilterLocationTypeModel";
import ViewLocationTypeModel from "./ViewLocationTypeModel";
import moment from "moment";
import ListTab from "@/Components/ListTab";
import { useTranslation } from "react-i18next";

let PageSize = 10;
function LocationTypes() {
  const dispatch = useDispatch();
  const {t:translate} = useTranslation()

  const { allLocationType, successAddLocationType, successAddLocation } =
    useSelector((state) => state.locationReducer);
  const { allVehicleType } = useSelector((state) => state.fleetTypeReducer);
  const { AuthData, userProfile } = useSelector((state) => state.authReducer);

  const { total = 0, page = 1 } = allLocationType;

  const [currentPage, setCurrentPage] = useState(1);
  const [queryString, setQueryString] = useState("");
  const [searchString, setSearchString] = useState("");
  const debouncedSearch = useDebounce(searchString, 600);

  const [selectAllLocationType, setSelectAllLocationType] = useState(false);
  const [selectedLocationTypeList, setSelectedLocationTypeList] = useState({});
  const [selectedLocationTypeCount, setSelectedLocationTypeCount] = useState(0);

  const [visibilityFilterModel, setVisibilityFilterModel] = useState(false);
  const [filteredCustomers, setFilteredCustomers] = useState([]);
  const [filteredCreatedBy, setFilteredCreatedBy] = useState("");
  const [filteredAttribute, setFilteredAttribute] = useState("");

  const [visibilityAddLocationModel, setVisibilityAddLocationModel] =
    useState(false);
  const [visibilityLocationGroupModal, setVisibilityLocationGroupModal] =
    useState(false);

  const [visibilityAddLocationTypeModal, setVisibilityAddLocationTypeModal] =
    useState(false);
  const [addLocationTypeModelBase, setAddLocationTypeModelBase] = useState("");

  const [visibilityEditLocationTypeModal, setVisibilityEditLocationTypeModal] =
    useState(false);
  const [locationTypeDetailsForEdit, setLocationTypeDetailsForEdit] = useState(
    {}
  );
  const [editLocationTypeModelBase, setEditLocationTypeModelBase] =
    useState("");

  const [visibilityViewLocationTypeModal, setVisibilityViewLocationTypeModal] =
    useState(false);
  const [locationTypeDetailsForView, setLocationTypeDetailsForView] = useState(
    {}
  );

  const [
    visibilityDeleteLocationTypeModal,
    setVisibilityDeleteLocationTypeModal,
  ] = useState(false);
  const [locationTypeDetailsForDelete, setLocationTypeDetailsForDelete] =
    useState({});
  const [deleteLocationTypeModelBase, setDeleteLocationTypeModelBase] =
    useState("");

  const [
    visibilityDeleteAllLocationTypeModal,
    setVisibilityDeleteAllLocationTypeModal,
  ] = useState(false);
  const [visibilityEditLocationModel, setVisibilityEditLocationModel] =
    useState(false);
  const [visibilityAddLocationTypeModel, setVisibilityAddLocationTypeModel] =
    useState(false);
  const [AddLocationBtnType, setAddLocationBtnType] = useState("");
  const [typeModalStatus, setTypeModalStatus] = useState(false);
  const [visibilityDeleteButton, setVisibilityDeleteButton] = useState(false);
  const isExpired = !!(localStorage.getItem("is_expired") === "true");
  const [active, setActive] = useState('all');


  useEffect(() => {
    const selectedItem = {};
    allVehicleType?.results?.forEach((locationTypeDetails) => {
      if (locationTypeDetails.disable_action === false) {
        selectedItem[locationTypeDetails.id] = selectAllLocationType;
      }
    });
  
    setSelectedLocationTypeCount(0);
    setSelectedLocationTypeList(selectedItem);
  }, [selectAllLocationType]);

  useEffect(() => {
    dispatch(getAllVehicleManufacturer());
  }, []);

  useEffect(() => {
    let count = 0;
    for (const key in selectedLocationTypeList) {
      const element = selectedLocationTypeList[key];
      if (element) {
        count++;
      }
    }
    setSelectedLocationTypeCount(count);
  }, [selectedLocationTypeList]);

  useEffect(() => {
    if (successAddLocation.status === 201) {
      toast.success("Location_Added_Sucessfully.");
      if (!(AddLocationBtnType === "save&add")) {
        setVisibilityAddLocationModel(false);
      }
      // dispatch(setInitialVal());
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successAddLocation]);

  useEffect(() => {
    setVisibilityDeleteButton(Boolean(selectedLocationTypeCount));
  }, [selectedLocationTypeCount]);

  useEffect(() => {
    dispatch(getAllVehicleTypes(currentPage, PageSize, queryString, debouncedSearch, active));
    setSelectedLocationTypeList({});
  }, [debouncedSearch,active]);

  const handleSearch = (search) => {
    let value = search.toLowerCase();
    setSearchString(value);
  };

  const applyFilter = () => {
    const selectedCustomersIds =
      filteredCustomers && filteredCustomers?.map((data) => data.id);

    let queryString = "";
    if (filteredCreatedBy !== "") {
      queryString += "&created_by=" + filteredCreatedBy;
    }
    if (filteredAttribute !== "") {
      queryString += "&attribute=" + filteredAttribute;
    }
    if (filteredCustomers.length > 0) {
      queryString += "&customer=" + selectedCustomersIds.join(",");
    }

    setQueryString(queryString);
    dispatch(getAllVehicleTypes(currentPage, PageSize, queryString, searchString, active));
    setVisibilityFilterModel(false);
    setSelectedLocationTypeList({});
  };

  function handleCreateNewLocationTypeShow(type) {
    setAddLocationTypeModelBase(type);
    if (type === "EDIT_LOCATION") {
      setVisibilityEditLocationModel(false);
    }
    if (type === "ADD_LOCATION") {
      setVisibilityAddLocationModel(false);
    }
    setVisibilityAddLocationTypeModel(true);
  }

  const handlePageChange = (page) => {
    if (page !== currentPage) {
      setCurrentPage(page);
      dispatch(getAllVehicleTypes(page, PageSize, queryString, searchString, active));
      setSelectedLocationTypeList({});
    }
  };

  const roles = ["admin", "serviceProvider", "serviceProviderAdmin"];

  return (
    <LayoutContainer>
      <div className="dashboard-view">
        <Container fluid>
          <Row>
            <Col lg={12}>
              <Header />
            </Col>
            <Col lg={12}>
              {visibilityAddLocationTypeModal && (
                <AddLocationTypeModal
                  visibility={visibilityAddLocationTypeModal}
                  onHide={() => {
                    if (addLocationTypeModelBase === "ADD_LOCATION") {
                      setVisibilityAddLocationModel(true);
                    }
                    setVisibilityAddLocationTypeModal(false);
                    setAddLocationTypeModelBase("");
                  }}
                  onCancel={() => {
                    if (addLocationTypeModelBase === "ADD_LOCATION") {
                      setVisibilityAddLocationModel(true);
                    }
                    setVisibilityAddLocationTypeModal(false);
                    setAddLocationTypeModelBase("");
                  }}
                  onSave={() => {
                    setVisibilityAddLocationTypeModal(false);
                    setAddLocationTypeModelBase("");
                    setCurrentPage(1);
                    dispatch(getAllVehicleTypes(currentPage, PageSize,null,null, active));
                    setSelectedLocationTypeList({});
                  }}
                />
              )}
              {visibilityEditLocationTypeModal && (
                <EditLocationTypeModal
                  visibility={visibilityEditLocationTypeModal}
                  onHide={() => {
                    if (editLocationTypeModelBase === "VIEW") {
                      setLocationTypeDetailsForView(locationTypeDetailsForEdit);
                      setVisibilityViewLocationTypeModal(false);
                    }
                    setVisibilityEditLocationTypeModal(false);
                    setLocationTypeDetailsForEdit({});
                    setEditLocationTypeModelBase("");
                  }}
                  onCancel={() => {
                    if (editLocationTypeModelBase === "VIEW") {
                      setLocationTypeDetailsForView(locationTypeDetailsForEdit);
                      setVisibilityViewLocationTypeModal(true);
                    }
                    setVisibilityEditLocationTypeModal(false);
                    setLocationTypeDetailsForEdit({});
                    setEditLocationTypeModelBase("");
                  }}
                  onSave={() => {
                    dispatch(getAllVehicleTypes(currentPage, PageSize,null,null, active));
                    setVisibilityEditLocationTypeModal(false);
                    setSelectedLocationTypeList({});
                    // dispatch(setInitialVal());
                    setEditLocationTypeModelBase("");
                  }}
                  onDelete={() => {
                    setLocationTypeDetailsForDelete(locationTypeDetailsForEdit);
                    setDeleteLocationTypeModelBase("EDIT");
                    setVisibilityEditLocationTypeModal(false);
                    setVisibilityDeleteLocationTypeModal(true);
                    setEditLocationTypeModelBase("");
                    setLocationTypeDetailsForEdit({});
                  }}
                  locationTypeDetails={locationTypeDetailsForEdit}
                />
              )}
              {visibilityViewLocationTypeModal && (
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
                    setEditLocationTypeModelBase("VIEW");
                    setLocationTypeDetailsForEdit(locationTypeDetailsForView);
                    setVisibilityEditLocationTypeModal(true);
                    setVisibilityViewLocationTypeModal(false);
                    setLocationTypeDetailsForView({});
                  }}
                  onDelete={() => {
                    setDeleteLocationTypeModelBase("VIEW");
                    setLocationTypeDetailsForDelete(locationTypeDetailsForView);
                    setVisibilityDeleteLocationTypeModal(true);
                    setVisibilityViewLocationTypeModal(false);
                    setLocationTypeDetailsForView({});
                  }}
                  locationTypeDetails={locationTypeDetailsForView}
                />
              )}
            </Col>
          </Row>

          <Row>
            <Col lg={12}>
            <ListTab
                tabs={[
                  { title: "All Vehicle Types", value: "all" },
                  { title: "My Vehicle Types", value: "user" },
                  { title: "Shared Vehicle Types", value: "shared" },
                ]}
                active={active}
                setActive={setActive}
              />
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
                        onClick={() =>
                          setVisibilityFilterModel(!visibilityFilterModel)
                        }
                      >
                        <HiFilter /> {translate("Filter")}
                      </Button>
                      {visibilityFilterModel && (
                        <FilterLocationTypeModel
                          visibility={visibilityFilterModel}
                          onCancel={() => {
                            setVisibilityFilterModel(false);
                          }}
                          onApply={applyFilter}
                          selectedCustomers={filteredCustomers}
                          selectedCreatedBy={filteredCreatedBy}
                          selectedAttribute={filteredAttribute}
                          onCustomerSelect={setFilteredCustomers}
                          onCreatedBySelect={setFilteredCreatedBy}
                          onAttributeSelect={setFilteredAttribute}
                        />
                      )}
                    </div>
                  </div>
                  <div className="table-top-right">
                    {visibilityDeleteButton ? (
                      <div className="delete-items">
                        <div>
                          <span>{selectedLocationTypeCount}</span>{" "}
                          {translate("Selected")}
                        </div>
                        <Button
                          className="btn-delete"
                          variant=""
                          onClick={() => {
                            setVisibilityDeleteAllLocationTypeModal(true);
                          }}
                        >
                          {translate("delete_selected")}
                        </Button>
                      </div>
                    ) : (
                      <>
                        {!isExpired &&
                          CheckIsItAccessible("add", "vehicletype") &&
                           (
                            <CustomizedButton
                              icon={addIconColor}
                              name={translate("Add Vehicle Type")}
                              className="btn btn-fill"
                              onClick={() =>
                                setVisibilityAddLocationTypeModal(true)
                              }
                            />
                          )}
                      </>
                    )}
                  </div>
                </div>
                <div className="dashboard-table location-type">
                  <Table responsive>
                    <thead>
                      <tr>
                        <th style={getLanguageBasedAlignmentTable()}>
                          <Form.Check
                            className="table-check-box"
                            aria-label="option 1"
                            onChange={(e) =>
                              setSelectAllLocationType(e.target.checked)
                            }
                          />
                        </th>
                        <th style={getLanguageBasedAlignmentTable()}>
                          {translate("Vehicle Type Name")}
                        </th>
                        <th style={getLanguageBasedAlignmentTable()}>
                          {translate("Disposal Type")}
                        </th>
                        <th style={getLanguageBasedAlignmentTable()}>
                          {translate("Truck Min weight")}
                        </th>
                        <th style={getLanguageBasedAlignmentTable()}>
                          {translate("Truck Max weight")}
                        </th>
                        <th style={getLanguageBasedAlignmentTable()}>
                          {translate("Last Update")}
                        </th>
                        <th style={getLanguageBasedAlignmentTable()}>
                          {translate("Actions")}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {allVehicleType?.results &&
                      allVehicleType?.results.length > 0 ? (
                        allVehicleType?.results.map((data, index) => {
                          return (
                            <>
                              <tr key={data.id}>
                                <td style={getLanguageBasedAlignmentTable()}>
                                  {/* {data.disable_action === false && ( */}
{data?.disable_action === false &&  
data?.is_shared === false &&                                    <Form.Check
                                    className="table-check-box"
                                    aria-label="option 1"
                                    onChange={(e) => {
                                      if (e.target.checked) {
                                        setSelectedLocationTypeCount(
                                          selectedLocationTypeCount + 1
                                        );
                                      } else {
                                        setSelectedLocationTypeCount(
                                          selectedLocationTypeCount - 1
                                        );
                                      }
                                      setSelectedLocationTypeList({
                                        ...selectedLocationTypeList,
                                        [data.id]: e.target.checked,
                                      });
                                    }}
                                    checked={selectedLocationTypeList[data.id]}
                                  />}
                                  {/* )} */}
                                </td>
                                <td style={getLanguageBasedAlignmentTable()}>
                                  {data.name}
                                </td>
                                <td style={getLanguageBasedAlignmentTable()}>
                                  {data.disposal_type
                                    ? data.disposal_type
                                        ?.map((d) => d?.name)
                                        .join(", ")
                                    : "-"}
                                </td>
                                <td style={getLanguageBasedAlignmentTable()}>
                                  <p className="description-data">
                                    {data.truck_min_weight}
                                  </p>
                                </td>
                                <td style={getLanguageBasedAlignmentTable()}>
                                  <p className="description-data">
                                    {data.truck_max_weight}
                                  </p>
                                </td>
                                <td style={getLanguageBasedAlignmentTable()}>
                                  <p className="date-data">
                                    {moment(data.created_at).format(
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
                                      {translate("Action")}
                                    </Dropdown.Toggle>
                                    <Dropdown.Menu>
                                      <Dropdown.Item
                                        href="#"
                                        onClick={() => {
                                          setVisibilityViewLocationTypeModal(
                                            true
                                          );
                                          setLocationTypeDetailsForView(data);
                                        }}
                                      >
                                        {translate("View")}
                                      </Dropdown.Item>

                                   {  CheckIsItAccessible(
                                          "edit",
                                          "vehicletype"
                                        )  && data?.disable_action === false && 
                                        data?.is_shared === false &&      <Dropdown.Item
                                        href="#"
                                        onClick={() => {
                                          setLocationTypeDetailsForEdit(data);
                                          setVisibilityEditLocationTypeModal(
                                            true
                                          );
                                        }}
                                      >
                                        {translate("Edit")}
                                      </Dropdown.Item>}
                                      {data?.disable_action === false &&
                                      data?.is_shared === false &&    ( (
                                        CheckIsItAccessible(
                                          "delete",
                                          "vehicletype"
                                        )) ||
                                      (AuthData?.role === "customer" &&
                                        AuthData?.user_id ===
                                          data?.created_by?.id &&
                                        CheckIsItAccessible(
                                          "delete",
                                          "vehicletype"
                                        ))) ? (
                                        <Dropdown.Item
                                          href="#"
                                          onClick={() => {
                                            setVisibilityDeleteLocationTypeModal(
                                              true
                                            );
                                            setLocationTypeDetailsForDelete(
                                              data
                                            );
                                          }}
                                        >
                                          {translate("Delete")}
                                        </Dropdown.Item>
                                      ) : (
                                        ""
                                      )}
                                    </Dropdown.Menu>
                                  </Dropdown>
                                </td>
                              </tr>
                            </>
                          );
                        })
                      ) : (
                        <tr>
                          <td colSpan="7">
                            <div className="no-record-found">
                              <p>{translate("no_record_found")}</p>
                            </div>
                          </td>
                        </tr>
                      )}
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
          <Row>
            <Col lg={12}>
              <div className="footer">
                <div className="footer-left">
                  <p>
                    {translate("Created_by")}{" "}
                    <button>{translate("Projaix")}</button>{" "}
                  </p>
                </div>
                <div className="footer-right">
                  <Nav.Link>{translate("About")}</Nav.Link>
                  <Nav.Link>{translate("Support")}</Nav.Link>
                  <Nav.Link>{translate("Purchase")}</Nav.Link>
                </div>
              </div>
            </Col>
          </Row>
          <ToastContainer />
          <Col lg={12}>
            {visibilityLocationGroupModal && (
              <AddGroup
                show={visibilityLocationGroupModal}
                handleClose={setVisibilityLocationGroupModal}
              />
            )}

            {visibilityAddLocationModel && (
              <AddLocation
                visibility={visibilityAddLocationModel}
                onHide={() => setVisibilityAddLocationModel(false)}
                createNewType={handleCreateNewLocationTypeShow}
                onCancel={() => setVisibilityAddLocationModel(false)}
                setAddLocationBtnType={setAddLocationBtnType}
              />
            )}
          </Col>
          <Col lg={12}>
            {visibilityAddLocationTypeModel && (
              <AddLocationTypeModal
                visibility={visibilityAddLocationTypeModel}
                onHide={() => {
                  if (addLocationTypeModelBase === "ADD_LOCATION") {
                    setVisibilityAddLocationModel(true);
                  }
                  setVisibilityAddLocationTypeModel(false);
                  setAddLocationTypeModelBase("");
                }}
                onCancel={() => {
                  if (addLocationTypeModelBase === "ADD_LOCATION") {
                    setVisibilityAddLocationModel(true);
                  }
                  setVisibilityAddLocationTypeModel(false);
                  setAddLocationTypeModelBase("");
                }}
                onSave={() => {
                  setVisibilityAddLocationTypeModel(false);
                  setAddLocationTypeModelBase("");
                }}
              />
            )}
          </Col>
          {/* Add Group Model */}
        </Container>
      </div>
      <div className="table-models">
        {visibilityDeleteLocationTypeModal && (
          <DeleteLocationTypeModel
            visibility={visibilityDeleteLocationTypeModal}
            onHide={() => {
              if (deleteLocationTypeModelBase === "EDIT") {
                setLocationTypeDetailsForEdit(locationTypeDetailsForDelete);
                setVisibilityEditLocationTypeModal(true);
              } else if (deleteLocationTypeModelBase === "VIEW") {
                setLocationTypeDetailsForView(locationTypeDetailsForDelete);
                setVisibilityViewLocationTypeModal(true);
              }
              setDeleteLocationTypeModelBase("");
              setLocationTypeDetailsForDelete({});
              setVisibilityDeleteLocationTypeModal(false);
            }}
            onCancel={() => {
              if (deleteLocationTypeModelBase === "EDIT") {
                setLocationTypeDetailsForEdit(locationTypeDetailsForDelete);
                setVisibilityEditLocationTypeModal(true);
              } else if (deleteLocationTypeModelBase === "VIEW") {
                setLocationTypeDetailsForView(locationTypeDetailsForDelete);
                setVisibilityViewLocationTypeModal(true);
              }
              setDeleteLocationTypeModelBase("");
              setLocationTypeDetailsForDelete({});
              setVisibilityDeleteLocationTypeModal(false);
            }}
            onDelete={() => {
              setVisibilityDeleteLocationTypeModal(false);
              dispatch(getAllVehicleTypes(currentPage, PageSize,null,null, active));
              setSelectedLocationTypeList({});
              dispatch(setInitialVal());
              setSelectAllLocationType(false);
            }}
            locationTypeDetails={locationTypeDetailsForDelete}
          />
        )}

        {visibilityDeleteAllLocationTypeModal && (
          <DeleteAllLocationTypeModel
            visibility={visibilityDeleteAllLocationTypeModal}
            onHide={() => setVisibilityDeleteAllLocationTypeModal(false)}
            onCancel={() => setVisibilityDeleteAllLocationTypeModal(false)}
            onDelete={() => {
              setVisibilityDeleteAllLocationTypeModal(false);
              dispatch(getAllVehicleTypes(currentPage, PageSize,null,null, active));
              setSelectedLocationTypeList({});
              setSelectAllLocationType(false);
              setVisibilityDeleteButton(false);
            }}
            selectLocationTypes={selectedLocationTypeList}
          />
        )}
      </div>
    </LayoutContainer>
  );
}

export default LocationTypes;
