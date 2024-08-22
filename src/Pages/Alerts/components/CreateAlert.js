import React, { useEffect, useMemo, useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import { Col, Container, Form, Row } from "react-bootstrap";
import { toast } from "react-toastify";
import CustomMultiSelect from "../../../Components/CustomMultiSelect/CustomMultiSelect";

import { getLanguageBasedAlignmentTable } from "../../../helpers/common";

import { Avatar, Button, Divider, IconButton, Typography } from "@mui/material";

import FormAccordion from "@/Components/FormAccordion";
import LayoutContainer from "@/Containers/DashboardLayout";
import { CheckIsItAccessible } from "@/Helper";
import {
  fetchAlertRuleSave,
  fetchAlertSave,
  fetchSingleAlertSave,
  saveAlertSave,
} from "@/Redux/Action/alertAction";
import { getAllCitiesByCustomer } from "@/Redux/Action/cityAction";
import { getLocationByCustomer } from "@/Redux/Action/locationAction";
import { allRegionByCustomer } from "@/Redux/Action/regionAction";
import { getSiteTypesListByCustomer } from "@/Redux/Action/siteAction";
import { allZoneByCustomer } from "@/Redux/Action/zoneAction";
import { validateAlertDetails } from "@/helpers/Validation";
import useCityList from "@/hooks/useCityPlaces";
import useLocationPlaces from "@/hooks/useLocationPlaces";
import useRegionPlaces from "@/hooks/useRegionPlaces";
import useSitePlaces from "@/hooks/useSitePlaces";
import useZonePlaces from "@/hooks/useZonePlaces";
import {
  Box,
  Checkbox,
  ClickAwayListener,
  MenuItem,
  Select,
} from "@mui/material";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";
import CalendarDialog from "./CalendarDialog";
import { getAllContainersLimited } from "@/API/Container/Container";
import { GET_ALL_CONTAINER_LIMITED_SUCCESS } from "@/Redux/Action/types";
import { getAllCustomerNamesList } from "@/Redux/Action/userAction";
import {
  AccountCircle,
  AccountCircleOutlined,
  Close,
} from "@mui/icons-material";

export const CreateAlert = ({ visibility, onHide }) => {
  const { Vehicles } = useSelector((state) => state.fleetReducer);
  const { t: translate } = useTranslation();
  const navigate = useNavigate();
  const params = useParams();
  const { alertLoading, selectedAlert, ruleList } = useSelector(
    (state) => state.alertReducer
  );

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
  const { allContainersLimited } = useSelector(
    (state) => state.containerReducer
  );
  const [name, setName] = useState(null);

  const [cities, setCities] = useState([]);
  const [zones, setZones] = useState([]);
  const [locations, setLocations] = useState([]);
  const [region, setRegion] = useState([]);
  const [site, setSite] = useState([]);
  const [users, setUsers] = useState([]);
  const [VehicleData, setVehicleData] = useState([]);

  const [checked, setChecked] = React.useState(true);

  const [vehicleContainerSwitch, setVehicleContainerSwitch] = useState(1);

  const [alertStatus, setAlertStatus] = useState([]);
  const [CustomersOptions, setCustomersOptions] = useState([]);
  const [Rule, setRule] = useState([]);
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

  const memoizedZone = useMemo(() => zones || [], [zones]);
  const memoizedSite = useMemo(() => site || [], [site]);
  const memoizedRegion = useMemo(() => region || [], [region]);
  const memoizedCustomer = useMemo(
    () => customerGroups || [],
    [customerGroups]
  );

  const { linkedCity } = useCityList(
    memoizedZone,
    memoizedSite,
    memoizedRegion,
    memoizedCustomer
  );
  const { linkedZone } = useZonePlaces(
    cities,
    memoizedSite,
    memoizedRegion,
    memoizedCustomer
  );
  const { linkedRegion } = useRegionPlaces(
    cities,
    memoizedSite,
    memoizedZone,
    memoizedCustomer
  );
  const { linkedSite } = useSitePlaces(
    cities,
    memoizedRegion,
    memoizedZone,
    memoizedCustomer
  );
  const { linkedLocation } = useLocationPlaces(
    cities,
    memoizedZone,
    memoizedSite,
    memoizedRegion,
    memoizedCustomer
  );

  useEffect(() => {
    getAllContainersLimited(1, 99999999999).then((response) => {
      dispatch({
        type: GET_ALL_CONTAINER_LIMITED_SUCCESS,
        payload: response?.data?.results,
      });
    });
  }, []);
  useEffect(() => {
    if (params?.id) {
      dispatch(fetchSingleAlertSave(params?.id));
    }
  }, [params?.id]);

  useEffect(() => {
    dispatch(getAllCustomerNamesList());
    dispatch(fetchAlertSave());
    dispatch(fetchAlertRuleSave());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (selectedAlert) {
      setName(selectedAlert?.name);
      setCities(selectedAlert?.link_city ?? []);
      setZones(selectedAlert?.link_zone ?? []);
      setRegion(selectedAlert?.link_region ?? []);
      setSite(selectedAlert?.link_site ?? []);
      setLocations(selectedAlert?.link_location ?? []);
      setVehicle(selectedAlert?.vehicle ?? []);
      setContainers(selectedAlert?.container ?? []);
      setAlertStatus(selectedAlert?.status);
      setCustomerGroups(selectedAlert?.customer ?? []);
      setUsers(selectedAlert?.user ?? []);
      setRule(selectedAlert?.rule ?? []);
      if (selectedAlert?.period_day) {
        setPeriodDate(
          selectedAlert?.period_day
            ? moment(selectedAlert?.period_day).format("YYYY-MM-DD")
            : null
        );

        setStartTime({
          hours:
            (selectedAlert?.period_day
              ? selectedAlert?.period_day?.split("T")[1]?.split(":")[0]
              : "12") ?? "12",
          minutes:
            (selectedAlert?.period_day
              ? selectedAlert?.period_day?.split("T")[1]?.split(":")[1]
              : "00") ?? "00",
          type: "am",
        });
      }
      setRepeat(
        selectedAlert?.repeat_period_every
          ? selectedAlert?.repeat_period_every
          : null
      );
      if (selectedAlert?.start_date && selectedAlert?.end_date) {
        setDateRange([
          moment(selectedAlert?.start_date).format("YYYY-MM-DD"),
          moment(selectedAlert?.end_date).format("YYYY-MM-DD"),
        ]);
      }
    }
  }, [selectedAlert]);
  console.log("daterange", dateRange, periodDate, startTime, selectedAlert);

  /* ========================================= */
  /* Start: handling changes in the form */
  const onHandleChange = (name, value) => {};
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
    const isValidLocationDetails = validateAlertDetails({
      name,
      cities,
      zones,
      region,
      site,
      locations,
      customerGroups,
      alertStatus,
      Rule,
    });

    if (isValidLocationDetails) {
      let data = {
        name: name,
        status: alertStatus,
        rule: Rule ? Rule?.map((el) => el?.id) : [],
        // period_day: periodDate,
        // repeat_period_every: repeat,
        period_day: periodDate
          ? moment(
              `${moment(periodDate).format("YYYY-MM-DD")} ${
                startTime?.hours ?? "00"
              }:${startTime?.minute ?? "00"}`
            ).format("YYYY-MM-DD hh:mm")
          : null,
        repeat_period_every: repeat ?? null,
        start_date: dateRange[0]
          ? moment(dateRange[0]).format("YYYY-MM-DD hh:mm")
          : null,
        end_date: dateRange[1]
          ? moment(dateRange[1]).format("YYYY-MM-DD hh:mm")
          : null,
        customer: customerGroups ? customerGroups.map((el) => el?.id) : [],
        user: users ? users.map((el) => el?.id) : [],
        link_city: cities ? cities.map((el) => el?.id) : [],
        link_zone: zones ? zones.map((el) => el?.id) : [],
        link_region: region ? region.map((el) => el?.id) : [],
        link_site: site ? site.map((el) => el?.id) : [],
        link_location: locations ? locations.map((el) => el?.id) : [],
        vehicle: Vehicle ? Vehicle.map((el) => el?.id) : [],
        container: containers ? containers.map((el) => el?.id) : [],
        vehicle_group: [],
        container_group: [],
      };
      dispatch(
        saveAlertSave(data, () => {
          onHide();
        })
      );
    }
  };

  /* ========================== */
  /* Checkbox handle for Rule schedule */
  const handleSwitch = (e) => {
    if (e.target.checked) {
      setVehicleContainerSwitch(1);
      setVehicle([]);
    } else {
      setVehicleContainerSwitch(0);
      setContainers([]);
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
  };
  const handleAssignZones = (selectedZoneList = []) => {
    setZones(selectedZoneList);
  };
  const handleAssignLocations = (selectedLocationList = []) => {
    setLocations(selectedLocationList);

    const LocationIds = selectedLocationList.map(
      (selectedLocationDetails) => selectedLocationDetails.id
    );
  };
  const handleAssignRegion = (selectedZoneList = []) => {
    setRegion(selectedZoneList);
    setSite([]);
    setLocations([]);
  };
  const handleAssignSite = (selectedZoneList = []) => {
    setSite(selectedZoneList);
    setLocations([]);
  };
  const handleAssignUsers = (selectedZoneList = []) => {
    setUsers(selectedZoneList);
  };

  const handleAssignCustomer = (selectedCustomerList = []) => {
    setCustomerGroups(selectedCustomerList);
    setZones([]);
    setCities([]);
    setRegion([]);
    setSite([]);
    setLocations([]);
    const customerIds = selectedCustomerList.map((el) => el?.id);

    if (
      customerIds.length > 0 &&
      CheckIsItAccessible("assignCustomer", "customer")
    ) {
      dispatch(getSiteTypesListByCustomer(customerIds));
      dispatch(allZoneByCustomer(customerIds));
      dispatch(getAllCitiesByCustomer(customerIds));
      dispatch(allRegionByCustomer(customerIds));
      dispatch(getLocationByCustomer(customerIds));
    }
  };

  return (
    <LayoutContainer>
      <div className="dashboard-view">
        <Container fluid>
          <Row>
            <Col lg={12}>
              <div className="dashboard-table-box">
                <Box
                  p={"16px"}
                  display={"flex"}
                  alignItems={"center"}
                  justifyContent={"start"}
                  width={"100%"}
                  gap={"30px"}
                >
                  <Button
                    onClick={() => navigate("/alerts")}
                    startIcon={<Typography color="black">{"<"}</Typography>}
                  >
                    <Typography
                      fontWeight={"500"}
                      color="black"
                      textTransform={"capitalize"}
                    >
                      Alert List
                    </Typography>
                  </Button>

                  <Typography fontSize={"20px"} color={"primary.main"}>
                    {selectedAlert ? "Edit Alert" :'New Alert'}
                  </Typography>
                </Box>
                <Divider />
                <div className="modal-body">
                  <form className="">
                    <div className="row">
                      <div className="row">
                        <div
                          className="col-lg-12"
                          style={{ marginBottom: ".6rem" }}
                        >
                          <div className="mb-3">
                            <label className="my-2">Alert Name</label>
                            <input
                              placeholder="Name here"
                              type="text"
                              name="alert_name"
                              id=""
                              className="form-control"
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                            />
                          </div>
                        </div>

                        <div
                          className="col-lg-12"
                          style={{ marginBottom: ".6rem" }}
                        >
                          <div className="mb-3">
                            <label className="my-2">Alert Status</label>

                            <Select
                              value={alertStatus}
                              onChange={handleAssignTypes}
                              fullWidth
                              disablePortal
                              style={{
                                zIndex: 999999,
                                color: alertStatus?.color,
                              }}
                              size="small"
                            >
                              <MenuItem value="">
                                <em>None</em>
                              </MenuItem>
                              {alertOptions.map((data) => (
                                <MenuItem value={data?.id}>
                                  {data?.name}
                                </MenuItem>
                              ))}
                            </Select>
                          </div>
                        </div>
                        {CheckIsItAccessible("assignCustomer", "customer") && (
                          <Col lg={12} className="my-3">
                            <Form.Label>
                              {translate("Assign_Customer(s)")}
                              <span className="require-star">*</span>
                            </Form.Label>
                            <CustomMultiSelect
                              isAssignContainer={true}
                              options={allCustomerNamesList}
                              displayValue={"customer_name"}
                              selectedValues={customerGroups}
                              onSelect={(data) => handleAssignCustomer(data)}
                              onRemove={(data) => handleAssignCustomer(data)}
                            />
                          </Col>
                        )}
                      </div>
                      <Typography
                        sx={{
                          color: (theme) => theme.palette.grey3.main,
                          mb: "5px",
                          mt: "30px",
                        }}
                        fontSize={"13px"}
                      >
                        SET CITY,ZONE,LOCATION
                      </Typography>
                      <Divider />
                      <div className="row px-1 py-1">
                        <FormAccordion
                          defaultOpen={
                            selectedAlert && !!selectedAlert?.link_city.length
                          }
                          title={"Select City"}
                          ExpandView={
                            <div className="my-4">
                              <div
                                className="mb-3 "
                                style={getLanguageBasedAlignmentTable()}
                              >
                                <Form.Label>{translate("City")}</Form.Label>
                                <CustomMultiSelect
                                  isAssignContainer={true}
                                  options={
                                    zones.length !== 0 ||
                                    site.length !== 0 ||
                                    region.length !== 0
                                      ? linkedCity?.results
                                      : customerGroups.length === 0
                                      ? Cities
                                      : allCity?.results
                                  }
                                  displayValue={"name"}
                                  selectedValues={cities}
                                  onSelect={(data) => {
                                    if (
                                      CheckIsItAccessible(
                                        "assignCustomer",
                                        "customer"
                                      ) &&
                                      customerGroups.length === 0
                                    ) {
                                      toast.error("Please select a customer.");
                                      return;
                                    }

                                    handleAssignCities(data);
                                  }}
                                  onRemove={(data) => {
                                    handleAssignCities(data);
                                  }}
                                />
                              </div>
                            </div>
                          }
                        />
                        <Divider />

                        <FormAccordion
                          defaultOpen={
                            selectedAlert && !!selectedAlert?.link_zone.length
                          }
                          title={"Select Zone"}
                          ExpandView={
                            <div className="col-lg-12">
                              <div
                                className="mb-3"
                                style={getLanguageBasedAlignmentTable()}
                              >
                                <Form.Label>{translate("Zone")}</Form.Label>
                                <CustomMultiSelect
                                  isAssignContainer
                                  singleSelect
                                  options={
                                    cities.length !== 0 ||
                                    site.length !== 0 ||
                                    region.length !== 0
                                      ? linkedZone?.results
                                      : customerGroups.length === 0
                                      ? Zones
                                      : allZone
                                  }
                                  displayValue={"name"}
                                  selectedValues={zones}
                                  onSelect={(data) => {
                                    if (
                                      CheckIsItAccessible(
                                        "assignCustomer",
                                        "customer"
                                      ) &&
                                      customerGroups.length === 0
                                    ) {
                                      toast.error("Please select a customer.");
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
                          }
                        />
                        <Divider />

                        <FormAccordion
                          defaultOpen={
                            selectedAlert && !!selectedAlert?.link_region.length
                          }
                          title={"Select Region"}
                          ExpandView={
                            <div className="col-lg-12">
                              <div
                                className="mb-3"
                                style={getLanguageBasedAlignmentTable()}
                              >
                                <Form.Label>{translate("Region")}</Form.Label>
                                <CustomMultiSelect
                                  singleSelect
                                  options={
                                    cities.length !== 0 ||
                                    site.length !== 0 ||
                                    zones.length !== 0
                                      ? linkedRegion?.results
                                      : customerGroups.length === 0
                                      ? Region
                                      : allRegion?.results
                                  }
                                  displayValue={"name"}
                                  selectedValues={region}
                                  onSelect={(data) => {
                                    if (
                                      CheckIsItAccessible(
                                        "assignCustomer",
                                        "customer"
                                      ) &&
                                      customerGroups.length === 0
                                    ) {
                                      toast.error("Please select a customer.");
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
                          }
                        />
                        <Divider />

                        <FormAccordion
                          defaultOpen={
                            selectedAlert && !!selectedAlert?.link_site.length
                          }
                          title={"Select Site"}
                          ExpandView={
                            <div className="col-lg-12">
                              <div
                                className="mb-3"
                                style={getLanguageBasedAlignmentTable()}
                              >
                                <Form.Label>{translate("Site")}</Form.Label>
                                <CustomMultiSelect
                                  singleSelect
                                  options={
                                    cities.length !== 0 ||
                                    region.length !== 0 ||
                                    zones.length !== 0
                                      ? linkedSite?.results
                                      : customerGroups.length === 0
                                      ? Sites
                                      : allSite?.results
                                  }
                                  displayValue={"name"}
                                  selectedValues={site}
                                  onSelect={(data) => {
                                    if (
                                      CheckIsItAccessible(
                                        "assignCustomer",
                                        "customer"
                                      ) &&
                                      customerGroups.length === 0
                                    ) {
                                      toast.error("Please select a customer.");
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
                          }
                        />
                        <Divider />

                        <FormAccordion
                          defaultOpen={
                            selectedAlert &&
                            !!selectedAlert?.link_location.length
                          }
                          title={"Select Location"}
                          ExpandView={
                            <div className="col-lg-12">
                              <div
                                className="mb-3"
                                style={getLanguageBasedAlignmentTable()}
                              >
                                <Form.Label>{translate("Location")}</Form.Label>
                                <CustomMultiSelect
                                  singleSelect
                                  options={
                                    customerGroups.length === 0
                                      ? Locations
                                      : allLocationByCustomer
                                  }
                                  displayValue={"name"}
                                  selectedValues={locations}
                                  onSelect={(data) =>
                                    handleAssignLocations(data)
                                  }
                                  onRemove={(data) =>
                                    handleAssignLocations(data)
                                  }
                                  onIt={true}
                                />
                              </div>
                            </div>
                          }
                        />
                      </div>
                      <Divider />
                      <Typography
                        sx={{
                          color: (theme) => theme.palette.grey3.main,
                          mb: "5px",
                          mt: "30px",
                        }}
                        fontSize={"13px"}
                      >
                        SET VEHICLES,CONTAINERS
                      </Typography>
                      <Divider />
                      <div className="row px-1 py-1">
                        <FormAccordion
                          defaultOpen={
                            selectedAlert && !!selectedAlert?.vehicle.length
                          }
                          title={"Select Vehicles"}
                          ExpandView={
                            <div className="col-lg-12">
                              <div className="my-4">
                                <div
                                  className="mb-3 "
                                  style={getLanguageBasedAlignmentTable()}
                                >
                                  <Form.Label>
                                    {translate("Vehicles")}
                                  </Form.Label>
                                  <CustomMultiSelect
                                    options={VehicleData}
                                    displayValue="vehicle_name"
                                    selectedValues={Vehicle}
                                    onSelect={(data) => setVehicle(data)}
                                    onRemove={(data) => setVehicle(data)}
                                    isAssignContainer={true}
                                  />
                                </div>
                              </div>
                            </div>
                          }
                        />
                        <Divider />

                        <FormAccordion
                          defaultOpen={
                            selectedAlert && !!selectedAlert?.container.length
                          }
                          title={"Select Containers"}
                          ExpandView={
                            <div className="col-lg-12">
                              <div className="my-4">
                                <div
                                  className="mb-3 "
                                  style={getLanguageBasedAlignmentTable()}
                                >
                                  <Form.Label>
                                    {translate("Containers")}
                                  </Form.Label>
                                  <CustomMultiSelect
                                    options={allContainersLimited?.map(
                                      (el) => ({
                                        id: el?.id,
                                        name: el?.container_name,
                                        container_name: el?.container_name,
                                      })
                                    )}
                                    displayValue="name"
                                    selectedValues={containers}
                                    onSelect={(data) => setContainers(data)}
                                    onRemove={(data) => setContainers(data)}
                                  />
                                </div>
                              </div>
                            </div>
                          }
                        />
                        <Divider />

                        <div className="col-lg-12">
                          <label className="my-3">Users (to be notified)</label>
                          <CustomMultiSelect
                            options={allCustomerNamesList}
                            displayValue={"customer_name"}
                            selectedValues={users}
                            onSelect={(data) => handleAssignUsers(data)}
                            onRemove={(data) => handleAssignUsers(data)}
                            isAssignContainer={true}
                          />
                        </div>
                      </div>
                      {users && !!users.length && (
                        <div>
                          <Divider />
                          <Typography
                            sx={{
                              color: (theme) => theme.palette.grey3.main,
                              mb: "5px",
                              mt: "30px",
                            }}
                            fontSize={"13px"}
                            textTransform={"uppercase"}
                          >
                            List Of Users to be notified
                          </Typography>
                          {users.map((user) => (
                            <div key={user?.customer_name}>
                              <Divider />
                              <Box
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "space-between",
                                  backgroundColor: "white",
                                  padding: "10px 20px",
                                  width: "100%",
                                  margin: "5px 0",
                                }}
                              >
                                {/* Left Side with Avatar and Text */}
                                <Box
                                  sx={{ display: "flex", alignItems: "center" }}
                                >
                                  {/* Avatar with icon */}
                                  <Avatar
                                    sx={{
                                      bgcolor: "#7B47F1",
                                      marginRight: "15px",
                                      width: 26,
                                      height: 26,
                                    }}
                                  >
                                    <AccountCircleOutlined fontSize="small" />
                                  </Avatar>

                                  {/* Text */}
                                  <Typography
                                    sx={{ fontWeight: 500, color: "#333" }}
                                  >
                                    {user?.customer_name}
                                  </Typography>
                                </Box>

                                {/* Close Button */}
                                <IconButton
                                  onClick={() =>
                                    setUsers(
                                      users.filter(
                                        (u) =>
                                          u?.id !==
                                          user?.id
                                      )
                                    )
                                  }
                                  sx={{ padding: "5px" }}
                                >
                                  <Close fontSize="small" />
                                </IconButton>
                              </Box>
                              <Divider />
                            </div>
                          ))}
                        </div>
                      )}
                      <Typography
                        sx={{
                          color: (theme) => theme.palette.grey3.main,
                          mb: "5px",
                          mt: "30px",
                        }}
                        fontSize={"13px"}
                      >
                        SET RULES
                      </Typography>
                      <Divider />
                      <div className="row py-3">
                        <FormAccordion
                          defaultOpen={
                            selectedAlert && !!selectedAlert?.rule.length
                          }
                          title={"Select Rules"}
                          ExpandView={
                            <div className="col-lg-12">
                              <label className="my-2">Rules</label>
                              <CustomMultiSelect
                                singleSelect
                                options={ruleList ?? []}
                                displayValue="name"
                                selectedValues={Rule}
                                onSelect={(data) => setRule(data)}
                                onRemove={(data) => setRule(data)}
                                onIt={true}
                              />
                            </div>
                          }
                        />
                        <FormAccordion
                          title={"Select Rule Schedule"}
                          ExpandView={
                            <div className="col-lg-12">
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
                          }
                        />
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
                    <button
                      type="button"
                      onClick={onHide}
                      className="btn-null btn"
                    >
                      {translate("Cancel")}
                    </button>
                  </div>
                  <Box
                    display={"flex"}
                    alignItems={"center"}
                    gap={"10px"}
                    className=""
                  >
                    <button
                      type="button"
                      onClick={onSubmit}
                      className="btn-fill btn"
                      disabled={alertLoading}
                    >
                      {translate("Save")}
                    </button>
                  </Box>
                </Box>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </LayoutContainer>
  );
};
