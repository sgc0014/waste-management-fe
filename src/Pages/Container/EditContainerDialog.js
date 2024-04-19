import React, { useEffect, useState } from "react";
import GoogleCustomMap from "../../Components/Map/GoogleCustomMap";
import { useDispatch, useSelector } from "react-redux";
import { Col, Form } from "react-bootstrap";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect";
import GoogleSearchBox from "../../Components/Map/GoogleSearchBox";
import {
  DeleteSingleContainer,
  addContainer,
  getAllContainers,
  getContainerDetails,
  updateSingleContainer,
} from "../../API/Container/Container";
import { toast } from "react-toastify";
import { translate } from "../../helpers/common";
import {
  ALL_CONTAINER_TYPE,
  Add_CONTAINER,
  DELETE_SINGLE_CONTAINER_SUCCESS,
  GET_ALL_CONTAINER_SUCCESS,
  REMOVE_CONTAINER,
  UPDATE_CONATINER,
} from "../../Redux/Action/types";
import { validateContainerDetails } from "../../helpers/Validation";
import { CheckIsItAccessible } from "../../Helper";
import DeleteAllContainerModal from "./DeleteAllContainerModal";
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

export const EditContainerDialog = (props) => {
  console.log("props==>", props);
  const [form, setForm] = useState({
    sensor_gps: props?.singleContainer?.sensor_gps ?? true,
    container_name: props?.singleContainer?.container_name ?? "",
    container_id: props?.singleContainer?.container_id ?? "",
    sensor_id: props?.singleContainer?.sensor_id ?? "",
    sim_id: props?.singleContainer?.sim_id ?? "",
    code_id: props?.singleContainer?.code_id ?? "",
    container_type: props?.singleContainer?.container_type ?? null,
    city:
      (props?.singleContainer?.link_city
        ? [props?.singleContainer?.link_city]
        : []) ?? [],
    zone:
      (props?.singleContainer?.link_zone
        ? [props?.singleContainer?.link_zone]
        : []) ?? [],
    region:
      (props?.singleContainer?.link_region
        ? [props?.singleContainer?.link_region]
        : []) ?? [],
    site:
      (props?.singleContainer?.link_site
        ? [props?.singleContainer?.link_site]
        : []) ?? [],
    location:
      (props?.singleContainer?.link_location
        ? [props?.singleContainer?.link_location]
        : []) ?? [],
    waste_fraction: props?.singleContainer?.waste_fraction
      ? [props?.singleContainer?.waste_fraction?.id]
      : null,
    address: props?.singleContainer?.address ?? "",
    // collection_day: props?.singleContainer?.collection_day ?? [],
    latitude: props?.singleContainer?.latitude ?? null,
    longitude: props?.singleContainer?.longitude ?? null,
    currency: props?.singleContainer?.currency ?? "",
    full_alarm: props?.singleContainer?.full_alarm ?? "",
    empty_alarm: props?.singleContainer?.empty_alarm ?? "",
    description: props?.singleContainer?.description ?? "",
  });
  console.log("props==>", form);

  const [coords, setCoords] = useState({
    lat: props?.singleContainer?.latitude
      ? parseFloat(Number(props?.singleContainer?.latitude).toFixed(6))
      : "",
    lng: props?.singleContainer?.latitude
      ? parseFloat(Number(props?.singleContainer?.longitude).toFixed(6))
      : "",
  });
  const [ShowMultipleDeleteModal, setShowMultipleDeleteModal] = useState(false);
  const [address, setAddress] = useState(form?.address);
  const [geofenceRadius, setGeofenceRadius] = useState(
    (props?.singleContainer?.geofence_radius
      ? props?.singleContainer?.geofence_radius
      : 500) ?? 500
  );
  const [types, setTypes] = useState([form?.container_type]);
  const [CustomersOptions, setCustomersOptions] = useState([]);
  const [VehicleCustomer, setVehicleCustomer] = useState(
    props?.singleContainer.customer && !!props?.singleContainer.customer.length
      ? props?.singleContainer.customer
      : []
  );
  const [region, setRegion] = useState(form?.region ?? []);
  const [site, setSite] = useState(form?.site ?? []);
  const [cities, setCities] = useState(form?.city ?? []);
  console.log("props==>", cities);

  const [zones, setZones] = useState(form?.zone ?? []);
  const [locations, setLocations] = useState(form?.location);
  const [wasteFractions, setWasteFractions] = useState(
    props?.singleContainer?.waste_fraction
      ? [props?.singleContainer?.waste_fraction]
      : []
  );
  const [operationalStatus, setOperationalStatus] = useState([
    form?.operational_status,
  ]);
  const [workPlan, setWorkPlan] = useState([form?.work_plan]);
  const [customerGroups, setCustomerGroups] = useState(
    props?.singleContainer.customer && !!props?.singleContainer.customer.length
      ? props?.singleContainer.customer
      : []
  );
  const [dayName, setDayName] = useState(form?.collection_day);
  const [vehicles, setVehicles] = useState(form?.vehicles);
  const { allContainerType, allContainers } = useSelector(
    (state) => state.containerReducer
  );
  const { Vehicles } = useSelector((state) => state.fleetReducer);
  const { Zones, allZone ,singleZone} = useSelector((state) => state.zoneReducer);
  const { Cities, allCity, selectedCityDetails } = useSelector(
    (state) => state.cityReducer
  );

  const { allRegion, Region, selectedRegionDetails } = useSelector(
    (state) => state.regionReducer
  );
  const { allSite, Sites, selectedSiteDetails } = useSelector(
    (state) => state.siteReducer
  );
  const { Locations, allLocationByCustomer } = useSelector(
    (state) => state.locationReducer
  );
  const { AllCustomer } = useSelector((state) => state.userReducer);
  const { allWasteFractions, allOperationalStatus, allWorkPlan } = useSelector(
    (state) => state.containerReducer
  );
  const dispatch = useDispatch();

  const onHandleChange = (name, value) => {
    setForm({ ...form, [name]: value });
  };

  const hanndleLatLongChange = (name, value) => {
    if (name === "latitude") {
      setCoords({ ...coords, lat: parseFloat(value) || "" });
    }
    if (name === "longitude") {
      setCoords({ ...coords, lng: parseFloat(value) || "" });
    }
    setForm({ ...form, [name]: value });
  };

  const handleAssignTypes = (selectedTypeList = []) => {
    setTypes(selectedTypeList);
    setForm({
      ...form,
      container_type: selectedTypeList.length ? selectedTypeList[0] : null,
    });
  };
  const handleAssignCities = (selectedTypeList = []) => {
    setCities(selectedTypeList);
    setZones([]);
    setRegion([]);
    setSite([]);
    setLocations([]);
    setForm({
      ...form,
      city: selectedTypeList.length ? selectedTypeList[0] : null,
      zone: [],
      region: [],
      site: [],
      location: [],
    });
  };
  const handleAssignZones = (selectedZoneList = []) => {
    setZones(selectedZoneList);
    setForm({
      ...form,
      zone: selectedZoneList.length ? selectedZoneList[0] : null,
    });
  };
  const handleAssignLocations = (selectedLocationList = []) => {
    setLocations(selectedLocationList);
    setForm({
      ...form,
      location: selectedLocationList.length ? selectedLocationList[0] : null,
    });
  };
  const handleAssignWasteFractions = (selectedWasteFractionsList = []) => {
    setWasteFractions(selectedWasteFractionsList ?? []);
    const OperationalStatusIds = selectedWasteFractionsList.map(
      (selectedOperationalStatusDetails) => selectedOperationalStatusDetails?.id
    );
    console.log(
      "selectedWasteFractionsList",
      selectedWasteFractionsList,
      OperationalStatusIds
    );

    setForm({
      ...form,
      waste_fraction: OperationalStatusIds ?? [],
    });
  };
  const handleAssignRegion = (selectedZoneList = []) => {
    setRegion(selectedZoneList);
    setSite([]);
    setLocations([]);
    const ZoneIds = selectedZoneList.map(
      (selectedZoneDetails) => selectedZoneDetails.id
    );
    setForm({ ...form, ["region"]: ZoneIds, site: [], location: [] });
  };
  const handleAssignSite = (selectedZoneList = []) => {
    setSite(selectedZoneList);
    setLocations([]);

    const ZoneIds = selectedZoneList.map(
      (selectedZoneDetails) => selectedZoneDetails.id
    );
    setForm({ ...form, ["site"]: ZoneIds, location: [] });
  };
  const handleAssignOperationalStatus = (
    selectedOperationalStatusList = []
  ) => {
    setOperationalStatus(selectedOperationalStatusList);
    setForm({
      ...form,
      operational_status: selectedOperationalStatusList[0],
    });
  };
  const handleAssignWorkPlan = (selectedWorkPlanList = []) => {
    setWorkPlan(selectedWorkPlanList);
    setForm({ ...form, work_plan: selectedWorkPlanList[0] });
  };
  const handleAssignCustomer = (selectedCustomerList = []) => {
    setCustomerGroups(selectedCustomerList);
    setForm({ ...form, customer: selectedCustomerList });
  };
  const handleAssignVehicle = (selectedVehicleList = []) => {
    setVehicles(selectedVehicleList);
    setForm({ ...form, vehicles: selectedVehicleList });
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
    setForm({ ...form, collection_day: Days });
  };

  const handleAddressCoords = (data) => {
    setAddress(data.address);
    setCoords({ lat: data.lat, lng: data.lng });
    setForm({
      ...form,
      latitude: data.lat,
      longitude: data.lng,
      address: data.address,
    });
  };
  useEffect(() => {
    if (coords?.lat && coords?.lng) {
      getAddressFromLatLng(coords?.lat, coords?.lng);
    }
  }, [coords]);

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

  const setAllConatinersData = () => {
    props.setContainerOnAction();
  };
  const onHandleSubmit = (e) => {
    form.geofence_radius = geofenceRadius;
    const DeepCopy = JSON.parse(JSON.stringify(form));
    const validationStatus = validateContainerDetails({
      ...DeepCopy,
      cities,
      zones,
      region,
      site,
      locations,
      customer: VehicleCustomer,
    });
    if (validationStatus) {
      e.preventDefault();
      const customer = [];
      const vehicle = [];
      const formData = { ...form };
      console.log("before>>>", formData, form);
      console.log("cities>>>", cities, [cities[0]?.id]);
      formData["container_type"] = types[0];
      formData["city"] = cities && !!cities?.length ? cities[0]?.id : null;
      formData["zone"] = zones && !!zones?.length ? zones[0]?.id : null;
      formData["region"] = region && !!region?.length ? region[0]?.id : null;
      formData["site"] = site && !!site?.length ? site[0]?.id : null;
      formData["location"] = locations.length ? locations[0] : null;
      // formData["waste_fraction"] = wasteFractions.length
      //   ? wasteFractions[0]
      //   : null;
      // formData["operational_status"] = operationalStatus.length
      //   ? operationalStatus[0]
      //   : null;
      // formData["work_plan"] = workPlan.length ? workPlan[0] : null;
      // formData["collection_day"] = dayName;
      formData["customer"] = customer;
      // formData["vehicles"] = vehicle;
      formData["container_type"] = form?.container_type?.id ?? null;
      formData["location"] = form?.location?.id ?? null;
      formData["waste_fraction"] =
        formData?.waste_fraction && !!formData?.waste_fraction?.length
          ? formData?.waste_fraction[0]
          : null;

      console.log("before>>>", form);
      customerGroups?.map((item) => customer.push(item.id));
      form?.vehicles?.map((item) => vehicle.push(item.id));
      form["customer"] = customer;
      // form["vehicles"] = vehicle;
      form["container_type"] = form?.container_type?.id ?? null;
      form["city"] = cities && !!cities?.length ? [cities[0]?.id] : [];
      form["zone"] = zones && !!zones?.length ? [zones[0]?.id] : [];
      form["region"] = region && !!region?.length ? [region[0]?.id] : [];
      form["site"] = site && !!site?.length ? [site[0]?.id] : [];
      form["location"] = form?.location?.id ?? null;
      form["site"] = site && !!site?.length ? [site[0]?.id] : [];

      form["waste_fraction"] = form?.waste_fraction
        ? form?.waste_fraction[0]
        : null;
      // form["operational_status"] = form?.operational_status?.id ?? null;
      // form["work_plan"] = form?.work_plan?.id ?? null;
      // form["collection_day"] = form?.collection_day;
      console.log("after>>>", form, formData);

      dispatch({
        type: UPDATE_CONATINER,
        payload: formData,
      });
      updateSingleContainer(props?.singleContainer?.id, formData)
        .then((response) => {
          setAllConatinersData();
          props?.onHide();

          toast.success("Container Updated Successfully!");
        })
        .catch((err) => {
          toast.error(
            (Object.keys(err?.response?.data)[0] === "detail"
              ? err?.response?.data?.detail
              : Object.keys(err?.response?.data)[0] +
                ": " +
                err?.response?.data[Object.keys(err?.response?.data)[0]][0]) ||
              "Something went wrong. Please try again!!"
          );
          dispatch({
            type: UPDATE_CONATINER,
            payload: props?.singleContainer,
          });
        });
    }
  };
  const handleDelete = () => {
    let id = form?.id;
    const deletedData = allContainers?.find((item) => item?.id === id);
    dispatch({ type: REMOVE_CONTAINER, payload: id });
    DeleteSingleContainer(id)
      .then((response) => {
        dispatch({
          type: DELETE_SINGLE_CONTAINER_SUCCESS,
          payload: response?.data?.results,
        });
        toast.success("Container delete successfully!!");
        props?.onHide();
      })
      .catch((error) => {
        dispatch({
          type: Add_CONTAINER,
          payload: deletedData,
        });
        toast.error("Something went wrong. Please try again!!");
      });
  };

  useEffect(() => {
    let temp = [];
    AllCustomer?.results?.forEach((data) => {
      temp.push({
        id: data.id,
        customer_name: data.customer_name,
      });
    });
    setCustomersOptions(temp);
  }, [AllCustomer]);

  useEffect(() => {
    if (VehicleCustomer && VehicleCustomer.length) {
      const customerIds = VehicleCustomer.map((customer) => customer?.id);
      if (customerIds.length) {
        dispatch(allZoneByCustomer(customerIds));
        dispatch(getLocationByCustomer(customerIds.join(",")));
        dispatch(getAllCitiesByCustomer(customerIds));
        dispatch(allRegionByCustomer(customerIds));
        dispatch(allSiteByCustomer(customerIds));
      }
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
      console.log("customerIds", VehicleCustomer);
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
    <>
      <div
        role="dialog"
        aria-modal="true"
        className="popblock fade new-wastemgmt-model modal show"
        tabIndex="-1"
      >
        <DeleteAllContainerModal
          ShowMultipleDeleteModal={ShowMultipleDeleteModal}
          handleMultipleDeleteModalClose={() =>
            setShowMultipleDeleteModal(false)
          }
          handleMultipleLocationDelete={handleDelete}
        />
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <div className="modal-title h4">
                {translate("Edit Container")}
              </div>
              <button
                type="button"
                className="btn-close"
                aria-label="Close"
                style={
                  localStorage.getItem("language") === "he"
                    ? { margin: "0" }
                    : {}
                }
                onClick={props?.onHide}
              ></button>
            </div>
            <div className="modal-body">
              <form className="">
                <div className="row">
                  <div className="col-lg-6">
                    <div className="mb-3">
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
                    <div className="mb-3">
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
                    <div className="mb-3">
                      {console.log("wasteFractions", wasteFractions)}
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
                    <div className="mb-3">
                      <label className="form-label">
                        {translate("Container_ID")}
                        <span className="require-star">*</span>
                      </label>
                      <input
                        placeholder=""
                        type="name"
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
                    <div className="mb-3">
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
                    <div className="mb-3">
                      <label className="form-label">
                        {translate("Code ID")}
                      </label>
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
                    <div className="mb-3">
                      <label className="form-label">
                        {translate("Sim_ID")}
                      </label>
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
                    <div className="mb-3">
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
                    <div className="mb-3">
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
                    <div className="mb-3">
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
                    <div className="mb-3">
                      <label
                        className="form-label gps"
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                        }}
                      >
                        {translate("Container Geolocation")}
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
                                  onHandleChange(
                                    "sensor_gps",
                                    !form.sensor_gps
                                  );
                                }}
                                inputProps={{ "aria-label": "controlled" }}
                              />
                            }
                          />
                        </Box>
                      </label>
                      <div className="row">
                        <div className="col-lg-6">
                          <div className="mb-3">
                            <input
                              placeholder={translate("Container Lat")}
                              name="latitude"
                              type="name"
                              id=""
                              className="form-control"
                              value={coords?.lat}
                              onChange={(e) =>
                                hanndleLatLongChange(
                                  e.target.name,
                                  e.target.value
                                )
                              }
                            />
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="mb-3">
                            <input
                              placeholder={translate("Container_Lng")}
                              name="longitude"
                              type="name"
                              id=""
                              className="form-control"
                              value={coords?.lng}
                              onChange={(e) =>
                                hanndleLatLongChange(
                                  e.target.name,
                                  e.target.value
                                )
                              }
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-12">
                    <div className="mb-3">
                      <label className="form-label">
                        {translate("Container_Map_Address")}
                        <span className="require-star">*</span>{" "}
                      </label>
                      <div className="CustomMultiSelect_custom_select_box__Dw+CY">
                        <div className="CustomMultiSelect_selected_item_list__PLbn2"></div>
                        <GoogleSearchBox
                          handleAddressCoords={handleAddressCoords}
                          address={address}
                          setAddress={setAddress}
                          disabled={coords?.lat || coords?.lng}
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
                          setGeofenceRadius(
                            Math.round(parseInt(inputValue, 10))
                          );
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
                        containerMarker={true}
                      />
                    </div>
                  </div>
                  <div className="col-lg-12 mt-9">
                    <Divider />
                  </div>
                  <div className="col-lg-12">
                    <div className="working-schedule-text mt-3">
                      <p>{translate("WORKING_AREA")}</p>
                    </div>
                  </div>
                  {console.log(
                    "VehicleCustomer",
                    VehicleCustomer,
                    customerGroups,
                    CustomersOptions
                  )}
                  {CheckIsItAccessible("assignCustomer", "customer") && (
                    <div
                      className="col-lg-12 mb-3"
                      key={VehicleCustomer.length}
                    >
                      <label className="form-label">
                        {translate("Customer(s)")}
                        <span className="require-star">*</span>
                      </label>
                      <CustomMultiSelect
                        options={CustomersOptions}
                        displayValue="customer_name"
                        selectedValues={VehicleCustomer}
                        onSelect={(data) => {
                          setVehicleCustomer(data);
                          handleAssignCustomer(data);
                        }}
                        onRemove={(data) => {
                          setVehicleCustomer(data);
                          handleAssignCustomer(data);
                        }}
                      />
                    </div>
                  )}
                  <div className="col-lg-6">
                    <div className="mb-3 ">
                      <Form.Label>
                        {translate("City")}
                        {/* <span className="require-star">*</span> */}
                      </Form.Label>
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
                    <div className="mb-3">
                      <Form.Label>
                        {translate("Zone")}
                        {/* <span className="require-star">*</span> */}
                      </Form.Label>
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
                            site.length !== 0 ||
                            region.length !== 0 ||
                            cities.length !== 0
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
                    <div className="mb-6">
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
                            zones.length !== 0 ||
                            site.length !== 0 ||
                            cities.length !== 0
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
                    <div className="mb-3">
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
                        onRemove={(data) => {
                          handleAssignSite(data);
                        }}
                        onIt={true}
                      />
                    </div>
                  </div>
                  <div className="col-lg-3">
                    <div className="mb-3">
                      <Form.Label>
                        {translate("Location")}
                        <span className="require-star">*</span>
                      </Form.Label>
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
                    <div className="mb-3">
                      <label className="form-label">
                        {translate('Linked_Vehicle(S)')}
                      </label>
                      <div className="CustomMultiSelect_custom_select_box__Dw+CY">
                        <div className="CustomMultiSelect_selected_item_list__PLbn2"></div>
                        <CustomMultiSelect
                          options={Vehicles}
                          displayValue={'vehicle_name'}
                          selectedValues={vehicles}
                          onSelect={(data) => handleAssignVehicle(data)}
                          onRemove={(data) => handleAssignVehicle(data)}
                        />
                      </div>
                    </div>
                  </div> */}
                  {/* {CheckIsItAccessible("assignCustomer", "customer") && (
                    <div className="col-lg-12">
                      <div className="mb-3">
                        <label className="form-label">
                          {translate('Linked_Customer(S)')}
                        </label>
                        <div className="CustomMultiSelect_custom_select_box__Dw+CY">
                          <div className="CustomMultiSelect_selected_item_list__PLbn2"></div>
                          <CustomMultiSelect
                            options={AllCustomer?.results}
                            displayValue={'customer_name'}
                            selectedValues={customerGroups}
                            onSelect={(data) => handleAssignCustomer(data)}
                            onRemove={(data) => handleAssignCustomer(data)}
                          />
                        </div>
                      </div>
                    </div>
                  )} */}
                  {/* <div className="col-lg-6 pe-2 ">
                    <div className="mb-3">
                      <Form.Label>{translate('Operational_Status')}</Form.Label>
                      <CustomMultiSelect
                        singleSelect
                        options={allOperationalStatus}
                        displayValue={'title'}
                        selectedValues={operationalStatus}
                        onSelect={(data) => handleAssignOperationalStatus(data)}
                        onRemove={(data) => handleAssignOperationalStatus(data)}
                      />
                    </div>
                  </div> */}

                  {/* <div className="col-lg-12">
                    <div className="working-schedule-text mt-3">
                      <p>{translate('workplan')}</p>
                    </div>
                    <div className="mb-3 row">
                      <div className="col-lg-6">
                        <div className="mb-3">
                          <Form.Label>{translate('Work_Plan')}</Form.Label>
                          <CustomMultiSelect
                            singleSelect
                            options={allWorkPlan}
                            displayValue={'title'}
                            selectedValues={workPlan}
                            onSelect={(data) => handleAssignWorkPlan(data)}
                            onRemove={(data) => handleAssignWorkPlan(data)}
                          />
                        </div>
                      </div>
                      <div className="my-3 col-lg-6">
                        <p className="model-text-details">
                          {translate('Edit_New_Workplan')}{' '}
                        </p>
                      </div>
                    </div>
                  </div> */}
                  {/* <div className="col-lg-6">
                    <div className="mb-3">
                      <label className="form-label">
                        {translate('Container_Collection_Days')}
                        <span className="require-star">*</span>
                      </label>
                      <div className="col-lg-12">
                        <ul className="weekblock">
                          <li
                            className={
                              dayName.includes('sunday')
                                ? 'week-item active'
                                : 'week-item'
                            }
                            onClick={() => onHandleDayName('sunday')}
                          >
                            <span className="week-link">{translate('S')}</span>
                          </li>
                          <li
                            className={
                              dayName.includes('monday')
                                ? 'week-item active'
                                : 'week-item'
                            }
                            onClick={() => onHandleDayName('monday')}
                          >
                            <span className="week-link">{translate('M')}</span>
                          </li>
                          <li
                            className={
                              dayName.includes('tuesday')
                                ? 'week-item active'
                                : 'week-item'
                            }
                            onClick={() => onHandleDayName('tuesday')}
                          >
                            <span className="week-link">{translate('T')}</span>
                          </li>
                          <li
                            className={
                              dayName.includes('wednesday')
                                ? 'week-item active'
                                : 'week-item'
                            }
                            onClick={() => onHandleDayName('wednesday')}
                          >
                            <span className="week-link">{translate('W')}</span>
                          </li>
                          <li
                            className={
                              dayName.includes('thursday')
                                ? 'week-item active'
                                : 'week-item'
                            }
                            onClick={() => onHandleDayName('thursday')}
                          >
                            <span className="week-link">{translate('T')}</span>
                          </li>
                          <li
                            className={
                              dayName.includes('friday')
                                ? 'week-item active'
                                : 'week-item'
                            }
                            onClick={() => onHandleDayName('friday')}
                          >
                            <span className="week-link">{translate('F')}</span>
                          </li>
                          <li
                            className={
                              dayName.includes('saturday')
                                ? 'week-item active'
                                : 'week-item'
                            }
                            onClick={() => onHandleDayName('saturday')}
                          >
                            <span className="week-link">{translate('S')}</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div> */}
                  <div className="col-lg-12">
                    <div className="mb-3">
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
            <div
              className="modal-footer"
              style={
                localStorage.getItem("language") === "he"
                  ? { flexDirection: "row-reverse" }
                  : {}
              }
            >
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
                  className="btn-outline btn"
                  onClick={() => setShowMultipleDeleteModal(true)}
                >
                  {translate("Delete")}
                </button>
                <button
                  type="button"
                  onClick={onHandleSubmit}
                  className="btn-fill btn"
                >
                  {translate("Save")}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
