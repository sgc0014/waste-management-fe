import { useEffect, useState } from "react";
import CustomMultiSelect, {
  ContainerNameSelectSection,
} from "../../Components/CustomMultiSelect/CustomMultiSelect";
import { useDispatch, useSelector } from "react-redux";
import {
  addContainerGroup,
  getAllContainerGroup,
  allContainersByCustomer,
} from "../../API/Container/ContainerGroup";
import { toast } from "react-toastify";
import {
  ALL_CONTAINER_GROUP,
  ALL_CONTAINER_TYPE,
  GET_ALL_CONTAINER_BY_CUSTOMER_SUCCESS,
  GET_ALL_CONTAINER_SUCCESS,
} from "../../Redux/Action/types";
import { validateContainerGroupDetails } from "../../helpers/Validation";
import { CheckIsItAccessible } from "../../Helper";
import { translate } from "../../helpers/common";
import { CurrencyInput } from "../../Components/Currency";
import { Form } from "react-bootstrap";
import { getContainerTypeLimited } from "@/API/Container/ContainerType";
import {
  allRegionByCustomer,
  getAllRegionWithLimitedData,
  getRegionLinked,
} from "@/Redux/Action/regionAction";
import {
  allSiteByCustomer,
  getAllSitesWithLimitedData,
  getSiteLinked,
} from "@/Redux/Action/siteAction";
import { getAllContainers } from "@/API/Container/Container";
import {
  getAllCitiesByCustomer,
  getAllCitiesWithLimitedData,
  getCityLinked,
} from "@/Redux/Action/cityAction";
import {
  allZoneByCustomer,
  getAllZonesWithLimitedData,
  getLinkedZone,
} from "@/Redux/Action/zoneAction";
import { getLocationByCustomer } from "@/Redux/Action/locationAction";
import SelectInput from "@/Components/SelectInput";

export const AddContainerGroupDialog = (props) => {
  const [form, setForm] = useState({
    name: "",
    // work_plan: [],
    currency: "",
  });
  const dispatch = useDispatch();
  const { allWorkPlan, allContainersLimited, allContainerByCustomer } =
    useSelector((state) => state.containerReducer);
  const { allRegion, Region, selectedRegionDetails } = useSelector(
    (state) => state.regionReducer
  );
  const { allSite, Sites, selectedSiteDetails } = useSelector(
    (state) => state.siteReducer
  );
  const { Zones, allZone } = useSelector((state) => state.zoneReducer);
  const { Cities, allCity, selectedCityDetails } = useSelector(
    (state) => state.cityReducer
  );

  const [customerGroups, setCustomerGroups] = useState([]);
  const { AllCustomer } = useSelector((state) => state.userReducer);
  const [workPlan, setWorkPlan] = useState([]);
  const [CustomersOptions, setCustomersOptions] = useState([]);
  const [VehicleCustomer, setVehicleCustomer] = useState([]);
  const [CustomersFilter, setCustomersFilter] = useState([]);
  const [containerGroups, setContainerGroups] = useState([]);
  const [selectedContainerType, setSelectedContainerType] = useState([]);
  const [selectedRegion, setSelectedRegion] = useState([]);
  const [selectedCity, setSelectedCity] = useState([]);
  const [selectedZone, setSelectedZone] = useState([]);
  const [selectedSiteId, setSelectedSiteId] = useState([]);
  const [selectedContainer, setSelectedContainer] = useState([]);
  const [containerName, setContainerName] = useState();
  const [loading, setLoading] = useState(false);
  const onHandleChange = (name, value) => {
    setForm({ ...form, [name]: value });
  };
  const [disableSave, setDisableSave] = useState(false);
  const handleAssignWorkPlan = (selectedWorkPlanList = []) => {
    setWorkPlan(selectedWorkPlanList);

    const WorkPlanIds = selectedWorkPlanList.map(
      (selectedWorkPlanDetails) => selectedWorkPlanDetails.id
    );
    setForm({ ...form, ["work_plan"]: WorkPlanIds[0] });
  };
  const handleAssignContainer = (selectedContainerList = []) => {
    setContainerGroups(selectedContainerList);

    console.log("containerGr", containerGroups);
    const containerIds = selectedContainerList?.map((item) => item.id);
    setForm({ ...form, ["containers"]: containerIds });
  };

  const handleAssignCustomer = (selectedCustomerList = []) => {
    setCustomerGroups(selectedCustomerList);

    const customerIds = selectedCustomerList?.map((item) => item.id);
    setForm({ ...form, ["customer"]: customerIds });

    setSelectedCity([]);

    setSelectedZone([]);

    setSelectedRegion([]);

    setSelectedSiteId([]);

    setSelectedContainer([]);
  };

  useEffect(() => {
    let temp = [];
    AllCustomer?.results &&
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
      allContainersByCustomer(customerIds)
        .then((response) => {
          dispatch({
            type: GET_ALL_CONTAINER_BY_CUSTOMER_SUCCESS,
            payload: response?.data?.results,
          });
        })
        .catch((error) => {
          toast.error("Something went wrong. Please try again!!");
        });
    }
  }, [VehicleCustomer]);

  const getAllContainerGroupList = (page) => {
    getAllContainerGroup(1, 10)
      .then((response) => {
        dispatch({
          type: ALL_CONTAINER_GROUP,
          payload: response?.data?.results,
        });
      })
      .catch((error) => {
        toast.error("Something went wrong. Please try again!!");
      });
  };
  const resetForm = () => {
    setForm({
      name: "",
      // capacity: "",
      description: "",
    });
    setContainerGroups([]);
    setWorkPlan([]);
    setDisableSave(false);
  };

  const onHandleSubmit = async (type) => {
    const validationStatus = await validateContainerGroupDetails(form);
    if (validationStatus) {
      setDisableSave(true);
      let customer = [];
      if (form?.customer && form?.customer.length > 0) {
        if (Object.keys(form?.customer[0])?.includes("id")) {
          form?.customer?.map((item) => customer.push(item.id));
        } else {
          customer = form?.customer;
        }
      }

      addContainerGroup({
        ...form,
        customer,
        containers: selectedContainer.map((el) => el?.id),
      })
        .then(async (response) => {
          await getAllContainerGroupList();
          toast.success("Successfully Container group added!!");
          if (type === "save") {
            setForm({});
            props?.onHide();
          } else {
            resetForm();
          }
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
    getContainerTypeLimited()
      .then((response) => {
        dispatch({
          type: ALL_CONTAINER_TYPE,
          payload: response?.data,
        });
      })
      .catch((error) => {
        toast.error("Something went wrong please try again");
      });
    dispatch(getAllRegionWithLimitedData());
    dispatch(getAllSitesWithLimitedData());
    dispatch(getAllCitiesWithLimitedData());
    dispatch(getAllZonesWithLimitedData());

    getAllContainers(1, 99999999)
      .then((response) => {
        dispatch({
          type: GET_ALL_CONTAINER_SUCCESS,
          payload: response?.data?.results,
        });
      })
      .catch((error) => {
        toast.error("Something went wrong, please try again");
      });
  }, []);

  useEffect(() => {
    if (VehicleCustomer && VehicleCustomer.length) {
      const customerIds = VehicleCustomer.map((customer) => customer.id);
      dispatch(allZoneByCustomer(customerIds));
      dispatch(getLocationByCustomer(customerIds.join(",")));
      dispatch(getAllCitiesByCustomer(customerIds));
      dispatch(allRegionByCustomer(customerIds));
      dispatch(allSiteByCustomer(customerIds));
    }
  }, [VehicleCustomer]);

  useEffect(() => {
    if (selectedCity && selectedCity.length) {
      const cityIds = selectedCity.map((v) => v.id);
      const zoneIds = selectedZone.map((v) => v.id);
      const customerIds = VehicleCustomer.map((customer) => customer.id);

      dispatch(getCityLinked(cityIds, customerIds));
      !!zoneIds.length && dispatch(getLinkedZone(zoneIds, customerIds));
    }
  }, [selectedCity]);

  useEffect(() => {
    if (selectedZone && selectedZone.length) {
      const cityIds = selectedCity.map((v) => v.id);
      const zoneIds = selectedZone.map((v) => v.id);
      const customerIds = VehicleCustomer.map((customer) => customer.id);

      !!cityIds.length && dispatch(getCityLinked(cityIds, customerIds));
      dispatch(getLinkedZone(zoneIds, customerIds));
    }
  }, [selectedZone]);

  useEffect(() => {
    if (selectedSiteId && selectedSiteId.length) {
      const siteIds = selectedSiteId.map((v) => v.id);
      const customerIds = VehicleCustomer.map((customer) => customer.id);

      !!siteIds.length && dispatch(getSiteLinked(siteIds, customerIds));
    }
  }, [selectedSiteId]);

  useEffect(() => {
    if (selectedRegion && selectedRegion.length) {
      const regionIds = selectedRegion.map((v) => v.id);
      const customerIds = VehicleCustomer.map((customer) => customer.id);

      !!regionIds.length && dispatch(getRegionLinked(regionIds, customerIds));
    }
  }, [selectedRegion]);

  const { allContainerType, allContainers } = useSelector(
    (state) => state.containerReducer
  );
  const handleAddOption = (data, type) => {
    if (type === "container_type") {
      setSelectedContainerType(data);
    }
    if (type === "city") {
      setSelectedCity(data);
    }
    if (type === "zone") {
      setSelectedZone(data);
    }
    if (type === "region") {
      setSelectedRegion(data);
    }
    if (type === "site_id") {
      setSelectedSiteId(data);
    }
    if (type === "container") {
      setSelectedContainer(data);
    }
  };

  const handleRemoveOption = (data, type) => {
    if (type === "container_type") {
      console.log("addremove", data);
      setSelectedContainerType(data);
    }
    if (type === "city") {
      setSelectedCity(data);
    }
    if (type === "zone") {
      setSelectedZone(data);
    }
    if (type === "region") {
      setSelectedRegion(data);
    }
    if (type === "site_id") {
      setSelectedSiteId(data);
    }
    if (type === "container") {
      setSelectedContainer(data);
    }
  };

  const handleSetFilter = (e, name) => {
    if (e && e?.preventDefault) {
      e?.preventDefault();
    }
    setLoading(true);
    getAllContainers(
      1,
      99999999,
      null,
      selectedContainerType
        ? selectedContainerType?.map((el) => el?.id)?.join(",")
        : null,
      null,

      name,
      null,

      selectedSiteId ? selectedSiteId?.map((el) => el?.id)?.join(",") : null,
      selectedRegion ? selectedRegion?.map((el) => el?.id).join(",") : null,
      selectedCity ? selectedCity?.map((el) => el?.id).join(",") : null,
      selectedZone ? selectedZone?.map((el) => el?.id).join(",") : null
    )
      .then((response) => {
        dispatch({
          type: GET_ALL_CONTAINER_SUCCESS,
          payload: response?.data?.results,
        });
        setLoading(false);
      })
      .catch((error) => {
        toast.error("Something went wrong, please try again");
        setLoading(false);
      });
  };

  const handleClear = (e) => {
    e.preventDefault();
    setSelectedContainer([]);
    setSelectedContainerType([]);
    setSelectedRegion([]);
    setSelectedSiteId([]);
    setContainerName("");
    getAllContainers(1, 99999999)
      .then((response) => {
        dispatch({
          type: GET_ALL_CONTAINER_SUCCESS,
          payload: response?.data?.results,
        });
      })
      .catch((error) => {
        toast.error("Something went wrong, please try again");
      });
  };
  console.log(
    "containerType",
    selectedContainerType,
    "reson",
    selectedRegion,
    "siteid",
    selectedSiteId
  );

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
              {translate("Add New Container Group")}
            </div>
            <button
              type="button"
              className="btn-close"
              aria-label="Close"
              onClick={props?.onHide}
            ></button>
          </div>
          <div
            className="modal-body"
            dir={localStorage.getItem("language") === "he" ? "rtl" : "ltr"}
          >
            <form className="">
              <div className="row">
                <div className="col-lg-6 mb-3">
                  <div>
                    <label className="form-label">
                      {translate("Container Group Name")}{" "}
                      <span className="require-star">*</span>{" "}
                    </label>
                    <input
                      placeholder={translate("Name Here")}
                      type="text"
                      name="name"
                      id=""
                      className="form-control"
                      onChange={(e) =>
                        onHandleChange(e.target.name, e.target.value)
                      }
                      value={form?.name}
                    />
                  </div>
                </div>
                <div className="col-lg-6 mb-3"></div>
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
                          onHandleChange(e.target.name, e.target.value)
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
                          onHandleChange(e.target.name, e.target.value)
                        }
                      />
                      <span className="">%</span>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6 mb-3"></div>
                {CheckIsItAccessible("assignCustomer", "customer") && (
                  <div className="col-lg-12">
                    <label className="form-label">
                      {translate("Assign_Customer(s)")}
                      <span className="require-star">*</span>
                    </label>
                    <SelectInput
                      placeholder={"Assign Customers"}
                      options={AllCustomer?.results}
                      displayValue={"customer_name"}
                      selectedValues={customerGroups}
                      onApply={(data) => {
                        handleAssignCustomer(data);
                        setVehicleCustomer(data);
                      }}
                    />
                  </div>
                )}
                <div
                  className="row mt-3"
                  style={{
                    border: "1px solid #E9E9ED",
                    borderRadius: "6px",
                    padding: "1rem .5rem",
                    marginLeft: ".7rem",
                    width: "96%",
                    alignItems: "center",
                  }}
                >
                  <div className="col-lg-12">
                    <div className="mb-3">
                      <label className="form-label">
                        {translate("Assign Containers")}
                      </label>
                      <div>
                        <SelectInput
                          placeholder={"Assign Containers"}
                          options={
                            VehicleCustomer.length === 0
                              ? allContainerByCustomer?.map((el) => ({
                                  id: el?.id,
                                  name: el?.container_id,
                                  container_name: el?.container_name,
                                }))
                              : allContainers?.map((el) => ({
                                  id: el?.id,
                                  name: el?.container_id,
                                  container_name: el?.container_name,
                                }))
                          }
                          displayValue={"name"}
                          selectedValues={selectedContainer}
                          onApply={(data) => {
                            handleAddOption(data, "container");
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="col-lg-4" style={{ marginBottom: "10px" }}>
                    <div>
                      <CustomMultiSelect
                        options={
                          VehicleCustomer.length === 0
                            ? Cities
                            : allCity?.results
                        }
                        displayValue="name"
                        placeholder={"City"}
                        title={"City"}
                        selectedValues={selectedCity}
                        onSelect={(data) => {
                          if (
                            CheckIsItAccessible("assignCustomer", "customer") &&
                            customerGroups.length === 0
                          ) {
                            toast.error("Please select a customer.");
                            return;
                          }

                          handleAddOption(data, "city");
                        }}
                        onRemove={(data) => {
                          handleRemoveOption(data, "city");
                        }}
                        onIt={true}
                      />
                    </div>
                  </div>
                  <div className="col-lg-4" style={{ marginBottom: "10px" }}>
                    <div>
                      <CustomMultiSelect
                        options={
                          selectedCity.length !== 0
                            ? selectedCityDetails?.results?.linked_zones
                            : customerGroups.length === 0
                            ? Zones
                            : allZone
                        }
                        displayValue="name"
                        placeholder={"Zone"}
                        title={"Zone"}
                        selectedValues={selectedZone}
                        onSelect={(data) => {
                          if (
                            CheckIsItAccessible("assignCustomer", "customer") &&
                            customerGroups.length === 0
                          ) {
                            toast.error("Please select a customer.");
                            return;
                          }

                          handleAddOption(data, "zone");
                        }}
                        onRemove={(data) => {
                          handleRemoveOption(data, "zone");
                        }}
                        onIt={true}
                      />
                    </div>
                  </div>
                  <div className="col-lg-4" style={{ marginBottom: "10px" }}>
                    <div>
                      <CustomMultiSelect
                        options={
                          selectedCity.length !== 0
                            ? selectedCityDetails?.results?.linked_regions
                            : customerGroups.length === 0
                            ? Region
                            : allRegion?.results
                        }
                        displayValue="name"
                        placeholder={"Region"}
                        title={"Reason"}
                        selectedValues={selectedRegion}
                        onSelect={(data) => {
                          if (
                            CheckIsItAccessible("assignCustomer", "customer") &&
                            customerGroups.length === 0
                          ) {
                            toast.error("Please select a customer.");
                            return;
                          }

                          handleAddOption(data, "region");
                        }}
                        onRemove={(data) => {
                          handleRemoveOption(data, "region");
                        }}
                        onIt={true}
                      />
                    </div>
                  </div>
                  <div className="col-lg-4" style={{ marginBottom: "10px" }}>
                    <div style={{ marginBottom: "10px" }}>
                      <CustomMultiSelect
                        options={
                          selectedRegion.length !== 0
                            ? selectedRegionDetails?.results?.linked_sites
                            : selectedCity.length !== 0
                            ? selectedCityDetails?.results?.linked_sites
                            : customerGroups.length === 0
                            ? Sites
                            : allSite?.results
                        }
                        displayValue="name"
                        placeholder={"SiteID"}
                        title={"Site ID"}
                        selectedValues={selectedSiteId}
                        onSelect={(data) => {
                          if (
                            CheckIsItAccessible("assignCustomer", "customer") &&
                            customerGroups.length === 0
                          ) {
                            toast.error("Please select a customer.");
                            return;
                          }

                          handleAddOption(data, "site_id");
                        }}
                        onRemove={(data) => {
                          handleRemoveOption(data, "site_id");
                        }}
                        onIt={true}
                      />
                    </div>
                  </div>
                  <div className="col-lg-4" style={{ marginBottom: "10px" }}>
                    <div>
                      <CustomMultiSelect
                        singleSelect={true}
                        options={allContainerType?.results}
                        displayValue="name"
                        title={"Container type"}
                        placeholder={"Type"}
                        selectedValues={selectedContainerType}
                        onSelect={(data) => {
                          handleAddOption(data, "container_type");
                        }}
                        onRemove={(data) => {
                          handleRemoveOption(data, "container_type");
                        }}
                        onIt={true}
                      />
                    </div>
                  </div>
                  <div className="col-lg-4" style={{ marginBottom: "10px" }}>
                    <div>
                      <input
                        placeholder="Name Here"
                        type="text"
                        name="name"
                        id=""
                        className="form-control"
                        onChange={(e) => {
                          setContainerName(e.target.value);
                          handleSetFilter(null, e.target.value);
                        }}
                        value={containerName}
                      />
                    </div>
                  </div>
                  <div className="col-lg-4" style={{ marginBottom: "10px" }}>
                    <button
                      style={{
                        color: "#fff",
                        backgroundColor: "#7E8299",
                        borderRadius: "6px",
                        padding: "10px",
                        border: "none",
                        width: "100%",
                      }}
                      onClick={handleSetFilter}
                    >
                      {loading ? "Loading..." : "Set Filters"}
                    </button>
                  </div>
                  <div className="col-lg-4" style={{ marginBottom: "10px" }}>
                    <button
                      style={{
                        color: "black",
                        border: "1px solid black",
                        backgroundColor: "#fff",
                        borderRadius: "6px",
                        padding: "10px",
                        width: "100%",
                      }}
                      onClick={handleClear}
                    >
                      Clear
                    </button>
                  </div>
                </div>

                {/* {CheckIsItAccessible('assignCustomer', 'customer') && (
                  <div className="col-lg-12">
                    <label className="form-label">
                      {translate('Customer(s)')}
                    </label>
                    <CustomMultiSelect
                      options={CustomersOptions}
                      displayValue="name"
                      selectedValues={VehicleCustomer}
                      onSelect={(data) => setVehicleCustomer(data)}
                      onRemove={(data) => setVehicleCustomer(data)}
                    />
                  </div>
                )} */}

                {/* <div
                  className="row mt-3"
                  style={{
                    background: "#F5F8FA",
                    padding: "16px 10px",
                    margin: "0 auto",
                    width: "96%",
                  }}
                >
                  <div className="col-lg-6">
                    <label className="form-label">
                      {translate("Assign Containers")}
                    </label>
                    <CustomMultiSelect
                      dontShowSelected={true}
                      options={
                        VehicleCustomer.length === 0
                          ? allContainersLimited?.results
                          : allContainerByCustomer
                      }
                      displayValue={"container_id"}
                      selectedValues={containerGroups}
                      onSelect={(data) => handleAssignContainer(data)}
                      onRemove={(data) => handleAssignContainer(data)}
                    />
                  </div>
                  <div className="col-lg-6">
                    <Form.Group
                      className="mb-3 zone-type-created add-location-field"
                      controlId=""
                    >
                      <Form.Label>
                        {translate("Groupped Containers")}
                      </Form.Label>{" "}
                      {console.log("containerGroups==>", containerGroups)}
                      <CustomMultiSelect
                        onlyShowSelected={true}
                        options={
                          VehicleCustomer.length === 0
                            ? allContainersLimited?.results
                            : allContainerByCustomer
                        }
                        displayValue="container_id"
                        selectedValues={containerGroups}
                        onSelect={(data) => handleAssignContainer(data)}
                        onRemove={(data) => handleAssignContainer(data)}
                        disable={disableSave}
                      />
                    </Form.Group>
                  </div>
                </div> */}

                <div className="col-lg-12 mt-3">
                  <div className="mb-3">
                    <label className="form-label">
                      {translate("Description")}
                      <span className="require-star">*</span>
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

                {/* <div className="hide-option-preview col-lg-12">
                  <div className="mb-3 zone-type-created add-location-field">
                    <label className="form-label">
                      {translate("Select_Workplan")}
                      <span className="require-star">*</span>{" "}
                    </label>
                    <CustomMultiSelect
                      singleSelect
                      options={allWorkPlan}
                      displayValue={"title"}
                      selectedValues={workPlan}
                      onSelect={(data) => handleAssignWorkPlan(data)}
                      onRemove={(data) => handleAssignWorkPlan(data)}
                    />
                  </div>
                </div> */}
              </div>
            </form>
          </div>
          <div
            className="modal-footer"
            dir={localStorage.getItem("language") === "he" ? "rtl" : "ltr"}
          >
            <div className="model-footer-left">
              <button
                type="button"
                className="btn-null btn"
                onClick={props?.onHide}
              >
                {translate("Cancel")}
              </button>
            </div>
            <div className="model-footer-right">
              <button
                type="button"
                className="btn-outline btn"
                disabled={disableSave}
                onClick={() => onHandleSubmit("save&another")}
              >
                {translate("Save_&_Add_Another")}
              </button>
              <button
                type="button"
                className="btn-fill btn"
                onClick={() => onHandleSubmit("save")}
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
