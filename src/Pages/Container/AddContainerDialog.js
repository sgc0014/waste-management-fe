import React, { useEffect, useState } from "react";
import GoogleCustomMap from "../../Components/Map/GoogleCustomMap";
import { useDispatch, useSelector } from "react-redux";
import { Col, Form } from "react-bootstrap";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect";
import GoogleSearchBox from "../../Components/Map/GoogleSearchBox";
import {
  addContainer,
  getAllContainers,
  getContainerDetails,
} from "../../API/Container/Container";
import { toast } from "react-toastify";
import {
  getLanguageBasedAlignmentTable,
  translate,
} from "../../helpers/common";
import {
  ALL_CONTAINER_TYPE,
  GET_ALL_CONTAINER_SUCCESS,
} from "../../Redux/Action/types";
import { validateContainerDetails } from "../../helpers/Validation";
import { CheckIsItAccessible } from "../../Helper";
import { CurrencyInput } from "../../Components/Currency";
import {
  Box,
  Checkbox,
  Divider,
  FormControlLabel,
  Typography,
} from "@mui/material";
import {
  allZoneByCustomer,
  getLinkedZone,
  getSingleZone,
} from "./../../Redux/Action/zoneAction";
import { getLocationByCustomer } from "./../../Redux/Action/locationAction";
import {
  getAllCitiesByCustomer,
  getCityDetails,
  getCityLinked,
} from "../../Redux/Action/cityAction.js";
import {
  allRegionByCustomer,
  getRegionLinked,
} from "@/Redux/Action/regionAction";
import { allSiteByCustomer, getSiteLinked } from "@/Redux/Action/siteAction";
import { getContainerTypeLimited } from "@/API/Container/ContainerType";

export const AddContainerDialog = (props) => {
  const [coords, setCoords] = useState({});
  const [form, setForm] = useState({
    sensor_gps: true,
    container_name: "",
    container_id: "",
    sensor_id: "",
    sim_id: "",
    code_id: "",
    container_type: null,
    city: null,
    zone: null,
    region: null,
    site: null,
    location: null,
    waste_fraction: null,
    address: "",
    collection_day: [],
    latitude: null,
    longitude: null,
    currency: "",
    full_alarm: "",
    empty_alarm: "",
    description: "",
  });
  const [address, setAddress] = useState("");
  const [geofenceRadius, setGeofenceRadius] = useState(500);
  const [types, setTypes] = useState([]);
  const [CustomersOptions, setCustomersOptions] = useState([]);
  const [VehicleCustomer, setVehicleCustomer] = useState([]);
  const [cities, setCities] = useState([]);
  const [zones, setZones] = useState([]);
  const [locations, setLocations] = useState([]);
  const [region, setRegion] = useState([]);
  const [site, setSite] = useState([]);
  const [wasteFractions, setWasteFractions] = useState([]);
  const [operationalStatus, setOperationalStatus] = useState([]);
  const [workPlan, setWorkPlan] = useState([]);
  const [customerGroups, setCustomerGroups] = useState([]);
  const [dayName, setDayName] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [disableSave, setDisableSave] = useState(false);
  const [locationBy, setLocationBy] = useState("");

  const { userDetails } = useSelector(
    (state) => state.authReducer
  );
  const { allRegion, Region, selectedRegionDetails } = useSelector(
    (state) => state.regionReducer
  );
  const { allSite, Sites, selectedSiteDetails } = useSelector(
    (state) => state.siteReducer
  );

  const { allContainerType } = useSelector((state) => state.containerReducer);
  const { Vehicles } = useSelector((state) => state.fleetReducer);
  const { Zones, allZone, singleZone } = useSelector(
    (state) => state.zoneReducer
  );
  const { Cities, allCity, selectedCityDetails } = useSelector(
    (state) => state.cityReducer
  );
  const { Locations, allLocationByCustomer } = useSelector(
    (state) => state.locationReducer
  );
  const { allWasteFractions, allOperationalStatus, allWorkPlan } = useSelector(
    (state) => state.containerReducer
  );
  const dispatch = useDispatch();
  const { AllCustomer } = useSelector((state) => state.userReducer);

  const getAddressFromLatLng = (latitude, longitude) => {
    var geocoder = new window.google.maps.Geocoder();
    var latlng = new window.google.maps.LatLng(latitude, longitude);
    geocoder.geocode({ latLng: latlng }, function (results, status) {
      if (status === window.google.maps.GeocoderStatus.OK) {
        if (results[0]) {
          var formattedAddress = results[0].formatted_address;
          setAddress(formattedAddress);
          setForm({ ...form, ["address"]: formattedAddress });
        } else {
          console.log("No results found");
        }
      } else {
        console.log("Geocoder failed due to: " + status);
      }
    });
  };

  useEffect(() => {
    if (form?.latitude && form?.longitude && locationBy === "") {
      getAddressFromLatLng(form.latitude, form?.longitude);
      setCoords({
        lat: parseFloat(form.latitude),
        lng: parseFloat(form.longitude),
      });
      setForm({
        ...form,
        geofence_radius: 0,
      });
      setLocationBy("latlng");
    }
  }, [form]);

  const onHandleChange = (name, value) => {
    setForm({ ...form, [name]: value });
  };
  const handleAssignTypes = (selectedTypeList = []) => {
    setTypes(selectedTypeList);

    const typeIds = selectedTypeList.map(
      (selectedTypeDetails) => selectedTypeDetails.id
    );
    setForm({ ...form, ["container_type"]: typeIds[0] });
  };
  const handleAssignCities = (selectedTypeList = []) => {
    setCities(selectedTypeList);
    setZones([]);
    setRegion([]);
    setSite([]);
    setLocations([]);
    setForm({ ...form, ["region"]: [], ["site"]: [], ["zone"]: [] });

    setForm({ ...form, ["city"]: selectedTypeList });
  };
  const handleAssignZones = (selectedZoneList = []) => {
    setZones(selectedZoneList);

    setForm({ ...form, ["zone"]: selectedZoneList });
  };

  const handleAssignLocations = (selectedLocationList = []) => {
    setLocations(selectedLocationList);

    const LocationIds = selectedLocationList.map(
      (selectedLocationDetails) => selectedLocationDetails.id
    );
    setForm({ ...form, ["location"]: LocationIds[0] });
  };
  const handleAssignRegion = (selectedZoneList = []) => {
    setRegion(selectedZoneList);
    setSite([]);
    setLocations([]);

    setForm({ ...form, ["region"]: selectedZoneList });
  };
  const handleAssignSite = (selectedZoneList = []) => {
    setSite(selectedZoneList);
    setLocations([]);

    setForm({ ...form, ["site"]: selectedZoneList });
  };
  const handleAssignWasteFractions = (selectedWasteFractionsList = []) => {
    setWasteFractions(selectedWasteFractionsList);

    const WasteFractionsIds = selectedWasteFractionsList.map(
      (selectedWasteFractionsDetails) => selectedWasteFractionsDetails.id
    );
    setForm({ ...form, ["waste_fraction"]: WasteFractionsIds[0] });
  };

  const handleAssignOperationalStatus = (
    selectedOperationalStatusList = []
  ) => {
    setOperationalStatus(selectedOperationalStatusList);

    const OperationalStatusIds = selectedOperationalStatusList.map(
      (selectedOperationalStatusDetails) => selectedOperationalStatusDetails.id
    );
    setForm({ ...form, ["operational_status"]: OperationalStatusIds[0] });
  };
  const handleAssignWorkPlan = (selectedWorkPlanList = []) => {
    setWorkPlan(selectedWorkPlanList);

    const WorkPlanIds = selectedWorkPlanList.map(
      (selectedWorkPlanDetails) => selectedWorkPlanDetails.id
    );
    setForm({ ...form, ["work_plan"]: WorkPlanIds[0] });
  };
  const handleAssignCustomer = (selectedCustomerList = []) => {
    setCustomerGroups(selectedCustomerList);

    const customerIds = selectedCustomerList.map(
      (selectedCustomerDetails) => selectedCustomerDetails.id
    );
    setForm({ ...form, ["customer"]: customerIds });
  };
  const handleAssignVehicle = (selectedVehicleList = []) => {
    setVehicles(selectedVehicleList);

    const VehicleIds = selectedVehicleList.map(
      (selectedVehicleDetails) => selectedVehicleDetails.id
    );
    setForm({ ...form, ["vehicles"]: VehicleIds });
  };
  const onHandleDayName = (day) => {
    let Days = [...dayName];
    if (Days.includes(day)) {
      let index = Days.indexOf(day);
      delete Days[index];
      Days = Days.filter((item) => item !== null);
    } else {
      Days.push(day);
    }
    setDayName(Days);
    setForm({ ...form, ["collection_day"]: Days });
  };

  const handleAddressCoords = (data) => {
    if (form?.address === "") {
      setLocationBy("");
    } else {
      setLocationBy("address");
    }
    setAddress(data.address);
    setCoords({ lat: data.lat, lng: data.lng });
    setForm({
      ...form,
      latitude: data.lat,
      longitude: data.lng,
      address: data.address,
      geofence_radius: 0,
    });
  };
  const setAllConatinersData = () => {
    props.setContainerOnAction();
  };
  const onSubmit = async (e) => {
    e.preventDefault();
    const validationStatus = await validateContainerDetails({
      ...form,
      cities,
      zones,
      region,
      site,
      locations,
      customer: VehicleCustomer,
    });
    if (validationStatus) {
      setDisableSave(true);
      form.geofence_radius = geofenceRadius;
      form["city"] = cities && !!cities?.length ? cities[0]?.id : null;
      form["zone"] = zones && !!zones?.length ? zones[0]?.id : null;
      form["region"] = region && !!region?.length ? region[0]?.id : null;
      form["site"] = site && !!site?.length ? site[0]?.id : null;
      form["customer"] = VehicleCustomer?.map((item) => item?.id);

      addContainer(form)
        .then((res) => {
          setAllConatinersData();
          toast.success("Successfully Container added!!");
          props?.onHide();
        })
        .catch((err) => {
          setDisableSave(false);
          toast.error(
            (Object.keys(err?.response?.data)[0] === "detail"
              ? err?.response?.data?.detail
              : Object.keys(err?.response?.data)[0] +
                ": " +
                err?.response?.data[Object.keys(err?.response?.data)[0]][0]) ||
              "Something went wrong. Please try again!!"
          );
        });
    }
  };
  useEffect(() => {
    let temp = [];
    AllCustomer?.results?.forEach((data) => {
      temp.push({
        id: data.id,
        name: data.customer_name,
      });
    });
    setCustomersOptions(temp);
  }, [AllCustomer]);

  useEffect(() => {
    if (VehicleCustomer && VehicleCustomer.length) {
      const customerIds = VehicleCustomer.map((customer) => customer.id); 
      setZones([]);
      setCities([]);
      setSite([]);
      setRegion([]);
      setTypes([]);
      setForm({
        ...form,
        ["region"]: [],
        ["site"]: [],
        ["zone"]: [],
        ["city"]: [],
        ["container_type"]: [],
      });

      dispatch(allZoneByCustomer(customerIds));
      dispatch(getLocationByCustomer(customerIds.join(",")));
      dispatch(getAllCitiesByCustomer(customerIds));
      dispatch(allRegionByCustomer(customerIds));
      dispatch(allSiteByCustomer(customerIds));
      dispatch(allSiteByCustomer(customerIds));
    }
    const customerIds = VehicleCustomer.map((customer) => customer.id);

    getContainerTypeLimited(customerIds ? customerIds.join(",") : null)
      .then((response) => {
        dispatch({
          type: ALL_CONTAINER_TYPE,
          payload: response?.data,
        });
      })
      .catch((error) => {});
  }, [VehicleCustomer]);

  useEffect(() => {
    if (cities && cities.length) {
      const cityIds = cities.map((v) => v.id);
      const zoneIds = zones.map((v) => v.id);
      const customerIds = VehicleCustomer.map((customer) => customer.id);

      dispatch(getCityLinked(cityIds, customerIds));
      !!zoneIds.length && dispatch(getLinkedZone(zoneIds, customerIds));
    }
  }, [cities]);

  useEffect(() => {
    if (zones && zones.length) {
      const cityIds = cities.map((v) => v.id);
      const zoneIds = zones.map((v) => v.id);
      const customerIds = VehicleCustomer.map((customer) => customer.id);

      !!cityIds.length && dispatch(getCityLinked(cityIds, customerIds));
      dispatch(getLinkedZone(zoneIds, customerIds));
    }
  }, [zones]);

  useEffect(() => {
    if (site && site.length) {
      const siteIds = site.map((v) => v.id);
      const customerIds = VehicleCustomer.map((customer) => customer.id);

      !!siteIds.length && dispatch(getSiteLinked(siteIds, customerIds));
    }
  }, [site]);

  useEffect(() => {
    if (region && region.length) {
      const regionIds = region.map((v) => v.id);
      const customerIds = VehicleCustomer.map((customer) => customer.id);

      !!regionIds.length && dispatch(getRegionLinked(regionIds, customerIds));
    }
  }, [region]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="popblock fade new-wastemgmt-model modal show"
      tabIndex="-1"
    >
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <div className="modal-title h4">
              {translate("Add_New_Container")}
            </div>
            <button
              type="button"
              className="btn-close"
              aria-label="Close"
              style={
                localStorage.getItem("language") === "he" ? { margin: "0" } : {}
              }
              onClick={props?.onHide}
            ></button>
          </div>
          <div
            className="modal-body"
            dir={localStorage.getItem("language") === "he" ? "rtl" : "ltr"}
          >
            <form className="">
              <div className="row">
                <div className="col-lg-6">
                  <div
                    className="mb-3"
                    style={getLanguageBasedAlignmentTable()}
                  >
                    <label className="form-label">
                      {translate("Container Name")}
                      <span className="require-star">*</span>
                    </label>
                    <input
                      placeholder=""
                      type="text"
                      name="container_name"
                      id=""
                      className="form-control"
                      value={form?.container_name}
                      onChange={(e) =>
                        onHandleChange(e.target.name, e.target.value)
                      }
                    />
                  </div>
                </div>

                <div className="col-lg-6">
                  <div
                    className="mb-3"
                    style={getLanguageBasedAlignmentTable()}
                  >
                    <Form.Label>
                      {translate("Type")}
                      <span className="require-star">*</span>
                    </Form.Label>
                    <CustomMultiSelect
                      singleSelect
                      options={allContainerType?.results}
                      displayValue={"name"}
                      selectedValues={types}
                      onSelect={(data) => handleAssignTypes(data)}
                      onRemove={(data) => handleAssignTypes(data)}
                    />
                  </div>
                </div>
                <div className="col-lg-6">
                  <div
                    className="mb-3"
                    style={getLanguageBasedAlignmentTable()}
                  >
                    <Form.Label>{translate("Waste_Fraction")}</Form.Label>
                    <CustomMultiSelect
                      singleSelect
                      options={allWasteFractions}
                      displayValue={"title"}
                      selectedValues={wasteFractions}
                      onSelect={(data) => handleAssignWasteFractions(data)}
                      onRemove={(data) => handleAssignWasteFractions(data)}
                    />
                  </div>
                </div>
                <div className="col-lg-6"></div>
                <div className="col-lg-6">
                  <div
                    className="mb-3"
                    style={getLanguageBasedAlignmentTable()}
                  >
                    <label className="form-label">
                      {translate("Container_ID")}
                      <span className="require-star">*</span>
                    </label>
                    <input
                      placeholder=""
                      type="text"
                      name="container_id"
                      id=""
                      className="form-control"
                      value={form?.container_id}
                      onChange={(e) =>
                        onHandleChange(e.target.name, e.target.value)
                      }
                    />
                  </div>
                </div>

                <div className="col-lg-6">
                  <div
                    className="mb-3"
                    style={getLanguageBasedAlignmentTable()}
                  >
                    <label className="form-label">
                      {translate("Sensor_ID")}
                      <span className="require-star">*</span>
                    </label>
                    <input
                      placeholder=""
                      name="sensor_id"
                      type="name"
                      id=""
                      className="form-control"
                      value={form?.sensor_id}
                      onChange={(e) =>
                        onHandleChange(e.target.name, e.target.value)
                      }
                    />
                  </div>
                </div>
                <div className="col-lg-6">
                  <div
                    className="mb-3"
                    style={getLanguageBasedAlignmentTable()}
                  >
                    <label className="form-label">{translate("Code ID")}</label>
                    <input
                      placeholder=""
                      type="text"
                      name="code_id"
                      id=""
                      className="form-control"
                      value={form?.code_id}
                      onChange={(e) =>
                        onHandleChange(e.target.name, e.target.value)
                      }
                    />
                  </div>
                </div>

                <div className="col-lg-6">
                  <div
                    className="mb-3"
                    style={getLanguageBasedAlignmentTable()}
                  >
                    <label className="form-label">{translate("Sim_ID")}</label>
                    <input
                      placeholder=""
                      name="sim_id"
                      type="name"
                      id=""
                      className="form-control"
                      value={form?.sim_id}
                      onChange={(e) =>
                        onHandleChange(e.target.name, e.target.value)
                      }
                    />
                  </div>
                </div>

                <div className="col-lg-6">
                  <div
                    className="mb-3"
                    style={getLanguageBasedAlignmentTable()}
                  >
                    <label className="form-label">
                      {translate("Collection Cost")}
                      <span className="require-star"></span>
                    </label>
                    <div className="d-flex">
                      <div className="col-lg-6">
                        <input
                          placeholder=""
                          type="number"
                          name="collection_cost"
                          id=""
                          className="form-control"
                          value={form?.collection_cost}
                          onChange={(e) =>
                            onHandleChange(
                              e.target.name,
                              Number.parseFloat(e.target.value)
                            )
                          }
                        />
                      </div>
                      <div className="col-lg-1"></div>
                      <div className="col-lg-5">
                        <CurrencyInput
                          currency={form?.currency}
                          setCurrency={(key, value) =>
                            onHandleChange(key, value)
                          }
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-lg-3">
                  <div
                    className="mb-3"
                    style={getLanguageBasedAlignmentTable()}
                  >
                    <label className="form-label">
                      {translate("Full Alarm")}
                      <span className="require-star">*</span>
                    </label>
                    <div className="input-container">
                      <input
                        placeholder=""
                        name="full_alarm"
                        type="number"
                        min="1"
                        max="100"
                        className="form-control"
                        value={form?.full_alarm}
                        onChange={(e) =>
                          onHandleChange(
                            e.target.name,
                            Number.parseFloat(e.target.value)
                          )
                        }
                      />
                      <span className="">%</span>
                    </div>
                  </div>
                </div>

                <div className="col-lg-3">
                  <div
                    className="mb-3"
                    style={getLanguageBasedAlignmentTable()}
                  >
                    <label className="form-label">
                      {translate("Empty Alarm")}
                      <span className="require-star">*</span>
                    </label>
                    <div className="input-container">
                      <input
                        placeholder=""
                        name="empty_alarm"
                        type="number"
                        min="1"
                        max="100"
                        className="form-control"
                        value={form?.empty_alarm}
                        onChange={(e) =>
                          onHandleChange(
                            e.target.name,
                            Number.parseFloat(e.target.value)
                          )
                        }
                      />
                      <span className="">%</span>
                    </div>
                  </div>
                </div>

                <div className="col-lg-12">
                  <div
                    className="mb-3"
                    style={getLanguageBasedAlignmentTable()}
                  >
                    <label
                      className="form-label gps"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                      }}
                    >
                      <>
                        {translate("Container_Geolocation")}
                        <span className="require-star">*</span>
                      </>

                      <Box>
                        <FormControlLabel
                          label={
                            <Typography fontSize={"14px"} fontWeight={"500"}>
                              {translate("Sensor GPS")}
                            </Typography>
                          }
                          control={
                            <Checkbox
                              color="primary"
                              size="small"
                              name="sensor_gps"
                              checked={form.sensor_gps}
                              onChange={(e) => {
                                onHandleChange("sensor_gps", !form.sensor_gps);
                              }}
                              inputProps={{ "aria-label": "controlled" }}
                            />
                          }
                        />
                      </Box>
                    </label>
                    <div className="row">
                      <div className="col-lg-6">
                        <div
                          className="mb-3"
                          style={getLanguageBasedAlignmentTable()}
                        >
                          <input
                            placeholder={translate("Container Lat")}
                            name="latitude"
                            type="name"
                            id=""
                            className="form-control"
                            value={form?.latitude}
                            onChange={(e) => {
                              onHandleChange(e.target.name, e.target.value);
                              if (
                                e.target.value === "" &&
                                form?.longitude === ""
                              ) {
                                setLocationBy("");
                              }
                            }}
                            readOnly={locationBy === "address"}
                          />
                        </div>
                      </div>
                      <div className="col-lg-6">
                        <div
                          className="mb-3"
                          style={getLanguageBasedAlignmentTable()}
                        >
                          <input
                            placeholder={translate("Container Lng")}
                            name="longitude"
                            type="name"
                            id=""
                            className="form-control"
                            value={form?.longitude}
                            onChange={(e) => {
                              onHandleChange(e.target.name, e.target.value);
                              if (
                                e.target.value === "" &&
                                form?.longitude === ""
                              ) {
                                setLocationBy("");
                              }
                            }}
                            readOnly={locationBy === "address"}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-12">
                  <div
                    className="mb-3"
                    style={getLanguageBasedAlignmentTable()}
                  >
                    <label className="form-label">
                      {translate("Container_Map_Address")}
                      <span className="require-star">*</span>
                    </label>
                    <div className="CustomMultiSelect_custom_select_box__Dw+CY">
                      <div className="CustomMultiSelect_selected_item_list__PLbn2"></div>
                      <GoogleSearchBox
                        handleAddressCoords={handleAddressCoords}
                        address={address}
                        setAddress={setAddress}
                        disabled={locationBy === "latlng"}
                      />
                    </div>
                  </div>
                </div>
                <Col lg={12} className="my-3">
                  <label className="form-label">
                    {translate("Geofence_radius Alarm")}
                  </label>
                  <input
                    placeholder={translate("Geofence_radius")}
                    name="geofenceRadius"
                    type="number"
                    id=""
                    min="0"
                    className="form-control"
                    value={geofenceRadius}
                    onChange={(e) => {
                      const inputValue = parseInt(e.target.value, 10);
                      if (/^\d+$/.test(inputValue)) {
                        // Round off the number and set the state
                        setGeofenceRadius(Math.round(parseInt(inputValue, 10)));
                      } else {
                        // If the input is not a valid positive integer without a decimal point, you can handle it accordingly
                        // Here, I'm setting it to 0 as an example, but you can adjust this based on your requirements.
                        setGeofenceRadius(0);
                      }
                    }}
                  />
                </Col>
                <Col lg={6} className="my-3">
                  <p className="model-text-details">
                    {translate(
                      `The_geofence_radius_is_used_to_determine_the_location_entries_that_are_associated_to_this_place.`
                    )}
                  </p>
                </Col>
                {/* <p className="map-container">
                  Drag n’ drop the pin on map to select address
                </p> */}
                <div className="map-view">
                  <div className="map-control">
                    <GoogleCustomMap
                      type="location"
                      coords={coords}
                      address={address}
                      geofenceRadius={geofenceRadius}
                      containerMarker
                    />
                  </div>
                </div>
                <div className="col-lg-12 mt-9">
                  <Divider />
                </div>
                <div className="col-lg-12">
                  <div
                    className="working-schedule-text mt-3"
                    style={getLanguageBasedAlignmentTable()}
                  >
                    <label className="form-label">
                      {translate("WORKING_AREA")}
                    </label>
                  </div>
                </div>

                {CheckIsItAccessible("assignCustomer", "customer") && (
                  <div
                    className="col-lg-12 mb-3"
                    style={getLanguageBasedAlignmentTable()}
                  >
                    <label className="form-label">
                      {translate("Customer(s)")}
                      <span className="require-star">*</span>
                    </label>
                    <CustomMultiSelect
                      options={CustomersOptions}
                      displayValue="name"
                      selectedValues={VehicleCustomer}
                      onSelect={(data) => setVehicleCustomer(data)}
                      onRemove={(data) => setVehicleCustomer(data)}
                    />
                  </div>
                )}
                <div className="col-lg-6">
                  <div
                    className="mb-3 "
                    style={getLanguageBasedAlignmentTable()}
                  >
                    <Form.Label>{translate("City")}</Form.Label>
                    <CustomMultiSelect
                      singleSelect
                      options={
                        zones.length !== 0
                          ? singleZone?.results?.linked_cities
                          :  region.length !== 0
                          ? selectedRegionDetails?.results?.linked_cities :
                          
                          customerGroups.length === 0
                          ? Cities
                          : allCity?.results
                      }
                      displayValue={"name"}
                      selectedValues={cities}
                      onSelect={(data) => {
                        if (
                          CheckIsItAccessible("assignCustomer", "customer") &&
                          VehicleCustomer.length === 0
                        ) {
                          toast.error("Please select a customer.");
                          return;
                        }
                        if (
                          zones.length !== 0 ||
                          region.length !== 0 ||
                          site.length !== 0
                        ) {
                          toast.error(
                            "You can either select city or region or site."
                          );
                          return;
                        }

                        handleAssignCities(data);
                      }}
                      onRemove={(data) => {
                        handleAssignCities(data);
                      }}
                      onIt={true}
                    />
                  </div>
                </div>
                <div className="col-lg-6">
                  <div
                    className="mb-3"
                    style={getLanguageBasedAlignmentTable()}
                  >
                    <Form.Label>{translate("Zone")}</Form.Label>
                    <CustomMultiSelect
                      singleSelect
                      options={
                        cities.length !== 0
                          ? selectedCityDetails?.results?.linked_zones
                          :region.length !== 0
                          ? selectedRegionDetails?.results?.linked_zones 
                          : VehicleCustomer.length === 0
                          ? Zones
                          : allZone
                      }
                      displayValue={"name"}
                      selectedValues={zones}
                      onSelect={(data) => {
                        if (
                          CheckIsItAccessible("assignCustomer", "customer") &&
                          VehicleCustomer.length === 0
                        ) {
                          toast.error("Please select a customer.");
                          return;
                        }
                        if (
                          cities.length !== 0 ||
                          region.length !== 0 ||
                          site.length !== 0
                        ) {
                          toast.error(
                            "You can either select city or region or site."
                          );
                          return;
                        }
                        handleAssignZones(data);
                      }}
                      onRemove={(data) => {
                        handleAssignZones(data);
                      }}
                      onIt={true}
                    />
                  </div>
                </div>
                <div className="col-lg-6">
                  <div
                    className="mb-3"
                    style={getLanguageBasedAlignmentTable()}
                  >
                    <Form.Label>{translate("Link Region")}</Form.Label>
                    <CustomMultiSelect
                      singleSelect
                      options={
                        zones.length !== 0
                          ? singleZone?.results?.linked_regions
                          : cities.length !== 0
                          ? selectedCityDetails?.results?.linked_regions
                          : customerGroups.length === 0
                          ? Region
                          : allRegion?.results
                      }
                      displayValue={"name"}
                      selectedValues={region}
                      onSelect={(data) => {
                        if (
                          CheckIsItAccessible("assignCustomer", "customer") &&
                          VehicleCustomer.length === 0
                        ) {
                          toast.error("Please select a customer.");
                          return;
                        }
                        if (
                          region.length !== 0 ||
                          zones.length !== 0 ||
                          site.length !== 0
                        ) {
                          toast.error(
                            "You can either select city or region or site."
                          );
                          return;
                        }
                        handleAssignRegion(data);
                      }}
                      onRemove={(data) => {
                        handleAssignRegion(data);
                      }}
                      onIt={true}
                    />
                  </div>
                </div>
                <div className="col-lg-3">
                  <div
                    className="mb-3"
                    style={getLanguageBasedAlignmentTable()}
                  >
                    <Form.Label>{translate("Link Site")}</Form.Label>
                    <CustomMultiSelect
                      singleSelect
                      options={
                        region.length !== 0
                          ? selectedRegionDetails?.results?.linked_sites
                          : zones.length !== 0
                          ? singleZone?.results?.linked_sites
                          : cities.length !== 0
                          ? selectedCityDetails?.results?.linked_sites
                          : customerGroups.length === 0
                          ? Sites
                          : allSite?.results
                      }
                      displayValue={"name"}
                      selectedValues={site}
                      onSelect={(data) => {
                        if (
                          CheckIsItAccessible("assignCustomer", "customer") &&
                          VehicleCustomer.length === 0
                        ) {
                          toast.error("Please select a customer.");
                          return;
                        }
                        if (
                          zones.length !== 0 ||
                          region.length !== 0 ||
                          cities.length !== 0
                        ) {
                          toast.error(
                            "You can either select city or region or site."
                          );
                          return;
                        }
                        handleAssignSite(data);
                      }}
                      onIt={true}
                      onRemove={(data) => {
                        handleAssignSite(data);
                      }}
                    />
                  </div>
                </div>
                <div className="col-lg-3">
                  <div
                    className="mb-3"
                    style={getLanguageBasedAlignmentTable()}
                  >
                    <Form.Label>{translate("Location")}</Form.Label>
                    <CustomMultiSelect
                      singleSelect
                      options={
                        site.length !== 0
                          ? selectedSiteDetails?.results?.linked_locations
                          : region.length !== 0
                          ? selectedRegionDetails?.results?.linked_locations
                          : cities.length !== 0
                          ? selectedCityDetails?.results?.linked_locations
                          : VehicleCustomer.length === 0
                          ? Locations
                          : allLocationByCustomer
                      }
                      displayValue={"name"}
                      selectedValues={locations}
                      onSelect={(data) => handleAssignLocations(data)}
                      onRemove={(data) => handleAssignLocations(data)}
                      onIt={true}
                    />
                  </div>
                </div>

                {/* <div className="form-floating col-lg-12">
                  <textarea
                    placeholder="Short Description Here (50 words)"
                    id="floatingTextarea2"
                    className="form-control"
                  ></textarea>
                  <label htmlFor="floatingTextarea2"></label>
                </div> */}
                {/* <div className="col-lg-12">
                  <div className="mb-3"  style={getLanguageBasedAlignmentTable()}>
                    <label className="form-label">
                      {translate("Linked_Vehicle(S)")}
                    </label>
                    <div className="CustomMultiSelect_custom_select_box__Dw+CY">
                      <div className="CustomMultiSelect_selected_item_list__PLbn2"></div>
                      <CustomMultiSelect
                        options={Vehicles}
                        displayValue={"vehicle_name"}
                        selectedValues={vehicles}
                        onSelect={(data) => handleAssignVehicle(data)}
                        onRemove={(data) => handleAssignVehicle(data)}
                      />
                    </div>
                  </div>
                </div> */}
                {/* {CheckIsItAccessible("assignCustomer", "customer") && (
                  <div className="col-lg-12">
                    <div className="mb-3"  style={getLanguageBasedAlignmentTable()}>
                      <label className="form-label">
                        {translate("Linked_Customer(S)")}
                      </label>
                      <div className="CustomMultiSelect_custom_select_box__Dw+CY">
                        <div className="CustomMultiSelect_selected_item_list__PLbn2"></div>
                        <CustomMultiSelect
                          options={AllCustomer?.results}
                          displayValue={"customer_name"}
                          selectedValues={customerGroups}
                          onSelect={(data) => handleAssignCustomer(data)}
                          onRemove={(data) => handleAssignCustomer(data)}
                        />
                      </div>
                    </div>
                  </div>
                )} */}
                {/* <div className="col-lg-6 pe-2 ">
                  <div className="mb-3"  style={getLanguageBasedAlignmentTable()}>
                    <Form.Label>{translate("Operational_Status")}</Form.Label>
                    <CustomMultiSelect
                      singleSelect
                      options={allOperationalStatus}
                      displayValue={"title"}
                      selectedValues={operationalStatus}
                      onSelect={(data) => handleAssignOperationalStatus(data)}
                      onRemove={(data) => handleAssignOperationalStatus(data)}
                    />
                  </div>
                </div> */}

                {/* <div className="col-lg-12">
                  <div className="working-schedule-text mt-3">
                    <p>{translate("workplan")}</p>
                  </div>
                  <div className="mb-3 row">
                    <div className="col-lg-6">
                      <div className="mb-3"  style={getLanguageBasedAlignmentTable()}>
                        <Form.Label>{translate("Work_Plan")}</Form.Label>
                        <CustomMultiSelect
                          singleSelect
                          options={allWorkPlan}
                          displayValue={"title"}
                          selectedValues={workPlan}
                          onSelect={(data) => handleAssignWorkPlan(data)}
                          onRemove={(data) => handleAssignWorkPlan(data)}
                        />
                      </div>
                    </div>
                    <div className="my-3 col-lg-6">
                      <p className="model-text-details">
                        {translate("Edit_New_Workplan")}{" "}
                      </p>
                    </div>
                  </div>
                </div> */}
                {/* <div className="col-lg-6">
                  <div className="mb-3"  style={getLanguageBasedAlignmentTable()}>
                    <label className="form-label">
                      {translate("Container_Collection_Days")}
                    </label>
                    <div className="col-lg-12">
                      <ul className="weekblock">
                        <li
                          className={
                            dayName.includes("sunday")
                              ? "week-item active"
                              : "week-item"
                          }
                          onClick={() => onHandleDayName("sunday")}
                        >
                          <span className="week-link">{translate("S")}</span>
                        </li>
                        <li
                          className={
                            dayName.includes("monday")
                              ? "week-item active"
                              : "week-item"
                          }
                          onClick={() => onHandleDayName("monday")}
                        >
                          <span className="week-link">{translate("M")}</span>
                        </li>
                        <li
                          className={
                            dayName.includes("tuesday")
                              ? "week-item active"
                              : "week-item"
                          }
                          onClick={() => onHandleDayName("tuesday")}
                        >
                          <span className="week-link">{translate("T")}</span>
                        </li>
                        <li
                          className={
                            dayName.includes("wednesday")
                              ? "week-item active"
                              : "week-item"
                          }
                          onClick={() => onHandleDayName("wednesday")}
                        >
                          <span className="week-link">{translate("W")}</span>
                        </li>
                        <li
                          className={
                            dayName.includes("thursday")
                              ? "week-item active"
                              : "week-item"
                          }
                          onClick={() => onHandleDayName("thursday")}
                        >
                          <span className="week-link">{translate("T")}</span>
                        </li>
                        <li
                          className={
                            dayName.includes("friday")
                              ? "week-item active"
                              : "week-item"
                          }
                          onClick={() => onHandleDayName("friday")}
                        >
                          <span className="week-link">{translate("F")}</span>
                        </li>
                        <li
                          className={
                            dayName.includes("saturday")
                              ? "week-item active"
                              : "week-item"
                          }
                          onClick={() => onHandleDayName("saturday")}
                        >
                          <span className="week-link">{translate("S")}</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div> */}
                <div className="col-lg-12">
                  <div
                    className="mb-3"
                    style={getLanguageBasedAlignmentTable()}
                  >
                    <label className="form-label">
                      {translate("Description")}
                      {/* <span className="require-star">*</span> */}
                    </label>
                    <textarea
                      placeholder={translate(
                        "Short Description Here(50 words)"
                      )}
                      type="text"
                      name="description"
                      id=""
                      rows="5"
                      className="form-control"
                      value={form?.description}
                      onChange={(e) =>
                        onHandleChange(e.target.name, e.target.value)
                      }
                    />
                  </div>
                </div>
              </div>
            </form>
          </div>
          <div className="modal-footer">
            <div className="model-footer-left">
              <button
                type="button"
                onClick={props?.onHide}
                className="btn-null btn"
              >
                {translate("Cancel")}
              </button>
            </div>
            <div className="model-footer-right">
              <button
                type="button"
                onClick={onSubmit}
                className="btn-fill btn"
                disabled={disableSave}
              >
                {translate("Save")}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
