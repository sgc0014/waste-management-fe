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
import CustomSwitch from "@/Pages/Reports/components/CustomSwitch";
import CalendarDialog from "./CalendarDialog";

export const CreateNotificationModal = ({ visibility, onHide }) => {
  const [coords, setCoords] = useState({});
  const [form, setForm] = useState({
    container_name: "",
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
  const [address, setAddress] = useState("");
  const [geofenceRadius, setGeofenceRadius] = useState(500);
  const [types, setTypes] = useState([]);
  const [CustomersOptions, setCustomersOptions] = useState([]);
  const [VehicleCustomer, setVehicleCustomer] = useState([]);
  const [cities, setCities] = useState([]);
  const [zones, setZones] = useState([]);
  const [locations, setLocations] = useState([]);
  const [wasteFractions, setWasteFractions] = useState([]);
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
    setTypes(selectedTypeList);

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
            <div className="modal-title h4">Create New Notification</div>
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
                  {/* <CalendarDialog ></CalendarDialog> */}
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Notification Name
                        <span className="require-star">*</span>
                      </label>
                      <input
                        placeholder=""
                        type="text"
                        name="notification_name"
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
                        Notification Status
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
                      <Form.Label>Customer</Form.Label>
                      <CustomMultiSelect
                        options={allWasteFractions}
                        displayValue={"title"}
                        selectedValues={wasteFractions}
                        onSelect={(data) => handleAssignWasteFractions(data)}
                        onRemove={(data) => handleAssignWasteFractions(data)}
                      />
                    </div>
                  </div>
                </div>
                <Divider />

                <div className="row py-3">
                  <div className="col-lg-6">
                    <label className="form-label">City</label>
                    <CustomMultiSelect
                      options={CustomersOptions}
                      displayValue="name"
                      selectedValues={VehicleCustomer}
                      onSelect={(data) => setVehicleCustomer(data)}
                      onRemove={(data) => setVehicleCustomer(data)}
                    />
                  </div>

                  <div className="col-lg-6">
                    <label className="form-label">Zone</label>
                    <CustomMultiSelect
                      options={CustomersOptions}
                      displayValue="name"
                      selectedValues={VehicleCustomer}
                      onSelect={(data) => setVehicleCustomer(data)}
                      onRemove={(data) => setVehicleCustomer(data)}
                    />
                  </div>
                  <div className="col-lg-6">
                    <label className="form-label">Location</label>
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
                    <label className="form-label">Vehicles</label>
                    <CustomMultiSelect
                      options={CustomersOptions}
                      displayValue="name"
                      selectedValues={VehicleCustomer}
                      onSelect={(data) => setVehicleCustomer(data)}
                      onRemove={(data) => setVehicleCustomer(data)}
                    />
                  </div>
                  <div className="col-lg-6">
                    <label className="form-label">Users (to be notified)</label>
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
                    <label className="form-label">Rules</label>
                    <CustomMultiSelect
                      options={CustomersOptions}
                      displayValue="name"
                      selectedValues={VehicleCustomer}
                      onSelect={(data) => setVehicleCustomer(data)}
                      onRemove={(data) => setVehicleCustomer(data)}
                    />
                  </div>

                  <div className="col-lg-6">
                    <label className="form-label">Rule Schedule</label>
                    <CustomMultiSelect
                      options={CustomersOptions}
                      displayValue="name"
                      selectedValues={VehicleCustomer}
                      onSelect={(data) => setVehicleCustomer(data)}
                      onRemove={(data) => setVehicleCustomer(data)}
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
