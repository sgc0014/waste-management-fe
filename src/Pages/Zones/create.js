import React, { useEffect, useState } from "react";
import { Col, Row, Form, Container, Button, Nav, Modal } from "react-bootstrap";
import { getAllCustomers } from "../../Redux/Action/userAction.js";
import GoogleSearchBox from "../../Components/Map/GoogleSearchBox";
import MapboxPolygon from "../../Components/Map/MapboxPolygon";
import CustomPagination from "../../CustomPagination";
import { BiSearch } from "react-icons/bi";
import { AiOutlineSetting } from "react-icons/ai";
import { RiDeleteBin6Line } from "react-icons/ri";
import { Wrapper } from "@googlemaps/react-wrapper";
import Header from "../../Components/Header";
import zoneIcon from "../../assets/images/activity_zone.svg";
import deleteIcon from "../../assets/images/delete.svg";
import activityZone from "../../assets/images/zone-polygon.svg";
import activityZoneDelete from "../../assets/images/zone-delete-polygon.svg";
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
} from "../../Redux/Action/fleetAction.js";
import {
  handleShowLoader
} from "../../Redux/Action/contractAction.js";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import LayoutContainer from "../../Containers/LayoutContainer/index.js";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect.js";
import useDebounce from "../../Components/useDebounce/useDebounce.js";
import { HiFilter } from "react-icons/hi";

const AddZone = () => {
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
    createdByOfZoneList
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
  // const [coords, setcoords] = useState({ center: "" });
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
  // const [MapBoxToken, setMapBoxToken] = useState("");
  // const [showFormExpanded, setShowFormExpanded] = useState(false);
  // const [showMinimap, setShowMinimap] = useState(false);
  const [feature, setFeature] = useState({ lat: -34.397, lng: 150.644 });
  // const [showValidationText, setShowValidationText] = useState(false);
  const [PolygonFeature, setPolygonFeature] = useState([]);
  const [EditFeature, setEditFeature] = useState([]);
  const [EditPolygonFeature, setEditPolygonFeature] = useState([]);
  const [CustomersOptions, setCustomersOptions] = useState([]);
  const [Customers, setCustomers] = useState([]);
  const [EditCustomers, setEditCustomers] = useState([]);
  const [VehicleGroupOptions, setVehicleGroupOptions] = useState([]);
  const [SelectedVehicleGroups, setSelectedVehicleGroups] = useState([]);
  const [editSelectedVehicleGroups, seteditSelectedVehicleGroups] = useState([]);
  const [paginationMode, setPaginationMode] = useState("")
  const [searchString, setSearchString] = useState("")
  const [queryString, setQueryString] = useState("")
  const [MarkerIcon, setMarkerIcon] = useState("");
  const [CreatedByFilter, setCreatedByFilter] = useState("");
  const [ZoneFilterModal, setZoneFilterModal] = useState(false);
  const [CustomersFilter, setCustomersFilter] = useState([]);
  const [ZoneTypeFilter, setZoneTypeFilter] = useState([]);
  const debouncedSearch = useDebounce(searchString, 600)

  const saveModelHandleClose = () => setModalShow(false);
  const saveModelHandleShow = () => setModalShow(true);
  const handleDeleteModalClose = () => setshowDeleteModal(false);

  // const APIkey = "Q390QS9ASUCs73oK0R_IwiOoAjQMk-U4mW396Np_XH4";
  let PageSize = 10;

  const handleAddZones = () => {
    setAddress("");
    setFeature({ lat: -34.397, lng: 150.644 });
    setMarkerIcon("");
    setZoneTypesName("");
    setZoneType("");
    setPolygonFeature([]);
    setSelectedVehicles([]);
    setSelectedVehicleGroups([]);
    setCustomers([]);
    dispatch(getAllCustomers());
    dispatch(getAllVehicles());
    dispatch(getZoneTypesList());
    dispatch(getAllVehicleGroups());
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
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [SuccessDeleteZone]);

  const handleAddressChange = (val) => {
    setAddress(val);
  };

  const hanldezonetyChange = (val) => {
    setZoneType(val);
  };

  // const handleMapCoordinates = (val) => {
  //   setFeature(val);
  // };

  const handlePolygonCoordinates = (val) => {
    setPolygonFeature(val);
  };

  // const handleEditMapCoordinates = (val) => {
  //   setEditFeature(val);
  // };

  const handleEditPolygonCoordinates = (val) => {
    setEditPolygonFeature(val);
  };

  const validateZoneDetails = (zoneProps) => {
    const { Address, zoneTypesName, zoneType, PolygonFeature } =
      zoneProps;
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
      PolygonFeature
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
      handleClose();
      dispatch(getZoneList(1, PageSize, "", ""));
      dispatch(setInitialVal());
    } else if (SuccessAddZone?.data?.detail) {
      toast.error(SuccessAddZone?.data?.detail);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [SuccessAddZone]);

  //const handleCoordinates = (val) => {
  //setCoordinates(val);
  // setPolygonFeature(val);
  //};

  const handleEditZone = (id) => {
    dispatch(handleShowLoader(true));
    setUpdatedZone(false);
    setZoneEdit(true);
    setEditId(id);
    dispatch(getZoneTypesList());
    dispatch(getSingleZone(id));
    dispatch(getAllVehicles());
    dispatch(getAllCustomers());
    dispatch(getAllVehicleGroups());
  };

  useEffect(() => {
    if (singleZone) {
      setEditZoneName(singleZone.name);
      setEditZoneType(singleZone?.type?.id);
      setEditZonePolygons(singleZone?.polygons);
      setEditPolygonFeature(singleZone?.polygons?.polygon_latlng);
      setEditFeature(singleZone?.polygons?.marker_latlng);
      let tempCustomers = [];
      singleZone?.customer &&
        singleZone?.customer.forEach((customerdata) => {
          allCustomer?.results?.forEach((data) => {
            if (data.id === customerdata) {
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
            if (data.id === customerdata) {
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
    setCurrentPageZone(page)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allZone]);

  const handleSearch = (search) => {
    let value = search.toLowerCase();
    setSearchString(value)
    setPaginationMode("search")
  }

  useEffect(() => {
    dispatch(setInitialVal());
    dispatch(getZoneList(1, PageSize, "", debouncedSearch));
    // return () => {
    //   dispatch(setInitialVal());
    // };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [browserLocation, debouncedSearch])

  const handleAddressCoords = (data) => {
    setAddress(data.address);
    const featureData = { lat: data.lat, lng: data.lng };
    setFeature(featureData);
    setMarkerIcon(data.icon);
  }

  const hanldePageChange = (page) => {
    dispatch(handleShowLoader(true));
    if (page !== CurrentPageZone) {
      setCurrentPageZone(page)
      if (paginationMode === "search") {
        dispatch(getZoneList(page, PageSize, "", searchString));
        return
      }
      if (paginationMode === "filter") {
        dispatch(getZoneList(page, PageSize, queryString, ""));
        return
      }
      dispatch(getZoneList(page, PageSize));
    }
  }

  const applyFilter = () => {
    setPaginationMode("filter");
    let tempCustomers = [];
    let tempZoneTypes = []
    CustomersFilter &&
      CustomersFilter?.map((data) => tempCustomers.push(data.id));
    ZoneTypeFilter &&
      ZoneTypeFilter?.map((data) => tempZoneTypes.push(data.id));
    let queryString = "";
    if (CreatedByFilter !== "") {
      queryString += '&created_by=' + CreatedByFilter;
    }
    if (tempZoneTypes.length > 0) {
      queryString += '&zone_type=' + tempZoneTypes.join(",");
    }
    if (tempCustomers.length > 0) {
      queryString += '&customer=' + tempCustomers.join(",");
    }
    setQueryString(queryString)
    dispatch(getZoneList(1, PageSize, queryString));
    setZoneFilterModal(false);
  };

  const handleZoneFilterModal = () => {
    if (!ZoneFilterModal) {
      setZoneFilterModal(true)
      dispatch(getAllCustomers());
      dispatch(getAllCreatedByZone());
      dispatch(getZoneTypesList());
    } else setZoneFilterModal(false)
  }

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
                  {/* <Button className="zone-btn" onClick={handleShow}> + Add Zone</Button> */}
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

                      {ZoneFilterModal ? (
                        <div className="filter-model filter-model-detail">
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
                              </Col>
                              <Col lg={12}>
                                <Form.Label>Zone Type(s)</Form.Label>
                                <CustomMultiSelect
                                  options={allZoneType?.results}
                                  displayValue="name"
                                  selectedValues={ZoneTypeFilter}
                                  onSelect={(data) => setZoneTypeFilter(data)}
                                  onRemove={(data) => setZoneTypeFilter(data)}
                                />
                              </Col>
                              <Col lg={12} className="">
                                <Form.Label>Created By</Form.Label>
                                <Form.Select
                                  aria-label="Default select example"
                                  defaultValue={CreatedByFilter}
                                  onChange={(e) =>
                                    setCreatedByFilter(e.target.value)
                                  }
                                >
                                  <option value="">Select Created By</option>
                                  {createdByOfZoneList?.map((data) => (
                                    <option value={data?.id}>
                                      {data?.username}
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
                                onClick={() => setZoneFilterModal(false)}
                              >
                                {" "}
                                Cancel{" "}
                              </button>
                              <button
                                type="button"
                                class="btn-fill btn"
                                onClick={applyFilter}
                              >
                                Apply
                              </button>
                            </div>
                          </div>
                        </div>
                      ) : null}
                    </div>
                  </div>

                  <Modal
                    className="new-wastemgmt-model"
                    show={show}
                    onHide={handleClose}
                  >
                    <Modal.Header closeButton>
                      <Modal.Title>Add New Zone</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                      <Form>
                        <Row>
                          <Col lg={6}>
                            <Form.Group className="mb-3" controlId="">
                              <Form.Label>
                                Zone Name{" "}
                                <span className="require-star">*</span>{" "}
                              </Form.Label>
                              <Form.Control
                                type="name"
                                placeholder="Name Here"
                                onChange={(e) =>
                                  setZoneTypesName(e.target.value)
                                }
                              />
                            </Form.Group>
                          </Col>

                          <Col lg={6}>
                            <Form.Group className=" " controlId="">
                              <Form.Label>
                                Zone Type{" "}
                                <span className="require-star">*</span>{" "}
                              </Form.Label>
                              <Form.Select
                                aria-label="Default select example"
                                onChange={(e) =>
                                  hanldezonetyChange(e.target.value)
                                }
                                value={zoneType}
                              >
                                <option value="">Select Type</option>
                                {allZoneType?.results?.map((data) => (
                                  <option value={data.id}>{data.name}</option>
                                ))}
                              </Form.Select>
                            </Form.Group>
                          </Col>

                          <Col lg={12}>
                            <Form.Group className="location-select">
                              <Form.Label>
                                Address <span className="require-star">*</span>{" "}
                              </Form.Label>

                              {/* <Form.Control
                                type="text"
                                placeholder=""
                                value={Address}
                                autoComplete="address-line1"
                                onChange={(e) => setAddress(e.target.value)}
                                id="address-pac-input"
                              /> */}
                              <GoogleSearchBox
                                handleAddressCoords={handleAddressCoords}
                                address={Address}
                                setAddress={setAddress}
                              />
                            </Form.Group>
                            <p className="location-sub-text">
                              Drag the map marker to point location. Address
                              field given above can be used to search location.
                            </p>
                          </Col>

                          <Col lg={9}>
                            <div className="button-polygon">
                              <Button
                                variant=""
                                className="btn-dark"
                                onClick={(e) => {
                                  // setDrawPolygon(true);
                                  document
                                    .querySelector(
                                      // ".new-zone-map .gmnoprint[role='menubar'] div:last-child button"
                                      ".new-zone-map .mapboxgl-ctrl-group button.mapbox-gl-draw_polygon"
                                    )
                                    .click();
                                }}
                              >
                                <img src={activityZone} alt="" /> Polygon Tool
                                (P)
                              </Button>
                              <Button
                                variant=""
                                className="btn-dark"
                                onClick={(e) => {
                                  // setDrawPolygon(false);
                                  document
                                    .querySelector(
                                      // ".new-zone-map .delete-polygon"
                                      ".new-zone-map .mapboxgl-ctrl-group button.mapbox-gl-draw_trash"
                                    )
                                    .click();
                                }}
                              >
                                <img src={activityZoneDelete} alt="" /> Delete
                                Polygon
                              </Button>
                            </div>
                          </Col>

                          <Col lg={12}>
                            <div className="new-zone-map mb-3">
                              {/* <MapboxMap
                                onChange={handleCoordinates}
                                coords={coords}
                                feature={feature}
                              /> */}
                              <MapboxPolygon
                                onChange={handlePolygonCoordinates}
                                handleAddressChange={handleAddressChange}
                                coords={feature}
                                MarkerIcon={MarkerIcon}
                              />
                              {/* <PolygonGoogleMap
                                onClick={handleMapCoordinates}
                                onChange={handlePolygonCoordinates}
                                handleAddressChange={handleAddressChange}
                                coords={feature}
                                MarkerIcon={MarkerIcon}
                              /> */}
                              {/* <GoogleMapComponent
                                isMarkerShown={true}
                                lat={feature?.lat}
                                lng={feature?.lng}
                                DrawPolygon={DrawPolygon}
                              /> */}
                              {/* =======

                              <MapboxMap />
                              {/* <img src={zoneMap} className="img-fluid" alt="" /> */}
                            </div>
                          </Col>
                          {/* <Col lg={4} className="p-0">
                            <div className="properties-selected">
                              <p>Properties Selected</p>
                            </div>
                          </Col> */}

                          <Row>
                            <Col lg={12}>
                              {CheckIsItAccessible(
                                "assignCustomer",
                                "customer"
                              ) && (
                                  <Form.Group
                                    className="mb-6 zone-type-created add-location-field"
                                    controlId=""
                                  >
                                    <Form.Label>
                                      Assign Customer(s) to Zone(s)
                                    </Form.Label>
                                    <CustomMultiSelect
                                      options={CustomersOptions}
                                      displayValue="name"
                                      selectedValues={Customers}
                                      onSelect={(data) => setCustomers(data)}
                                      onRemove={(data) => setCustomers(data)}
                                    />
                                  </Form.Group>
                                )}
                              <Form.Group
                                className="mb-3 zone-type-created add-location-field"
                                controlId=""
                              >
                                <Form.Label>Add Vehicles to Zone</Form.Label>
                                <CustomMultiSelect
                                  options={MultipleVehicle}
                                  displayValue="name"
                                  selectedValues={SelectedVehicles}
                                  onSelect={(data) => setSelectedVehicles(data)}
                                  onRemove={(data) => setSelectedVehicles(data)}
                                />
                              </Form.Group>
                              <Form.Group
                                className="mb-3 zone-type-created add-location-field"
                                controlId=""
                              >
                                <Form.Label>
                                  Add Vehicle Group(s) to Zone
                                </Form.Label>
                                <CustomMultiSelect
                                  options={VehicleGroupOptions}
                                  displayValue="name"
                                  selectedValues={SelectedVehicleGroups}
                                  onSelect={(data) =>
                                    setSelectedVehicleGroups(data)
                                  }
                                  onRemove={(data) =>
                                    setSelectedVehicleGroups(data)
                                  }
                                />
                              </Form.Group>
                            </Col>
                            {/* <Col lg={6}>
                            <Form.Group
                              className="mb-3 zone-type-created add-location-field"
                              controlId=""
                            >
                              <Form.Label>
                                Vehicles added to this zone
                              </Form.Label>
                              <div className="vehicles-added-zone grouped-locations-box">
                              {SelectedVehicles?.length > 0 &&
                              SelectedVehicles.map((locadata) => (
                                <div className="grouped-locations-list">
                                  <img src={directionscar} alt=""/>
                                  <h3>{locadata.name}</h3>
                                  <Tooltip title={locadata.address}>
                                    <div className="grouped-address-cite">
                                      <span>
                                        {locadata.address.substr(0, 13)}
                                      </span>
                                    </div>
                                  </Tooltip>
                                  <div className="">
                                  <a
                                    href="#"
                                    className="location-list-close-icon"
                                    onClick={() =>
                                      handleRemoveGroupedVehicles(locadata.id)
                                    }
                                  >
                                    <img src={closeIcon} alt="remove" />
                                  </a>
                                </div>
                              </div>
                              ))}
                              </div>
                              <a href="#" className="clear-list" onClick={() => setSelectedVehicles([])}>
                                Clear List
                              </a>
                            </Form.Group>
                          </Col> */}
                          </Row>
                        </Row>
                      </Form>
                    </Modal.Body>
                    <Modal.Footer className="modelfooter">
                      <div className="model-footer-left"></div>

                      <div className="model-footer-right">
                        <Button
                          className="btn-null"
                          variant=""
                          onClick={handleClose}
                        >
                          Cancel
                        </Button>
                        <Button
                          className="btn-fill"
                          variant=""
                          onClick={createZoneTypes}
                        >
                          Save
                        </Button>
                      </div>
                    </Modal.Footer>
                  </Modal>
                </div>
                <div className="zone-list">
                  <ul className="zone-list-data">
                    <li>
                      <div className="left-items">
                        {/* <Form.Check aria-label="option 1" /> */}
                        <p>Zone Name</p>
                      </div>
                    </li>
                    {allZone?.results?.length > 0 &&
                      allZone?.results?.map((data, index) => {
                        return (
                          <>
                            <li key={index}>
                              <div
                                className="left-items"
                                onClick={() => {
                                  if (CheckIsItAccessible("view", "zone")) {
                                    handleEditZone(data.id);
                                    setMapEditMode(false);
                                  }
                                }}
                                style={{ cursor: "pointer" }}
                              >
                                {/* <Form.Check aria-label="option 1" /> */}
                                <p>{data.name}</p>
                                <p>{data.no_of_vehicles} Vehicles</p>
                              </div>
                              <div className="right-items">
                                {CheckIsItAccessible("change", "zone") && (
                                  <Nav.Link
                                    onClick={() => {
                                      handleEditZone(data.id);
                                      setMapEditMode(true);
                                    }}
                                  >
                                    <AiOutlineSetting />
                                  </Nav.Link>
                                )}
                                {CheckIsItAccessible("delete", "zone") && (
                                  <Nav.Link
                                    onClick={() => {
                                      handledeleteZone(data.id);
                                    }}
                                  >
                                    <RiDeleteBin6Line />
                                  </Nav.Link>
                                )}
                              </div>
                            </li>
                          </>
                        );
                      })}
                  </ul>
                </div>

                <div className="zone-pagination">
                  <div className="pagination-left">
                    <p className="total-zone">{total} Zones</p>
                  </div>
                  <div className="pagination-right">
                    <CustomPagination
                      className="pagination-bar"
                      currentPage={CurrentPageZone}
                      totalCount={total}
                      pageSize={PageSize}
                      onPageChange={(page) => hanldePageChange(page)}
                    />
                  </div>
                </div>
              </div>
            </Col>
            <Col xl={8} lg={12} md={8}>
              {ZoneEdit ? (
                <div className="zone-map">
                  <div className="zone-map-top">
                    <div className="zone-map-left">
                      <Form.Group controlId="" className="selected-zone">
                        <img src={zoneIcon} alt="" />
                        <Form.Control
                          type="text"
                          placeholder="Zone A"
                          value={EditZoneName}
                          onChange={(e) => setEditZoneName(e.target.value)}
                          readOnly={!MapEditMode}
                        />
                      </Form.Group>
                      <Form.Select
                        aria-label="Default select example"
                        onChange={(e) => setEditZoneType(e.target.value)}
                        disabled={!MapEditMode}
                      >
                        <option>Select Zone Type</option>
                        {allZoneType?.results?.map((data) => (
                          <option
                            value={data.id}
                            selected={EditZoneType === data.id}
                          >
                            {data.name}
                          </option>
                        ))}
                      </Form.Select>
                    </div>
                    <div className="zone-map-right">
                      {CheckIsItAccessible("change", "zone") && (
                        <Button
                          variant=""
                          className="btn-null"
                          onClick={handleEditMode}
                        >
                          Edit Mode
                        </Button>
                      )}
                      <div className="zone-map-save-cancel">
                        {UpdatedZone ? (
                          <Button variant="" className="zone-btn-saved">
                            Saved
                          </Button>
                        ) : (
                          <>
                            <Button
                              variant=""
                              className="zone-btn-cancel"
                              onClick={handleEditZoneClose}
                            >
                              Cancel
                            </Button>
                            {CheckIsItAccessible("change", "zone") && (
                              <Button
                                variant=""
                                className="zone-btn-save"
                                onClick={saveModelHandleShow}
                                disabled={!MapEditMode}
                              >
                                Save
                              </Button>
                            )}
                          </>
                        )}
                        <Modal show={ModelShow} onHide={saveModelHandleClose}>
                          <Modal.Header closeButton>
                            <Modal.Title className="save-zone">
                              Save Zone?
                            </Modal.Title>
                          </Modal.Header>
                          <Modal.Body>Save zone before leaving?</Modal.Body>
                          <Modal.Footer>
                            <div className="model-footer-left"></div>
                            <div className="model-footer-right">
                              <Button
                                className="btn-null"
                                variant=""
                                onClick={saveModelHandleClose}
                              >
                                Cancel
                              </Button>

                              <Button
                                className="zone-btn-save"
                                variant=""
                                onClick={handleUpdateZone}
                              >
                                Save
                              </Button>
                            </div>
                          </Modal.Footer>
                        </Modal>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 map-view">
                    <div className="map-control-view">
                      <button
                        onClick={(e) => {
                          document
                            .querySelector(
                              // ".zone-map .gmnoprint[role='menubar'] div:last-child button"
                              ".zone-map .mapboxgl-ctrl-group button.mapbox-gl-draw_polygon"
                            )
                            .click();
                        }}
                        className={!MapEditMode ? "anchorDisabled" : ""}
                      >
                        <img src={zoneIcon} alt="" />
                      </button>
                      <button
                        onClick={(e) => {
                          document
                            .querySelector(
                              // ".zone-map .delete-polygon"
                              ".zone-map .mapboxgl-ctrl-group button.mapbox-gl-draw_trash"
                            )
                            .click();
                        }}
                        className={!MapEditMode ? "anchorDisabled" : ""}
                      >
                        <img src={deleteIcon} alt="" />
                      </button>
                    </div>
                    {/* <MapboxMap
                    onChange={handleCoordinates}
                    polygons={EditZonePolygons?.polygon_features}
                    feature={EditZonePolygons?.marker_features}
                    edit
                    editMode={MapEditMode}
                  /> */}
                    {/* <img src={zoneMap} className="img-fluid map-image" alt="" /> */}
                    <MapboxPolygon
                      onChange={handleEditPolygonCoordinates}
                      coords={EditFeature}
                      MarkerIcon={MarkerIcon}
                      editMode={MapEditMode}
                      coordinates={EditZonePolygons}
                      edit
                    />
                    {/* <EditPolygonGoogleMap
                      onClick={handleEditMapCoordinates}
                      onChange={handleEditPolygonCoordinates}
                      editMode={MapEditMode}
                      coordinates={EditZonePolygons}
                      edit
                    /> */}
                    <Wrapper
                      apiKey={"Q390QS9ASUCs73oK0R_IwiOoAjQMk-U4mW396Np_XH4"}
                    ></Wrapper>
                  </div>
                  <Row>
                    {/* <h6 className="add-vehicles-label">Add Vehicles to Zone</h6> */}
                    {CheckIsItAccessible("assignCustomer", "customer") && (
                      <Form.Group
                        className="mb-6 zone-type-created add-location-field vehicle-label"
                        controlId=""
                      >
                        <Form.Label>Assign Customer(s) to Zone(s)</Form.Label>
                        <CustomMultiSelect
                          options={CustomersOptions}
                          displayValue="name"
                          selectedValues={EditCustomers}
                          onSelect={(data) => setEditCustomers(data)}
                          onRemove={(data) => setEditCustomers(data)}
                          disable={!MapEditMode}
                        />
                      </Form.Group>
                    )}
                    <Col lg={12}>
                      <Form.Group
                        className="my-3 zone-type-created add-location-field vehicle-label"
                        controlId=""
                      >
                        <Form.Label>Add Vehicles to Zone</Form.Label>
                        <CustomMultiSelect
                          options={MultipleVehicle}
                          displayValue="name"
                          selectedValues={EditSelectedVehicle}
                          onSelect={(data) => setEditSelectedVehicle(data)}
                          onRemove={(data) => setEditSelectedVehicle(data)}
                          disable={!MapEditMode}
                        />
                      </Form.Group>
                      <Form.Group
                        className="mb-3 zone-type-created add-location-field vehicle-label"
                        controlId=""
                      >
                        <Form.Label>Add Vehicle Group(s) to Zone</Form.Label>
                        <CustomMultiSelect
                          options={VehicleGroupOptions}
                          displayValue="name"
                          selectedValues={editSelectedVehicleGroups}
                          onSelect={(data) =>
                            seteditSelectedVehicleGroups(data)
                          }
                          onRemove={(data) =>
                            seteditSelectedVehicleGroups(data)
                          }
                          disable={!MapEditMode}
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                </div>
              ) : (
                ""
              )}
            </Col>
          </Row>
          <Row>
            <Col lg={12}>
              <div class="footer">
                <div class="footer-left">
                  <p>
                    Created by <button>Projaix</button>{" "}
                  </p>
                </div>
                <div class="footer-right">
                  <button class="nav-link" tabindex="0" href="#">
                    About
                  </button>
                  <button class="nav-link" tabindex="0" href="#">
                    Support
                  </button>
                  <button class="nav-link" tabindex="0" href="#">
                    Purchase
                  </button>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
        <ToastContainer />
        <div className="table-models">
          <Modal
            className="delete-location"
            show={showDeleteModal}
            onHide={handleDeleteModalClose}
          >
            <Modal.Header closeButton>
              <Modal.Title>Delete Zone</Modal.Title>
            </Modal.Header>
            <Modal.Body>Are you sure you want to delete this zone?</Modal.Body>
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
                onClick={handleDeleteZoneFromModal}
              >
                Delete
              </Button>
            </Modal.Footer>
          </Modal>
        </div>
      </div>
    </LayoutContainer>
  );
};

export default AddZone;
