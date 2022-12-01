import React, { useEffect, useState, useMemo } from "react";
import { Col, Row, Form, Container, Button, Nav, Modal } from "react-bootstrap";
import { getAllCustomers } from "../../Redux/Action/userAction.js";
import PolygonGoogleMap from "../../Components/Map/PolygonGoogleMap";
import EditPolygonGoogleMap from "../../Components/Map/EditPolygonGoogleMap";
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
import addLocation from "../../assets/images/add_location.svg";
import "../../Css/create.css";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer, toast } from "react-toastify";
import { CheckIsItAccessible } from "../../Helper.js";
import { Multiselect } from "multiselect-react-dropdown";
import {
  getZoneTypesList,
  getZoneList,
  saveZone,
  setInitialVal,
  deleteZone,
  getSingleZone,
  updateSingleZone,
  zoneDummyAction,
} from "../../Redux/Action/zoneAction.js";
import {
  getAllVehicles,
  getAllVehicleGroups,
} from "../../Redux/Action/fleetAction.js";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import LayoutContainer from "../../Containers/LayoutContainer/index.js";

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
  } = useSelector((state) => state.zoneReducer);
  const { allVehicle, allVehicleGroup } = useSelector(
    (state) => state.fleetReducer
  );
  const { allCustomer } = useSelector((state) => state.userReducer);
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
  const [feature, setFeature] = useState([]);
  // const [showValidationText, setShowValidationText] = useState(false);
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

  const saveModelHandleClose = () => setModalShow(false);
  const saveModelHandleShow = () => setModalShow(true);
  const handleDeleteModalClose = () => setshowDeleteModal(false);

  // const APIkey = "Q390QS9ASUCs73oK0R_IwiOoAjQMk-U4mW396Np_XH4";
  let PageSize = 10;
  // const demo = {
  //   gmap2:
  //     '<iframe src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d65364585.55409236!2d83.7740099433532!3d-0.6795618449940207!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1660046979989!5m2!1sen!2sin" width="300" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>',
  //   gmap: '<iframe src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d125155.04303516205!2d77.63299624541332!3d11.400639083320366!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1660045610978!5m2!1sen!2sin" width="470" height="400" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>',
  // };

  // function Iframe(props) {
  //   return (
  //     <div
  //       dangerouslySetInnerHTML={{ __html: props.iframe ? props.iframe : "" }}
  //     />
  //   );
  // }

  /* Start Autocomplete code */
  // const uuidv4 = () => {
  //   return ([1e7] + -1e3 + -4e3 + -8e3 + -1e11).replace(/[018]/g, (c) =>
  //     (
  //       c ^
  //       (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (c / 4)))
  //     ).toString(16)
  //   );
  // };

  const handleAddZones = () => {
    dispatch(getZoneTypesList());
    dispatch(getAllVehicleGroups());
    handleShow();
  };

  // useEffect(() => {
  //   const accessToken =
  //     "sk.eyJ1IjoiZGV2ZWxvcG1lbnQwMjYxIiwiYSI6ImNsODhvcHpwMTBzZWY0M3BnZTA1bGNqcDEifQ.vshK_RaK32f2VVaUypPocw";
  //   setMapBoxToken(accessToken);
  //   config.accessToken = accessToken;
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, []);
  // const handleRetrieve = useCallback(
  //   (res) => {
  //     const feature = res.features[0];
  //     setAddress(feature.properties.address_line1);
  //     setFeature(feature);
  //     setShowMinimap(true);
  //     setShowFormExpanded(true);
  //   },
  //   [setFeature, setShowMinimap]
  // );

  // const autosuggest = (e) => {
  //   let searchString = e.target.value;
  //   const mapBoxAPIkey =
  //     "sk.eyJ1IjoiZGV2ZWxvcG1lbnQwMjYxIiwiYSI6ImNsODhvcHpwMTBzZWY0M3BnZTA1bGNqcDEifQ.vshK_RaK32f2VVaUypPocw";
  //   const googleAPI = "AIzaSyB8Srbyo1bcu5i2PWHXdECuFhZwml5YD7U";
  //   const session_token = uuidv4();
  //   setAddress(searchString);
  //   if (searchString != "") {
  //     fetch(
  //       // `https://api.mapbox.com/geocoding/v5/mapbox.places/${searchString}.json?access_token=${mapBoxAPIkey}&types=address&limit=10&autocomplete=true`
  //       // `https://api.mapbox.com/search/v1/suggest/${searchString}?language=en&limit=5&session_token=${session_token}&proximity=33.738045,73.084488&country=US&access_token=${mapBoxAPIkey}`
  //       `https://api.mapbox.com/autofill/v1/suggest/${searchString}?access_token=${mapBoxAPIkey}&language=en-US&session_token=${session_token}&proximity=ip`
  //     )
  //       .then((res) => res.json())
  //       .then((json) => {
  //         console.log("auto complete response ==> ", json);
  //         var innerHTML = [];
  //         var innerHTMLEdit = [];
  //         if (json.length != 0) {
  //           json.features.map((item) => {
  //             if ((item.center != undefined) & (item.center != ""))
  //               innerHTML.push({
  //                 title: item.place_name,
  //                 center: item.center,
  //               });
  //             innerHTMLEdit.push({
  //               title: item.place_name,
  //               center: item.center,
  //             });
  //           });
  //         }
  //         setAutocompleteList([...innerHTML]);
  //       });
  //   }
  // };
  /* End Autocomplete code */

  // const requestLocation = () => {
  //   if ("geolocation" in navigator) {
  //     navigator.geolocation.getCurrentPosition(showPosition);
  //   }
  // };

  // const showPosition = (position) => {
  // const coordsdata1 = {
  //   lat: position.coords.latitude,
  //   lng: position.coords.longitude,
  // };
  // setcoords((coordsData) => ({
  //   ...coordsData,
  //   ...coordsdata1,
  // }));
  // };

  // const addMarkerToMap = (center, title) => {
  //   setAddress(title);
  //   setAutocompleteList([]);

  //   let updatedValue = {};
  //   updatedValue = { center: center };
  //   setcoords((coords) => ({
  //     ...coords,
  //     ...updatedValue,
  //   }));
  // };

  // useEffect(() => {
  //   setAccessTokenZoneTypes(localStorage.getItem("token"));
  //   axios
  //     .get(`${allZoneTypesUrl}`, {
  //       headers: {
  //         Accept: "application/json",
  //         Authorization: `Bearer ${Token}`,
  //       },
  //     })
  //     .then((response) => {
  //       setallZoneTypes([...response.data.results]);
  //     });
  //   // getLocation();
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [zone]);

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

  // const handleRemoveGroupedVehicles = (id) => {
  //   setSelectedVehicles((locationTypeGroupLocation) =>
  //     locationTypeGroupLocation.filter((locationGroupLoc) => {
  //       return locationGroupLoc.id !== id;
  //     })
  //   );
  // };

  // const handleRemoveEditGroupedVehicles = (id) => {
  //   setEditSelectedVehicle((locationTypeGroupLocation) =>
  //     locationTypeGroupLocation.filter((locationGroupLoc) => {
  //       return locationGroupLoc.id !== id;
  //     })
  //   );
  // };

  useEffect(() => {
    dispatch(getZoneList());
    dispatch(getAllCustomers());
    dispatch(getAllVehicles());
    dispatch(getAllVehicleGroups());
    return () => {
      dispatch(zoneDummyAction());
    }; // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [browserLocation]);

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
      dispatch(getZoneList());
      dispatch(setInitialVal());
      setshowDeleteModal(false);
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [SuccessDeleteZone]);

  const handleAddressChange = (val) => {
    setAddress(val);
  };

  // ===============================Start Zone Add================================
  // const baseZoneTypesurl = process.env.REACT_APP_BASE_API_URL + `zone/addZone/`;

  // let config = {
  //   headers: {
  //     Accept: "application/json",
  //     Authorization: `Bearer ${getAccessTokenZoneTypes}`,
  //   },
  // };

  const hanldezonetyChange = (val) => {
    setZoneType(val);
  };

  const handleMapCoordinates = (val) => {
    setFeature(val);
  };

  const handlePolygonCoordinates = (val) => {
    setPolygonFeature(val);
  };

  const handleEditMapCoordinates = (val) => {
    setEditFeature(val);
  };

  const handleEditPolygonCoordinates = (val) => {
    setEditPolygonFeature(val);
  };

  const createZoneTypes = () => {
    let requiredCheck = false;
    if (Address === "") {
      toast.error("Please enter address");
      requiredCheck = true;
    }
    if (zoneTypesName === "") {
      toast.error("Please enter zone name");
      requiredCheck = true;
    }
    if (zoneType === "") {
      toast.error("Please select zone type");
      requiredCheck = true;
    }
    if (PolygonFeature <= 0) {
      toast.error("Please add polygon on map");
      requiredCheck = true;
    }
    if (requiredCheck) {
      return false;
    }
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
    dispatch(saveZone(usersData));
  };

  useEffect(() => {
    if (SuccessAddZone.status === 201) {
      toast.success("Zone created sucessfully.");
      handleClose();
      dispatch(getZoneList());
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
      dispatch(getZoneList());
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

  const currentTableData = useMemo(() => {
    const firstPageIndex = (CurrentPageZone - 1) * PageSize;
    const lastPageIndex = firstPageIndex + PageSize;
    return allZone?.results?.slice(firstPageIndex, lastPageIndex);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [CurrentPageZone, allZone?.results]);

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

  // ===============================End Zone Add================================
  return (
    <LayoutContainer>
      <div className="dashboard-view">
        <Container fluid>
          <Row>
            <Col lg={12}>
              <Header />
            </Col>
          </Row>
          <Row className="mt-3">
            <Col xl={4} lg={12} md={4}>
              <div className="zone-list-wrp">
                <div className="zone-top">
                  <Form.Group className="search-box" controlId="">
                    <BiSearch />
                    <Form.Control type="search" placeholder="Search" onKeyUp={(e) => setSearchFilter(e.target.value)} />
                  </Form.Group>

                  {/* <Button className="zone-btn" onClick={handleShow}> + Add Zone</Button> */}
                  {CheckIsItAccessible("add", "zone") && (
                    <Button className="zone-btn" onClick={handleAddZones}>
                      {" "}
                      + Add Zone
                    </Button>
                  )}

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
                          <Col lg={12}>
                            <Form.Group className="location-select">
                              <Form.Label>
                                Address <span className="require-star">*</span>{" "}
                              </Form.Label>

                              <Form.Control
                                type="text"
                                placeholder=""
                                value={Address}
                                autoComplete="address-line1"
                                onChange={(e) => setAddress(e.target.value)}
                                id="address-pac-input"
                              />
                              {/* <Button
                                text="Allow access"
                                tone=""
                                onClick={requestLocation}
                                className="locationicon"
                              >
                                <img src={locationicon} alt="" />
                              </Button> */}
                            </Form.Group>
                            <p className="location-sub-text">
                              Drag the map marker to point location. Address
                              field given above can be used to search location.
                            </p>
                            {/* {AutocompleteList.length > 0 ? (
                            <div class="dropdowndiv">
                              <ul className="dropdowndivul">
                                {AutocompleteList.map((todo) => {
                                  return (
                                    <li
                                      onClick={() =>
                                        addMarkerToMap(
                                          // todo.lat,
                                          // todo.lng,
                                          todo.center,
                                          `${todo.title}`
                                        )
                                      }
                                    >
                                      {todo.title}
                                    </li>
                                  );
                                })}
                              </ul>
                            </div>
                          ) : (
                            ""
                          )} */}
                          </Col>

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

                          <Col lg={9}>
                            <div className="button-polygon">
                              <Button
                                variant=""
                                className="btn-dark"
                                onClick={(e) => {
                                  document
                                    .querySelector(
                                      ".new-zone-map .gmnoprint[role='menubar'] div:last-child button"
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
                                  document
                                    .querySelector(
                                      ".new-zone-map .delete-polygon"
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
                              <PolygonGoogleMap
                                onClick={handleMapCoordinates}
                                onChange={handlePolygonCoordinates}
                                handleAddressChange={handleAddressChange}
                              />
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
                              <Form.Group
                                className="mb-3 zone-type-created add-location-field"
                                controlId=""
                              >
                                <Form.Label>Add Vehicles to Zone</Form.Label>
                                <Multiselect
                                  options={MultipleVehicle}
                                  displayValue="name"
                                  selectedValues={SelectedVehicles}
                                  onSelect={(data) => setSelectedVehicles(data)}
                                  onRemove={(data) => setSelectedVehicles(data)}
                                />
                                <div className="position-relative">
                                  <button className="add-location-icon">
                                    <img src={addLocation} className alt="" />
                                  </button>
                                </div>
                              </Form.Group>
                              <Form.Group
                                className="mb-3 zone-type-created add-location-field"
                                controlId=""
                              >
                                <Form.Label>
                                  Add Vehicle Group(s) to Zone
                                </Form.Label>
                                <Multiselect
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
                                <div className="position-relative">
                                  <button className="add-location-icon">
                                    <img src={addLocation} className alt="" />
                                  </button>
                                </div>
                              </Form.Group>
                              {CheckIsItAccessible(
                                "assignCustomer",
                                "zone"
                              ) && (
                                  <Form.Group
                                    className="mb-6 zone-type-created add-location-field"
                                    controlId=""
                                  >
                                    <Form.Label>
                                      Assign Cutomer(s) to Zone(s)
                                    </Form.Label>
                                    <Multiselect
                                      options={CustomersOptions}
                                      displayValue="name"
                                      selectedValues={Customers}
                                      onSelect={(data) => setCustomers(data)}
                                      onRemove={(data) => setCustomers(data)}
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
                                  </Form.Group>
                                )}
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
                    {currentTableData?.map((data) => {
                      return (
                        <>
                          <li>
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
                              <p>5 Vehicles</p>
                            </div>
                            <div className="right-items">
                              {CheckIsItAccessible("edit", "zone") && (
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
                    <p className="total-zone">
                      {allZone?.results?.length} Zones
                    </p>
                  </div>
                  <div className="pagination-right">
                    <CustomPagination
                      className="pagination-bar"
                      currentPage={CurrentPageZone}
                      totalCount={allZone?.results?.length}
                      pageSize={PageSize}
                      onPageChange={(page) => setCurrentPageZone(page)}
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
                        />
                      </Form.Group>
                      <Form.Select
                        aria-label="Default select example"
                        onChange={(e) => setEditZoneType(e.target.value)}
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
                      {CheckIsItAccessible("edit", "zone") && (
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
                            {CheckIsItAccessible("edit", "zone") && (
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
                              ".zone-map .gmnoprint[role='menubar'] div:last-child button"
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
                            .querySelector(".zone-map .delete-polygon")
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
                    <EditPolygonGoogleMap
                      onClick={handleEditMapCoordinates}
                      onChange={handleEditPolygonCoordinates}
                      editMode={MapEditMode}
                      coordinates={EditZonePolygons}
                      edit
                    />
                    <Wrapper
                      apiKey={"Q390QS9ASUCs73oK0R_IwiOoAjQMk-U4mW396Np_XH4"}
                    ></Wrapper>
                  </div>
                  <Row>
                    {/* <h6 className="add-vehicles-label">Add Vehicles to Zone</h6> */}
                    <Col lg={12}>
                      <Form.Group
                        className="my-3 zone-type-created add-location-field vehicle-label"
                        controlId=""
                      >
                        <Form.Label>Add Vehicles to Zone</Form.Label>
                        <Multiselect
                          options={MultipleVehicle}
                          displayValue="name"
                          selectedValues={EditSelectedVehicle}
                          onSelect={(data) => setEditSelectedVehicle(data)}
                          onRemove={(data) => setEditSelectedVehicle(data)}
                        />
                        <div className="position-relative">
                          <button className="add-location-icon">
                            <img src={addLocation} className alt="" />
                          </button>
                        </div>
                      </Form.Group>
                      <Form.Group
                        className="mb-3 zone-type-created add-location-field vehicle-label"
                        controlId=""
                      >
                        <Form.Label>Add Vehicle Group(s) to Zone</Form.Label>
                        <Multiselect
                          options={VehicleGroupOptions}
                          displayValue="name"
                          selectedValues={editSelectedVehicleGroups}
                          onSelect={(data) =>
                            seteditSelectedVehicleGroups(data)
                          }
                          onRemove={(data) =>
                            seteditSelectedVehicleGroups(data)
                          }
                        />
                        <div className="position-relative">
                          <button href="#" className="add-location-icon">
                            <img src={addLocation} className alt="" />
                          </button>
                        </div>
                      </Form.Group>
                      {CheckIsItAccessible("assignCustomer", "zone") && (
                        <Form.Group
                          className="mb-6 zone-type-created add-location-field vehicle-label"
                          controlId=""
                        >
                          <Form.Label>Assign Cutomer(s) to Zone(s)</Form.Label>
                          <Multiselect
                            options={CustomersOptions}
                            displayValue="name"
                            selectedValues={EditCustomers}
                            onSelect={(data) => setEditCustomers(data)}
                            onRemove={(data) => setEditCustomers(data)}
                          />
                          <div className="position-relative">
                            <button className="add-location-icon">
                              <img src={addLocation} className alt="" />{" "}
                            </button>
                          </div>
                        </Form.Group>
                      )}
                    </Col>
                    {/* <Col lg={7}>
                    <Form.Group
                      className="mb-3 zone-type-created add-location-field"
                      controlId=""
                    >
                      <Form.Label>Vehicles added to this zone</Form.Label>
                      <div className="vehicles-added-zone grouped-locations-box">{EditSelectedVehicle?.length > 0 &&
                              EditSelectedVehicle.map((locadata) => (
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
                                      handleRemoveEditGroupedVehicles(locadata.id)
                                    }
                                  >
                                    
                                    <img src={closeIcon} alt="remove" />
                                  </a>
                                </div>
                              </div>
                              ))}
                              </div>
                              <a href="#" className="clear-list" onClick={() => setEditSelectedVehicle([])}>
                                Clear List
                              </a>
                    </Form.Group>
                  </Col> */}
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
