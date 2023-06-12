import React, { useEffect, useState } from "react";
import GoogleCustomMap from "../../../Components/Map/GoogleCustomMap";
import { useDispatch, useSelector } from "react-redux";
import { Col, Form } from "react-bootstrap";
import CustomMultiSelect from "../../../Components/CustomMultiSelect/CustomMultiSelect";
import GoogleSearchBox from "../../../Components/Map/GoogleSearchBox";
import {
  addContainer,
  getAllContainers,
  getContainerDetails,
} from "../../../API/Container/Container";
import { toast } from "react-toastify";
import { translate } from "../../../helpers/common";
import { GET_ALL_CONTAINER_SUCCESS } from "../../../Redux/Action/types";
import { validateContainerDetails } from "../../../helpers/Validation";
import { CheckIsItAccessible } from "../../../Helper";
import { CurrencyInput } from "../../../Components/Currency";
import { Divider } from "@mui/material";
import { allZoneByCustomer } from "./../../../Redux/Action/zoneAction";
import { getLocationByCustomer } from "./../../../Redux/Action/locationAction";
import { getAllCitiesByCustomer } from "../../../Redux/Action/cityAction.js";
import { Switch, Checkbox } from "@mui/material";


export const CreateNotificationModal = ({ visibility, onHide }) => {
  const [coords, setCoords] = useState({});
  const [form, setForm] = useState({
    alert_name: "",
    container_id: "",
    sensor_id: "",
    sim_id: "",
    site_id: "",
    container_type: null,
    city: null,
    zone: null,
    location: null,
    waste_fraction: null,
    address: "",
    collection_day: [],
    latitude: "",
    longitude: "",
    currency: "",
    full_alarm: "",
    empty_alarm: "",
    description: "",
  });
  const [vehicleContainerSwitch, setVehicleContainerSwitch] = useState(0);
  const [address, setAddress] = useState("");
  const [geofenceRadius, setGeofenceRadius] = useState(500);
  const [alertStatus, setAlertStatus] = useState([]);
  const [CustomersOptions, setCustomersOptions] = useState([]);
  const [VehicleCustomer, setVehicleCustomer] = useState([]);
  const [cities, setCities] = useState([]);
  const [zones, setZones] = useState([]);
  const [locations, setLocations] = useState([]);
  const [customer, setWasteFractions] = useState([]);
  const [operationalStatus, setOperationalStatus] = useState([]);
  const [workPlan, setWorkPlan] = useState([]);
  const [customerGroups, setCustomerGroups] = useState([]);
  const [dayName, setDayName] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [disableSave, setDisableSave] = useState(false);
  const [locationBy, setLocationBy] = useState("");
  const { allContainerType } = useSelector((state) => state.containerReducer);
  const { Vehicles } = useSelector((state) => state.fleetReducer);
  const { Zones, allZone } = useSelector((state) => state.zoneReducer);
  const { Cities, allCity } = useSelector((state) => state.cityReducer);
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
    setAlertStatus(selectedTypeList);

    const typeIds = selectedTypeList.map(
      (selectedTypeDetails) => selectedTypeDetails.id
    );
    setForm({ ...form, ["container_type"]: typeIds[0] });
  };
  const handleAssignCities = (selectedTypeList = []) => {
    setCities(selectedTypeList);

    const cityIds = selectedTypeList.map(
      (selectedCityDetails) => selectedCityDetails.id
    );
    setForm({ ...form, ["city"]: cityIds[0] });
  };
  const handleAssignZones = (selectedZoneList = []) => {
    setZones(selectedZoneList);

    const ZoneIds = selectedZoneList.map(
      (selectedZoneDetails) => selectedZoneDetails.id
    );
    setForm({ ...form, ["zone"]: ZoneIds[0] });
  };
  const handleAssignLocations = (selectedLocationList = []) => {
    setLocations(selectedLocationList);

    const LocationIds = selectedLocationList.map(
      (selectedLocationDetails) => selectedLocationDetails.id
    );
    setForm({ ...form, ["location"]: LocationIds[0] });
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
    getAllContainers(1, 10)
      .then((response) => {
        getContainerDetails(response?.data?.results)
          .then((containerDetails) => {
            const newContainerData = response?.data?.results.map((el) => {
              const detailedContainerInfo = containerDetails?.data?.find(
                (data) => data?.CONTAINER_ID === el?.container_id
              );
              if (detailedContainerInfo) {
                return {
                  ...el,
                  ...detailedContainerInfo,
                };
              }
              return el;
            });

            dispatch({
              type: GET_ALL_CONTAINER_SUCCESS,
              payload: newContainerData ?? response?.data?.results,
            });
          })
          .catch((error) => {
            dispatch({
              type: GET_ALL_CONTAINER_SUCCESS,
              payload: response?.data?.results,
            });
          });
      })
      .catch((error) => {
        toast.error("Something went wrong. Please try again!!");
      });
  };
  const onSubmit = async (e) => {
    e.preventDefault();
    const validationStatus = await validateContainerDetails(form);
    if (validationStatus) {
      setDisableSave(true);
      form.geofence_radius = geofenceRadius;
      addContainer(form)
        .then((res) => {
          setAllConatinersData();
          toast.success("Successfully Container added!!");
          onHide();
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
      dispatch(allZoneByCustomer(customerIds));
      dispatch(getLocationByCustomer(customerIds.join(",")));
      dispatch(getAllCitiesByCustomer(customerIds));
    }
  }, [VehicleCustomer]);

  const handleSwitch = (e) => {
    if (e.target.checked) {
      setVehicleContainerSwitch(1);
    } else {
      setVehicleContainerSwitch(0);
    }
  };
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
            <div className="modal-title h4">Create New Alert</div>
            <button
              type="button"
              className="btn-close"
              aria-label="Close"
              onClick={onHide}
            ></button>
          </div>
          <div className="modal-body">
            <form className="">
              <div className="row">
                <div className="row">
                  <div className="col-lg-6" style={{ marginBottom: ".6rem" }}>
                    <div className="mb-3">
                      <label className="my-2">Alert Name</label>
                      <input
                        placeholder="Name here"
                        type="text"
                        name="alert_name"
                        id=""
                        className="form-control"
                        value={form?.alert_name}
                        onChange={(e) =>
                          onHandleChange(e.target.name, e.target.value)
                        }
                      />
                    </div>
                  </div>

                  <div className="col-lg-6" style={{ marginBottom: ".6rem" }}>
                    <div className="mb-3">
                      <label className="my-2">Alert Status</label>
                      <CustomMultiSelect
                        singleSelect
                        options={[
                          { id: "1", name: "ON" },
                          { id: "2", name: "OFF" },
                        ]}
                        displayValue={"name"}
                        placeholder={"Status"}
                        selectedValues={alertStatus}
                        onSelect={(data) => handleAssignTypes(data)}
                        onRemove={(data) => handleAssignTypes(data)}
                      />
                    </div>
                  </div>
                  <div className="col-lg-6" style={{ marginBottom: ".6rem" }}>
                    <div className="mb-3">
                      <label className="my-2">Customer</label>
                      <CustomMultiSelect
                        options={[
                          { id: "1", title: "Customer 1" },
                          { id: "2", title: "Customer 1" },
                          { id: "2", title: "Customer 1" },
                        ]}
                        displayValue={"title"}
                        selectedValues={customer}
                        onSelect={(data) => handleAssignWasteFractions(data)}
                        onRemove={(data) => handleAssignWasteFractions(data)}
                      />
                    </div>
                  </div>
                </div>
                <Divider />

                <div className="row py-3">
                  <div className="col-lg-6" style={{ marginBottom: "1rem" }}>
                    <label className="my-2">City</label>
                    <CustomMultiSelect
                      options={[
                        { id: "1", name: "kathmandu" },
                        { id: "2", name: "butwal" },
                        { id: "3", name: "pokhara" },
                      ]}
                      displayValue="name"
                      selectedValues={VehicleCustomer}
                      onSelect={(data) => setVehicleCustomer(data)}
                      onRemove={(data) => setVehicleCustomer(data)}
                    />
                  </div>

                  <div className="col-lg-6" style={{ marginBottom: "1rem" }}>
                    <label className="my-2">Zone</label>
                    <CustomMultiSelect
                      options={[
                        { id: "1", name: "zone1" },
                        { id: "2", name: "zone2" },
                        { id: "3", name: "zone2" },
                      ]}
                      displayValue="name"
                      selectedValues={VehicleCustomer}
                      onSelect={(data) => setVehicleCustomer(data)}
                      onRemove={(data) => setVehicleCustomer(data)}
                    />
                  </div>
                  <div className="col-lg-6" style={{ marginBottom: "1rem" }}>
                    <label className="my-2">Location</label>
                    <CustomMultiSelect
                      options={[
                        { id: "1", name: "location1" },
                        { id: "2", name: "location2" },
                        { id: "3", name: "location3" },
                      ]}
                      displayValue="name"
                      selectedValues={VehicleCustomer}
                      onSelect={(data) => setVehicleCustomer(data)}
                      onRemove={(data) => setVehicleCustomer(data)}
                    />
                  </div>
                </div>
                <Divider />

                <div className="row py-3">
                  <div className="col-lg-6">
                    <label className="my-2">
                      Vehicles
                      <span className="create-notification-switch px-2">
                        <Switch
                          inputProps={{
                            "aria-label": "vehicle_container_switch",
                          }}
                          onClick={handleSwitch}
                          defaultChecked
                          size="small"
                        />
                      </span>
                      Containers
                    </label>
                    <CustomMultiSelect
                      options={[
                        { id: "1", name: "vehicle1" },
                        { id: "2", name: "vehicle2" },
                        { id: "3", name: "vehicle3" },
                      ]}
                      displayValue="name"
                      placeholder={
                        vehicleContainerSwitch === 1
                          ? "Select Containers"
                          : "Assign to Vehicles"
                      }
                      selectedValues={VehicleCustomer}
                      onSelect={(data) => setVehicleCustomer(data)}
                      onRemove={(data) => setVehicleCustomer(data)}
                    />
                  </div>
                  <div className="col-lg-6">
                    <label className="my-2">Users (to be notified)</label>
                    <CustomMultiSelect
                      options={CustomersOptions}
                      displayValue="name"
                      selectedValues={VehicleCustomer}
                      onSelect={(data) => setVehicleCustomer(data)}
                      onRemove={(data) => setVehicleCustomer(data)}
                    />
                  </div>
                </div>
                <Divider />
                <div className="row py-3">
                  <div className="col-lg-6">
                    <label className="my-2">Rules</label>
                    <CustomMultiSelect
                      singleSelect
                      options={[
                        { id: "1", name: "rule1" },
                        { id: "2", name: "rule2" },
                        { id: "3", name: "rule2" },
                      ]}
                      displayValue="name"
                      selectedValues={VehicleCustomer}
                      onSelect={(data) => setVehicleCustomer(data)}
                      onRemove={(data) => setVehicleCustomer(data)}
                    />
                  </div>

                  <div className="col-lg-6">
                    <label className="my-2">Rule Schedule</label>
                    {/* <Checkbox {...label} /> */}
                    <CustomMultiSelect
                      options={CustomersOptions}
                      displayValue="name"
                      selectedValues={VehicleCustomer}
                      onSelect={(data) => setVehicleCustomer(data)}
                      onRemove={(data) => setVehicleCustomer(data)}
                      disabled
                    />
                  </div>
                </div>
              </div>
            </form>
          </div>
          <div className="modal-footer">
            <div className="model-footer-left">
              <button type="button" onClick={onHide} className="btn-null btn">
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
