import React, { useEffect, useLayoutEffect, useState } from "react";
import { Col, Row, Form, Container, Button, Modal } from "react-bootstrap";
import { getAllCustomers } from "../../Redux/Action/userAction.js";
import { BiSearch } from "react-icons/bi";
import Header from "../../Components/Header";

import "../../Css/create.css";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer, toast } from "react-toastify";
import { CheckIsItAccessible } from "../../Helper.js";
import {
  getZoneTypesList,
  getZoneList,
  saveZone,
  setInitialVal,
  deleteZone,
  getSingleZone,
  updateSingleZone,
  getAllCreatedByZone,
} from "../../Redux/Action/zoneAction.js";
import {
  getAllVehicles,
  getAllVehicleGroups,
  getAllVehicleByCustomer,
  getAllVehicleGroupByCustomer,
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
  const { allVehicle, allVehicleGroup } = useSelector(
    (state) => state.fleetReducer
  );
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

  const saveModelHandleClose = () => setModalShow(false);
  const saveModelHandleShow = () => setModalShow(true);
  const handleDeleteModalClose = () => setshowDeleteModal(false);
  let PageSize = 10;

  const handleAddZones = () => {
    setAddress("");
    setFeature({ lat: -34.397, lng: 150.644 });
    setMarkerIcon("");
    setZoneTypesName("");
    setZoneType("");
    setPolygonFeature([]);
    if (SelectedVehicles && SelectedVehicles.length); setSelectedVehicles([]);
    if (SelectedVehicleGroups && SelectedVehicleGroups.length) setSelectedVehicleGroups([]);
    if (Customers && Customers.length) setCustomers([]);
    CheckIsItAccessible("assignCustomer", "customer") && dispatch(getAllCustomers());
    dispatch(getZoneTypesList());
    handleShow();
  };

  useEffect(() => {
    if (allCustomer?.results?.length > 0) {
      let temp = [];
      allCustomer?.results?.forEach((data) => {
        temp.push({
          id: data.id,
          name: data.customer_name,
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
      dispatch(getZoneList(1, PageSize, "", ""));
      dispatch(setInitialVal());
      setshowDeleteModal(false);
    }
  }, [SuccessDeleteZone]);

  const handleAddressChange = (val) => {
    setAddress(val);
  };

  const hanldezonetyChange = (val) => {
    setZoneType(val);
  };

  const handlePolygonCoordinates = (val) => {
    setPolygonFeature(val);
  };

  const handleEditPolygonCoordinates = (val) => {
    setEditPolygonFeature(val);
  };

  const validateZoneDetails = (zoneProps) => {
    const { Address, zoneTypesName, zoneType, PolygonFeature } = zoneProps;
    if (zoneTypesName === "") {
      toast.error("Please enter zone name");
      return false;
    }
    if (zoneType === "") {
      toast.error("Please select zone type");
      return false;
    }
    if (Address === "") {
      toast.error("Please enter address");
      return false;
    }
    if (PolygonFeature <= 0) {
      toast.error("Please add polygon on map");
      return false;
    }
    return true;
  };

  const createZoneTypes = () => {
    let validateStatus = validateZoneDetails({
      Address,
      zoneTypesName,
      zoneType,
      PolygonFeature,
    });

    let cordinates_data = {
      polygon_latlng: PolygonFeature,
      marker_latlng: feature,
    };
    let tempCustomers = [];
    Customers && Customers?.forEach((data) => tempCustomers.push(data.id));
    let tempVehicles = [];
    SelectedVehicles &&
      SelectedVehicles?.forEach((data) => tempVehicles.push(data.id));
    let tempVehicleGroups = [];
    SelectedVehicleGroups &&
      SelectedVehicleGroups?.forEach((data) => tempVehicleGroups.push(data.id));

    const usersData = {
      polygons: cordinates_data,
      name: zoneTypesName,
      type: zoneType,
      vehicles: tempVehicles,
      customer: tempCustomers,
      vehiclesGroups: tempVehicleGroups,
    };
    validateStatus && dispatch(saveZone(usersData));
  };

  useEffect(() => {
    if (SuccessAddZone.status === 201) {
      toast.success("Zone created sucessfully.");
      setCurrentPageZone(1);
      handleClose();
      dispatch(getZoneList(1, PageSize, "", ""));
      dispatch(setInitialVal());
    } else if (SuccessAddZone?.data?.detail) {
      toast.error(SuccessAddZone?.data?.detail);
    }

  }, [SuccessAddZone]);

  const handleEditZone = (id) => {
    dispatch(handleShowLoader(true));
    setUpdatedZone(false);
    setZoneEdit(true);
    setEditId(id);
    dispatch(getZoneTypesList());
    dispatch(getSingleZone(id));
    CheckIsItAccessible("assignCustomer", "customer") && dispatch(getAllCustomers());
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
      setEditCustomers(tempCustomers);
      let tempVehicles = [];
      singleZone?.vehicles &&
        singleZone?.vehicles.forEach((customerdata) => {
          allVehicle?.results?.forEach((data) => {
            if (data.id === customerdata) {
              tempVehicles.push({
                id: data.id,
                name: data.vehicle_name,
              });
            }
          });
        });
      setEditSelectedVehicle(tempVehicles);
      let tempVehicleGroups = [];
      singleZone?.vehiclesGroups &&
        singleZone?.vehiclesGroups.forEach((customerdata) => {
          allVehicleGroup?.results?.forEach((data) => {
            if (data.id === customerdata) {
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
    let tempVehicles = [];
    EditSelectedVehicle &&
      EditSelectedVehicle?.forEach((data) => tempVehicles.push(data.id));
    let tempVehicleGroups = [];
    editSelectedVehicleGroups &&
      editSelectedVehicleGroups?.forEach((data) =>
        tempVehicleGroups.push(data.id)
      );

    const usersData = {
      polygons: cordinates_data,
      name: EditZoneName,
      type: EditZoneType,
      vehicles: tempVehicles,
      customer: tempCustomers,
      vehiclesGroups: tempVehicleGroups,
    };
    dispatch(updateSingleZone(EditId, usersData));
  };

  useEffect(() => {
    if (currentAction === "UPDATE_SINGLE_ZONE_DETAIL") {
      setUpdatedZone(true);
      saveModelHandleClose();
      dispatch(getZoneList(1, PageSize, "", ""));
      dispatch(setInitialVal());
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
                name: data.customer_name,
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
  }, [currentAction]);

  useEffect(() => {
    if (allVehicle?.results?.length > 0) {
      let temp = [];
      allVehicle?.results?.forEach((data) => {
        temp.push({ id: data.id, name: data.vehicle_name });
      });
      setMultipleVehicle(temp);
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allVehicle]);

  useEffect(() => {
    if (allVehicleGroup?.results?.length > 0) {
      let temp = [];
      allVehicleGroup?.results?.forEach((data) => {
        temp.push({ id: data.id, name: data.vehicle_group_name });
      });
      setVehicleGroupOptions(temp);
    }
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
    dispatch(setInitialVal());
    dispatch(getZoneList(1, PageSize, "", debouncedSearch));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [browserLocation, debouncedSearch]);

  const handleAddressCoords = (data) => {
    setAddress(data.address);
    const featureData = { lat: data.lat, lng: data.lng };
    setFeature(featureData);
    setMarkerIcon(data.icon);
  };

  const hanldePageChange = (page) => {
    dispatch(handleShowLoader(true));
    if (page !== CurrentPageZone) {
      setCurrentPageZone(page);
      if (paginationMode === "search") {
        dispatch(getZoneList(page, PageSize, "", searchString));
        return;
      }
      if (paginationMode === "filter") {
        dispatch(getZoneList(page, PageSize, queryString, ""));
        return;
      }
      dispatch(getZoneList(page, PageSize));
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
    dispatch(getZoneList(1, PageSize, queryString));
    setZoneFilterModal(false);
  };

  const handleZoneFilterModal = () => {
    if (!ZoneFilterModal) {
      setZoneFilterModal(true);
      CheckIsItAccessible("assignCustomer", "customer") && dispatch(getAllCustomers());
      dispatch(getAllCreatedByZone());
      dispatch(getZoneTypesList());
    } else setZoneFilterModal(false);
  };

  useEffect(() => {
    if (Customers && Customers.length) {
      const customerIds = Customers.map((customer) => customer.id);
      dispatch(getAllVehicleByCustomer(customerIds));
      dispatch(getAllVehicleGroupByCustomer(customerIds));
    }
  }, [Customers])

  useEffect(() => {
    if (EditCustomers && EditCustomers.length) {
      const customerIds = EditCustomers.map((customer) => customer.id);
      dispatch(getAllVehicleByCustomer(customerIds));
      dispatch(getAllVehicleGroupByCustomer(customerIds));
    }
  }, [EditCustomers])

  useLayoutEffect(() => {
    if (!(Customers.length || EditCustomers.length)) {
      dispatch(getAllVehicles());
      dispatch(getAllVehicleGroups());
    }
  }, [Customers, EditCustomers]);

  // ===============================End Zone Add================================
  return (
    <LayoutContainer>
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
              <div className="zone-list-wrp cities-list-wrp">
                <div className="zone-top">
                  {CheckIsItAccessible("add", "zone") && (
                    <Button className="zone-btn" onClick={handleAddZones}>
                      {" "}
                      + Add Zone
                    </Button>
                  )}

                  <div className="zone-list-search-filter">
                    <Form.Group className="search-box" controlId="">
                      <BiSearch />
                      <Form.Control
                        type="search"
                        placeholder="Search"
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
                  <AddZoneModal
                    show={show}
                    handleClose={handleClose}
                    setZoneTypesName={setZoneTypesName}
                    hanldezonetyChange={hanldezonetyChange}
                    zoneType={zoneType}
                    allZoneType={allZoneType}
                    handleAddressCoords={handleAddressCoords}
                    Address={Address}
                    setAddress={setAddress}
                    handlePolygonCoordinates={handlePolygonCoordinates}
                    handleAddressChange={handleAddressChange}
                    feature={feature}
                    MarkerIcon={MarkerIcon}
                    CustomersOptions={CustomersOptions}
                    Customers={Customers}
                    setCustomers={setCustomers}
                    MultipleVehicle={MultipleVehicle}
                    SelectedVehicles={SelectedVehicles}
                    setSelectedVehicles={setSelectedVehicles}
                    VehicleGroupOptions={VehicleGroupOptions}
                    SelectedVehicleGroups={SelectedVehicleGroups}
                    setSelectedVehicleGroups={setSelectedVehicleGroups}
                    createZoneTypes={createZoneTypes}
                  />
                </div>
                <ZoneList
                  allZone={allZone}
                  handleEditZone={handleEditZone}
                  setMapEditMode={setMapEditMode}
                  handledeleteZone={handledeleteZone}
                  total={total}
                  CurrentPageZone={CurrentPageZone}
                  PageSize={PageSize}
                  hanldePageChange={hanldePageChange}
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
                    Created by <button>Projaix</button>{" "}
                  </p>
                </div>
                <div className="footer-right">
                  <button className="nav-link" tabIndex="0" href="#">
                    About
                  </button>
                  <button className="nav-link" tabIndex="0" href="#">
                    Support
                  </button>
                  <button className="nav-link" tabIndex="0" href="#">
                    Purchase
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
