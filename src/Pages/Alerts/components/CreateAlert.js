import React, { useEffect, useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import CustomMultiSelect from "../../../Components/CustomMultiSelect/CustomMultiSelect";
import { Col, Form } from "react-bootstrap";
import { toast } from "react-toastify";

import {
  getLanguageBasedAlignmentTable,
  translate,
} from "../../../helpers/common";

import { Divider } from "@mui/material";

import {
  Switch,
  Checkbox,
  ClickAwayListener,
  Select,
  MenuItem,
  DialogTitle,
  Box,
} from "@mui/material";
import Calendar from "./Calendar";
import CalendarDialog from "./CalendarDialog";
import Dialog from "@mui/material/Dialog";
import { CheckIsItAccessible } from "@/Helper";

export const CreateAlert = ({ visibility, onHide }) => {
  const { Vehicles } = useSelector((state) => state.fleetReducer);

  const { allCustomerNamesList } = useSelector((state) => state.userReducer);
  const { Zones, allZone } = useSelector((state) => state.zoneReducer);
  const { Cities, allCity, selectedCityDetails } = useSelector(
    (state) => state.cityReducer
  );
  const { allRegion, Region, selectedRegionDetails } = useSelector(
    (state) => state.regionReducer
  );
  const { Locations, allLocationByCustomer } = useSelector(
    (state) => state.locationReducer
  );

  const { allSite, Sites, selectedSiteDetails } = useSelector(
    (state) => state.siteReducer
  );
  const {  allContainersLimited } = useSelector(
    (state) => state.containerReducer
  );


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
  const [cities, setCities] = useState([]);
  const [zones, setZones] = useState([]);
  const [locations, setLocations] = useState([]);
  const [region, setRegion] = useState([]);
  const [site, setSite] = useState([]);
  const [VehicleData, setVehicleData] = useState([]);

  const [checked, setChecked] = React.useState(true);

  const [vehicleContainerSwitch, setVehicleContainerSwitch] = useState(1);

  const [alertStatus, setAlertStatus] = useState([]);
  const [CustomersOptions, setCustomersOptions] = useState([]);
  const [VehicleCustomer, setVehicleCustomer] = useState([]);
  const [customerGroups, setCustomerGroups] = useState([]);

  const [containers, setContainers] = useState([]);
  const [Vehicle, setVehicle] = useState([]);

  const [customer, setWasteFractions] = useState([]);
  const [periodDate, setPeriodDate] = useState([]);
  const [repeat, setRepeat] = useState([]);
  const [startTime, setStartTime] = useState({
    hours: null,
    minute: null,
    type: null,
  });
  const [dateRange, setDateRange] = useState([null, null]);

  const [disableSave, setDisableSave] = useState(false);
  const [open, setOpen] = useState(false);

  const dispatch = useDispatch();

  const handleCheckboxChange = (event) => {
    setChecked(event.target.checked);
  };

  /* ========================================= */
  /* Start: handling changes in the form */
  const onHandleChange = (name, value) => {
    setForm({ ...form, [name]: value });
  };
  const handleAssignTypes = (e) => {
    let selectedTypeList = e?.target?.value ?? null;
    setAlertStatus(selectedTypeList);
  };

  useEffect(() => {
    Vehicles.length > 0 && setVehicleData(Vehicles);
  }, [Vehicles]);

  /* ========================================= */
  /* End: handling changes in the form */

  const onSubmit = async (e) => {
    e.preventDefault();
    console.log("CREATE_NOTIFICATION_FORM_SUBMITTED");
  };

  /* ========================== */
  /* Checkbox handle for Rule schedule */
  const handleSwitch = (e) => {
    if (e.target.checked) {
      setVehicleContainerSwitch(1);
    } else {
      setVehicleContainerSwitch(0);
    }
  };

  const handleClickAway = (event) => {
    console.log("event", event);
    if (event && event.target.localName === "body") {
      return;
    }

    setOpen(false);
  };

  const alertOptions = [
    { id: "HIGH", name: "HIGH", color: "#EF0C1A" },
    { id: "LOW", name: "LOW", color: "#EFA93F" },
    { id: "MEDIUM", name: "MEDIUM", color: "#1CB000" },
    {
      id: "INFORMATIVE",
      name: "INFORMATIVE",
      color: "#3292EB",
    },
  ];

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

  return (
    <>
      <Dialog onClose={onHide} open={visibility}>
        <Box
          p={"16px"}
          display={"flex"}
          alignItems={"center"}
          justifyContent={"space-between"}
          width={"100%"}
        >
          <div className="modal-title h4">Create New Alert</div>
          <button
            type="button"
            className="btn-close"
            aria-label="Close"
            style={
              localStorage.getItem("language") === "he" ? { margin: "0" } : {}
            }
            onClick={onHide}
          ></button>
        </Box>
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

                    <Select
                      value={alertStatus}
                      onChange={handleAssignTypes}
                      fullWidth
                      disablePortal
                      style={{ zIndex: 999999, color: alertStatus?.color }}
                    >
                      <MenuItem value="">
                        <em>None</em>
                      </MenuItem>
                      {alertOptions.map((data) => (
                        <MenuItem value={data?.id}>{data?.name}</MenuItem>
                      ))}
                    </Select>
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
              </div>
              <Divider />
              <div className="row py-4">
                <div className="col-lg-6">
                  <div
                    className="mb-3 "
                    style={getLanguageBasedAlignmentTable()}
                  >
                    <Form.Label>{translate("City")}</Form.Label>
                    <CustomMultiSelect
                      singleSelect
                      options={
                        VehicleCustomer.length === 0 ? Cities : allCity?.results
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
                        cities.length !== 0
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
              </div>
              <Divider />

              <div className="row py-4">
                <div className="col-lg-6">
                  <label className="my-3">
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
                  {vehicleContainerSwitch === 1 ? (
                    <CustomMultiSelect
                      options={allContainersLimited?.map((el) => ({
                        id: el?.id,
                        name: el?.container_id,
                        container_name: el?.container_name,
                      }))}
                      displayValue="name"
                      selectedValues={containers}
                      onSelect={(data) => setContainers(data)}
                      onRemove={(data) => setContainers(data)}
                    />
                  ) : (
                    <CustomMultiSelect
                      options={VehicleData}
                      displayValue="vehicle_name"
                      selectedValues={Vehicle}
                      onSelect={(data) => setVehicle(data)}
                      onRemove={(data) => setVehicle(data)}
                    />
                  )}
                </div>
                <div className="col-lg-6">
                  <label className="my-3">Users (to be notified)</label>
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
                  <Checkbox
                    checked={checked}
                    onChange={handleCheckboxChange}
                    inputProps={{ "aria-label": "controlled" }}
                  />
                  <ClickAwayListener onClickAway={handleClickAway}>
                    <CalendarDialog
                      handleClose={handleClickAway}
                      open={open}
                      setOpen={setOpen}
                      periodDate={periodDate}
                      setPeriodDate={setPeriodDate}
                      repeat={repeat}
                      setRepeat={setRepeat}
                      startTime={startTime}
                      setStartTime={setStartTime}
                      dateRange={dateRange}
                      setDateRange={setDateRange}
                    />
                  </ClickAwayListener>
                </div>
              </div>
            </div>
          </form>
        </div>
        <Box
          p={"16px"}
          display={"flex"}
          alignItems={"center"}
          justifyContent={"space-between"}
          width={"100%"}
        >
          <div className="">
            <button type="button" onClick={onHide} className="btn-null btn">
              {translate("Cancel")}
            </button>
          </div>
          <Box display={"flex"} alignItems={"center"} gap={"10px"} className="">
            <button
              type="button"
              onClick={onSubmit}
              className="btn-outline btn"
              disabled={disableSave}
            >
              {translate("Save & Add Another")}
            </button>
            <button
              type="button"
              onClick={onSubmit}
              className="btn-fill btn"
              disabled={disableSave}
            >
              {translate("Save")}
            </button>
          </Box>
        </Box>
      </Dialog>
    </>
  );
};
