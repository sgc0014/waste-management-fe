import React, { useEffect, useLayoutEffect, useState } from "react";
import { Col, Row, Form, Container, Button, Modal } from "react-bootstrap";
import { getAllCustomers } from "../../Redux/Action/userAction.js";
import { BiSearch } from "react-icons/bi";
import Header from "../../Components/Header";

import "../../Css/create.css";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer, toast } from "react-toastify";
import { CheckIsItAccessible } from "../../Helper.js";
import csvUpload from "../../assets/images/csv-upload.svg";
import {
  getZoneTypesList,
  getZoneList,
  saveZone,
  setInitialVal,
  deleteZone,
  getSingleZone,
  updateSingleZone,
  getAllCreatedByZone,
  deleteSelectedZone,
} from "../../Redux/Action/zoneAction.js";
import {
  getAllVehicles,
  getAllVehicleGroups,
  getAllVehicleByCustomer,
  getAllVehicleGroupByCustomer,
  getAllVehicleLimited,
} from "../../Redux/Action/fleetAction.js";
import { handleShowLoader } from "../../Redux/Action/contractAction.js";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import LayoutContainer from "../../Containers/LayoutContainer/index.js";
import useDebounce from "../../Components/useDebounce/useDebounce.js";
import { HiFilter } from "react-icons/hi";
import { Filter } from "./FilterZonesModal.js";
import { DeleteZonesModal } from "./DeleteZonesModal.js";
import { ZoneList } from "./ZoneList.js";
import { EditZone } from "./EditZone.js";
import { AddZoneModal } from "./AddZoneModal.js";
import { getZoneTypesListByCustomer } from "./../../Redux/Action/zoneAction";
import { CSVModule } from "../../Components/CSV/CSVModule.js";
import { CustomizedButton } from "../../Components/index.js";
import DeleteAllZoneModal from "./DeleteAllZoneModal.js";
import {
  getAllCitiesByCustomer,
  getAllCitiesWithLimitedData,
} from "@/Redux/Action/cityAction.js";
import ListTab from "@/Components/ListTab.js";
import { useTranslation } from "react-i18next";

const Zones = () => {
  const browserLocation = useLocation();
  const {
    allZoneType,
    allZone,
    SuccessAddZone,
    SuccessDeleteZone,
    singleZone,
    // SuccessUpdateZone,
    updateSingleZoneError,
    currentAction,
    createdByOfZoneList,
  } = useSelector((state) => state.zoneReducer);
  const { Vehicles, allVehicleGroup, allVehicle } = useSelector(
    (state) => state.fleetReducer
  );
  const authState = useSelector((state) => state.authReducer);

  const { total = 0, page = 1 } = allZone;
  const { showLoader } = useSelector((state) => state.contractReducer);
  const { allCustomer } = useSelector((state) => state.userReducer);
  const isLoading = showLoader;
  const dispatch = useDispatch();
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [ZoneEdit, setZoneEdit] = React.useState(false);
  const [EditId, setEditId] = React.useState("");
  const [DeleteId, setDeleteId] = React.useState("");
  const [ModelShow, setModalShow] = useState(false);
  const [Address, setAddress] = useState("");
  const [zoneTypesName, setZoneTypesName] = useState("");
  const [zoneType, setZoneType] = useState("");
  const [CurrentPageZone, setCurrentPageZone] = useState(1);
  const [EditZoneName, setEditZoneName] = useState("");
  const [EditZoneType, setEditZoneType] = useState("");
  const [EditZonePolygons, setEditZonePolygons] = useState([]);
  const [MapEditMode, setMapEditMode] = useState(false);
  const [showDeleteModal, setshowDeleteModal] = useState(false);
  const [UpdatedZone, setUpdatedZone] = useState(false);
  const [SelectedVehicles, setSelectedVehicles] = useState([]);
  const [MultipleVehicle, setMultipleVehicle] = useState([]);
  const [EditSelectedVehicle, setEditSelectedVehicle] = useState([]);
  const [feature, setFeature] = useState({ lat: -34.397, lng: 150.644 });
  const [PolygonFeature, setPolygonFeature] = useState([]);
  const [EditFeature, setEditFeature] = useState([]);
  const [EditPolygonFeature, setEditPolygonFeature] = useState([]);
  const [CustomersOptions, setCustomersOptions] = useState([]);
  const [Customers, setCustomers] = useState([]);
  const [EditCustomers, setEditCustomers] = useState([]);
  const [EditCities, setEditCities] = useState(null);
  const [VehicleGroupOptions, setVehicleGroupOptions] = useState([]);
  const [SelectedVehicleGroups, setSelectedVehicleGroups] = useState([]);
  const [editSelectedVehicleGroups, seteditSelectedVehicleGroups] = useState(
    []
  );
  const [paginationMode, setPaginationMode] = useState("");
  const [searchString, setSearchString] = useState("");
  const [queryString, setQueryString] = useState("");
  const [MarkerIcon, setMarkerIcon] = useState("");
  const [CreatedByFilter, setCreatedByFilter] = useState("");
  const [ZoneFilterModal, setZoneFilterModal] = useState(false);
  const [CustomersFilter, setCustomersFilter] = useState([]);
  const [ZoneTypeFilter, setZoneTypeFilter] = useState([]);
  const debouncedSearch = useDebounce(searchString, 600);
  const isExpired = !!(localStorage.getItem("is_expired") === "true");
  const [ShowMultipleDeleteModal, setShowMultipleDeleteModal] = useState(false);
  const [selectedZone, setSelectedZone] = useState([]);
  const [active, setActive] = useState('all');

  const saveModelHandleClose = () => setModalShow(false);
  const saveModelHandleShow = () => setModalShow(true);
  const handleDeleteModalClose = () => setshowDeleteModal(false);
  let PageSize = 10;
  const {t:translate} = useTranslation()

  const handleAddZones = () => {
    setAddress("");
    setFeature({ lat: -34.397, lng: 150.644 });
    setMarkerIcon("");
    setZoneTypesName("");
    setZoneType("");
    setPolygonFeature([]);
    if (SelectedVehicles && SelectedVehicles.length);
    setSelectedVehicles([]);
    if (SelectedVehicleGroups && SelectedVehicleGroups.length)
      setSelectedVehicleGroups([]);
    if (Customers && Customers.length) setCustomers([]);
    CheckIsItAccessible("assignCustomer", "customer") &&
      dispatch(getAllCustomers());
    dispatch(getZoneTypesList());
    handleShow();
  };

  useEffect(() => {
    if (allCustomer?.results?.length > 0) {
      let temp = [];
      allCustomer?.results?.forEach((data) => {
        temp.push({
          id: data.id,
          customer_name: data.customer_name,
        });
      });
      setCustomersOptions(temp);
    }
  }, [allCustomer]);

  const handledeleteZone = (deleteId) => {
    setDeleteId(deleteId);
    setshowDeleteModal(true);
  };

  const handleDeleteZoneFromModal = () => {
    dispatch(deleteZone(DeleteId));
  };

  useEffect(() => {
    if (SuccessDeleteZone === 204) {
      toast.success("Zone Deleted Successfully.");
      dispatch(getZoneList(CurrentPageZone, PageSize, "", "",null,active));
      dispatch(setInitialVal());
      setshowDeleteModal(false);
    }
  }, [SuccessDeleteZone,active]);

  const handleEditPolygonCoordinates = (val) => {
    setEditPolygonFeature(val);
  };

  const handleEditZone = (id) => {
    dispatch(handleShowLoader(true));
    setUpdatedZone(false);
    setZoneEdit(true);
    setEditId(id);
    dispatch(getZoneTypesList());
    dispatch(getSingleZone(id));
    CheckIsItAccessible("assignCustomer", "customer") &&
      dispatch(getAllCustomers());
  };

  useEffect(() => {
    if (Object.keys(singleZone).length) {
      setEditZoneName(singleZone.name);
      setEditZoneType(singleZone?.type?.id);
      setEditZonePolygons(singleZone?.polygons);
      setEditPolygonFeature(singleZone?.polygons?.polygon_latlng);
      setEditFeature(singleZone?.polygons?.marker_latlng);
      let tempCustomers = [];
      singleZone?.customer &&
        singleZone?.customer.forEach((customerdata) => {
          allCustomer?.results?.forEach((data) => {
            if (data.id === customerdata.id) {
              tempCustomers.push({
                id: data.id,
                name: data.customer_name,
              });
            }
          });
        });
      setEditCustomers(singleZone?.customer);
      setEditCities(singleZone?.link_city?[singleZone?.link_city]:[]);
      let tempVehicles = [];
      singleZone?.vehicles &&
        singleZone?.vehicles.forEach((customerdata) => {
          Vehicles?.forEach((data) => {
            if (data.id === customerdata) {
              tempVehicles.push(data);
            }
          });
        });
      setEditSelectedVehicle(tempVehicles);
      let tempVehicleGroups = [];
      singleZone?.vehicle_groups?.forEach((id) => {
        allVehicleGroup?.results?.forEach((data) => {
          if (data.id === id) {
            tempVehicleGroups.push({
              id: data.id,
              name: data.vehicle_group_name,
            });
          }
        });
      });
      seteditSelectedVehicleGroups(tempVehicleGroups);
      dispatch(handleShowLoader(false));
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [singleZone]);

  useEffect(() => {
    let tempVehicles = [];
    singleZone?.vehicles &&
      singleZone?.vehicles.forEach((customerdata) => {
        Vehicles.forEach((data) => {
          if (data.id === customerdata) {
            tempVehicles.push(data);
          }
        });
      });
    setEditSelectedVehicle(tempVehicles);
    let tempVehicleGroups = [];
    singleZone?.vehicle_groups?.forEach((id) => {
      allVehicleGroup?.results?.forEach((data) => {
        if (data.id === id) {
          tempVehicleGroups.push({
            id: data.id,
            name: data.vehicle_group_name,
          });
        }
      });
    });
    seteditSelectedVehicleGroups(tempVehicleGroups);
  }, [Vehicles, allVehicleGroup, singleZone]);

  const handleEditZoneClose = () => {
    setZoneEdit(false);
    setEditId("");
  };

  const handleEditMode = () => {
    setMapEditMode(true);
    setUpdatedZone(false);
  };

  const handleUpdateZone = () => {
    if (EditZoneName === "") {
      toast.error("Please enter zone name");
    }
    if (EditZoneType === "") {
      toast.error("Please select any zone type");
    }
    let cordinates_data = {
      polygon_latlng: EditPolygonFeature,
      marker_latlng: EditFeature,
    };
    let tempCustomers = [];

    EditCustomers &&
      EditCustomers?.forEach((data) => tempCustomers.push(data.id));

    if (
      CheckIsItAccessible("assignCustomer", "customer") &&
      tempCustomers.length === 0
    ) {
      toast.error("Please select customer");
      return false;
    }
    let tempVehicles = [];
    EditSelectedVehicle &&
      EditSelectedVehicle?.forEach((data) => tempVehicles.push(data.id));
    let tempVehicleGroups = [];
    editSelectedVehicleGroups &&
      editSelectedVehicleGroups?.forEach((data) =>
        tempVehicleGroups.push(data.id)
      );
      let finalCustomer =tempCustomers 

    const usersData = {
      polygons: cordinates_data,
      name: EditZoneName,
      type: EditZoneType,
      vehicles: tempVehicles,
      customer:  authState?.userProfile?.view_by_customer_id  ?  [...finalCustomer,authState?.userProfile?.view_by_customer_id ] :finalCustomer,
      vehicle_groups: tempVehicleGroups,
      link_city: EditCities ? EditCities.map((el) => el?.id)[0] : null,
    };
    dispatch(updateSingleZone(EditId, usersData));
  };

  useEffect(() => {
    if (currentAction === "UPDATE_SINGLE_ZONE_DETAIL") {
      setUpdatedZone(true);
      saveModelHandleClose();
      dispatch(getZoneList(CurrentPageZone, PageSize, "", "",null,active));
      // dispatch(setInitialVal());
      setMapEditMode(false);
      toast.success("Zone updated successfully.");
    }

    if (currentAction === "UPDATE_SINGLE_ZONE_DETAIL_ERROR") {
      saveModelHandleClose();
      let tempCustomers = [];
      singleZone?.customer &&
        singleZone?.customer.forEach((customerdata) => {
          allCustomer?.results?.forEach((data) => {
            if (data.id === customerdata.id) {
              tempCustomers.push({
                id: data.id,
                customer_name: data.customer_name,
              });
            }
          });
        });
      setEditCustomers(tempCustomers);
      if (typeof updateSingleZoneError.data.detail === "string") {
        toast.error(updateSingleZoneError.data.detail);
      } else toast.error("Something went wrong while updating zone details.");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentAction,active]);

  useEffect(() => {
    if (Vehicles.length > 0) {
      setMultipleVehicle(Vehicles);
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [Vehicles]);

  useEffect(() => {
    setMultipleVehicle(
      !!EditCustomers.length ? allVehicle?.results ?? [] : Vehicles
    );
  }, [Vehicles, EditCustomers, allVehicle]);

  useEffect(() => {
    let temp = [];
    allVehicleGroup?.results &&
      allVehicleGroup?.results?.forEach((data) => {
        temp.push({ id: data.id, name: data.vehicle_group_name });
      });
    setVehicleGroupOptions(temp);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allVehicleGroup]);

  useEffect(() => {
    dispatch(handleShowLoader(false));
    // setCurrentPageZone(page);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allZone]);

  const handleSearch = (search) => {
    let value = search.toLowerCase();
    setSearchString(value);
    setPaginationMode("search");
  };

  useEffect(() => {
    // dispatch(setInitialVal());
    dispatch(getZoneList(CurrentPageZone, PageSize, queryString, debouncedSearch,null,active));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [browserLocation, debouncedSearch,active]);

  const hanldePageChange = (page) => {
    dispatch(handleShowLoader(true));
    if (page !== CurrentPageZone) {
      setCurrentPageZone(page);
      dispatch(getZoneList(page, PageSize, queryString, searchString,null,active));
    }
  };

  const applyFilter = () => {
    setPaginationMode("filter");
    let tempCustomers = [];
    let tempZoneTypes = [];
    CustomersFilter &&
      CustomersFilter?.map((data) => tempCustomers.push(data.id));
    ZoneTypeFilter &&
      ZoneTypeFilter?.map((data) => tempZoneTypes.push(data.id));
    let queryString = "";
    if (CreatedByFilter !== "") {
      queryString += "&created_by=" + CreatedByFilter;
    }
    if (tempZoneTypes.length > 0) {
      queryString += "&zone_type=" + tempZoneTypes.join(",");
    }
    if (tempCustomers.length > 0) {
      queryString += "&customer=" + tempCustomers.join(",");
    }
    setQueryString(queryString);
    dispatch(getZoneList(CurrentPageZone, PageSize, queryString, searchString,null,active));
    setZoneFilterModal(false);
  };

  const handleZoneFilterModal = () => {
    if (!ZoneFilterModal) {
      setZoneFilterModal(true);
      CheckIsItAccessible("assignCustomer", "customer") &&
        dispatch(getAllCustomers());
      dispatch(getAllCreatedByZone());
      dispatch(getZoneTypesList());
    } else setZoneFilterModal(false);
  };

  useEffect(() => {
    if (Customers && Customers.length) {
      const customerIds = Customers.map((customer) => customer.id);
      dispatch(getAllVehicleByCustomer(customerIds));
      dispatch(getAllVehicleGroupByCustomer(customerIds));
      dispatch(getAllCitiesByCustomer(customerIds));
      dispatch(getZoneTypesListByCustomer(customerIds));

    }
  }, [Customers]);
  useEffect(() => {
    dispatch(getAllCitiesWithLimitedData());
  }, []);

  useEffect(() => {
    if (EditCustomers && EditCustomers.length) {
      const customerIds = EditCustomers.map((customer) => customer.id);
      dispatch(getAllVehicleByCustomer(customerIds));
      dispatch(getAllVehicleGroupByCustomer(customerIds));
      dispatch(getAllCitiesByCustomer(customerIds));
      dispatch(getZoneTypesListByCustomer(customerIds));

    }
  }, [EditCustomers]);

  useLayoutEffect(() => {
    if (!(Customers.length || EditCustomers.length)) {
      Vehicles?.length === 0 && dispatch(getAllVehicleLimited());

      dispatch(getAllVehicleGroups());
    }
  }, [Customers, EditCustomers]);

  const [visibilityZoneModal, setVisibilityZoneModal] = useState(false);
  const [uploadCsvVisible, setUploadCsvVisible] = useState(false);

  const showZoneModel = () => {
    setVisibilityZoneModal(true);
  };
  const hideZoneModel = () => {
    setVisibilityZoneModal(false);
  };

  const saveZoneDetails = () => {
    dispatch(getZoneList(CurrentPageZone, PageSize, '', '',null,active));
    hideZoneModel();
  };

  const handleMultipleDeleteModalClose = () => {
    setShowMultipleDeleteModal(false);
  };
  const handleMultipleLocationDelete = (e) => {
    dispatch(deleteSelectedZone(selectedZone.join(",")));
    setSelectedZone([]);
    setShowMultipleDeleteModal(false);
  };

  const handleChecked = (e) => {
    if (e) {
      setSelectedZone((prev) => {
        if (prev.find((el) => el === e?.id)) {
          return prev.filter((el) => el !== e?.id);
        }
        return [...prev, e.id];
      });
    } else {
      //select or deselect all
      if (selectedZone.length === allZone?.results?.length) {
        setSelectedZone([]);
      } else {
        setSelectedZone(
          allZone?.results && allZone?.results.map((el) => el?.id)
        );
      }
    }
  };

  return (
    <LayoutContainer>
      <DeleteAllZoneModal
        ShowMultipleDeleteModal={ShowMultipleDeleteModal}
        handleMultipleDeleteModalClose={handleMultipleDeleteModalClose}
        handleMultipleLocationDelete={handleMultipleLocationDelete}
      />
      
      <div className="dashboard-view">
        {isLoading ? (
          <div className="loader-box">
            <div className="loader"></div>
          </div>
        ) : null}
        <Container fluid>
          <Row>
            <Col lg={12}>
              <Header />
            </Col>
          </Row>
          <Row>
         
            <Col xl={4} lg={12} md={4}>
            <ListTab
                tabs={[
                  { title: "All Zones", value: "all" },
                  { title: "My Zones", value: "user" },
                  { title: "Shared Zones", value: "shared" },
                ]}
                active={active}
                setActive={setActive}
              />
              <div className="zone-list-wrp cities-list-wrp">
                <div className="zone-top">
                  <div className="d-flex col-12">
                    {CheckIsItAccessible("add", "zone") && (
                      <div className="d-flex col-12 justify-content-around">
                        {!isExpired && (
                          <div className="col-12">
                            <Button
                              className="zone-btn pe-2"
                              onClick={showZoneModel}
                            >
                              {" "}
                              + {translate("Add_Zone")}
                            </Button>
                          </div>
                        )}
                        {/* {
                          !isExpired
                          && <div className="col-5">
                            <CustomizedButton
                              variant=""
                              className="btn btn-opacity col-12"
                              onClick={() => {
                                setUploadCsvVisible(true);
                              }}
                              icon={csvUpload}
                              name={translate("Import_from_CSV")}
                            />
                          </div>
                        } */}
                      </div>
                    )}
                    <CSVModule
                      visibility={uploadCsvVisible}
                      setVisibility={setUploadCsvVisible}
                      onSuccess={() =>
                        dispatch(getZoneList(CurrentPageZone, PageSize, "", "",null,active))
                      }
                      uploadURL={"/zone/uploadZoneCSV/"}
                      downloadURL={"/zone/getSampleCSVFileForZone/"}
                    />
                  </div>
                  <div className="zone-list-search-filter">
                    <Form.Group className="search-box" controlId="">
                      <BiSearch />
                      <Form.Control
                        type="search"
                        placeholder={translate("Search")}
                        value={searchString}
                        onChange={(e) => handleSearch(e.target.value)}
                      />
                    </Form.Group>
                    <div className="filter-box">
                      <Button
                        variant=""
                        className="filter-icon"
                        onClick={handleZoneFilterModal}
                      >
                        <HiFilter />
                      </Button>

                      {ZoneFilterModal && (
                        <Filter
                          CustomersOptions={CustomersOptions}
                          CustomersFilter={CustomersFilter}
                          setCustomersFilter={setCustomersFilter}
                          allZoneType={allZoneType}
                          ZoneTypeFilter={ZoneTypeFilter}
                          setZoneTypeFilter={setZoneTypeFilter}
                          CreatedByFilter={CreatedByFilter}
                          setCreatedByFilter={setCreatedByFilter}
                          createdByOfZoneList={createdByOfZoneList}
                          setZoneFilterModal={setZoneFilterModal}
                          applyFilter={applyFilter}
                        />
                      )}
                    </div>
                  </div>
                  {visibilityZoneModal && (
                    <AddZoneModal
                      visibility={visibilityZoneModal}
                      onHide={hideZoneModel}
                      onCancel={hideZoneModel}
                      onSave={saveZoneDetails}
                    />
                  )}
                </div>
                <ZoneList
                  setSelectedZone={setSelectedZone}
                  allZone={allZone}
                  handleEditZone={handleEditZone}
                  setMapEditMode={setMapEditMode}
                  handledeleteZone={handledeleteZone}
                  total={total}
                  CurrentPageZone={CurrentPageZone}
                  PageSize={PageSize}
                  hanldePageChange={hanldePageChange}
                  selectedZone={selectedZone}
                  handleChecked={handleChecked}
                  setShowMultipleDeleteModal={setShowMultipleDeleteModal}
                />
              </div>
            </Col>
            <Col xl={8} lg={12} md={8}>
              {ZoneEdit && (
                <EditZone
                  EditZoneName={EditZoneName}
                  setEditZoneName={setEditZoneName}
                  MapEditMode={MapEditMode}
                  setEditZoneType={setEditZoneType}
                  allZoneType={allZoneType}
                  EditZoneType={EditZoneType}
                  handleEditMode={handleEditMode}
                  UpdatedZone={UpdatedZone}
                  handleEditZoneClose={handleEditZoneClose}
                  saveModelHandleShow={saveModelHandleShow}
                  ModelShow={ModelShow}
                  saveModelHandleClose={saveModelHandleClose}
                  handleUpdateZone={handleUpdateZone}
                  handleEditPolygonCoordinates={handleEditPolygonCoordinates}
                  EditFeature={EditFeature}
                  MarkerIcon={MarkerIcon}
                  EditZonePolygons={EditZonePolygons}
                  CustomersOptions={CustomersOptions}
                  EditCustomers={EditCustomers}
                  setEditCustomers={setEditCustomers}
                  setEditCities={setEditCities}
                  EditCities={EditCities}
                  MultipleVehicle={MultipleVehicle}
                  EditSelectedVehicle={EditSelectedVehicle}
                  VehicleGroupOptions={VehicleGroupOptions}
                  editSelectedVehicleGroups={editSelectedVehicleGroups}
                  seteditSelectedVehicleGroups={seteditSelectedVehicleGroups}
                  setEditSelectedVehicle={setEditSelectedVehicle}
                />
              )}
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
                  <button className="nav-link" tabIndex="0" href="#">
                    {translate("About")}
                  </button>
                  <button className="nav-link" tabIndex="0" href="#">
                    {translate("Support")}
                  </button>
                  <button className="nav-link" tabIndex="0" href="#">
                    {translate("Purchase")}
                  </button>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
        <ToastContainer />
        <DeleteZonesModal
          showDeleteModal={showDeleteModal}
          handleDeleteModalClose={handleDeleteModalClose}
          handleDeleteZoneFromModal={handleDeleteZoneFromModal}
        />
      </div>
    </LayoutContainer>
  );
};

export default Zones;
