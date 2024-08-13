import { useEffect, useState } from "react";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect";
import { useDispatch, useSelector } from "react-redux";
import { validateContainerGroupDetails } from "../../helpers/Validation";
import {
  ALL_CONTAINER_GROUP,
  ALL_CONTAINER_TYPE,
  GET_ALL_CONTAINER_BY_CUSTOMER_SUCCESS,
  GET_ALL_CONTAINER_SUCCESS,
  UPDATE_CONATINER_GROUP,
} from "../../Redux/Action/types";
import {
  allContainersByCustomer,
  getAllContainerGroup,
  updateSingleContainerGroup,
} from "../../API/Container/ContainerGroup";
import { toast } from "react-toastify";
import { CheckIsItAccessible, containsForbiddenSymbols } from "../../Helper";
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
import { getAllContainersLimited } from "@/API/Container/Container";
import { allZoneByCustomer, getAllZonesWithLimitedData, getLinkedZone } from "@/Redux/Action/zoneAction";
import {
  getAllCitiesByCustomer,
  getAllCitiesWithLimitedData,
  getCityLinked,
} from "@/Redux/Action/cityAction";
import { getLocationByCustomer } from "@/Redux/Action/locationAction";
import SelectInput from "@/Components/SelectInput";
import _ from "lodash";
import { useTranslation } from "react-i18next";


export const EditContainerGroupDialog = (props) => {
  const dispatch = useDispatch();
  const [form, setForm] = useState(props?.singleContainerGroup);
  const [VehicleCustomer, setVehicleCustomer] = useState([]);

  const {
    allWorkPlan,
    allContainersLimited,
    allContainerByCustomer,
    allContainers,
    allContainerType,
  } = useSelector((state) => state.containerReducer);
  const {t:translate} = useTranslation()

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

  const [customerGroups, setCustomerGroups] = useState(
    props?.singleContainerGroup?.customer
  );
  const { AllCustomer } = useSelector((state) => state.userReducer);
  const [workPlan, setWorkPlan] = useState([
    props?.singleContainerGroup?.work_plan,
  ]);
  const [containerGroups, setContainerGroups] = useState(
    props?.singleContainerGroup?.containers
  );
  const [selectedContainerType, setSelectedContainerType] = useState([]);
  const [selectedCity, setSelectedCity] = useState([]);
  const [selectedZone, setSelectedZone] = useState([]);
  const [selectedRegion, setSelectedRegion] = useState([]);
  const [selectedSiteId, setSelectedSiteId] = useState([]);
  const [selectedContainer, setSelectedContainer] = useState(
    props?.singleContainerGroup?.containers
  );
  const [containerName, setContainerName] = useState();
  const [loading, setLoading] = useState(false);
  const [containerType, setContainerType] = useState( props?.singleContainerGroup?.container_types);


  const onHandleChange = (name, value) => {
    setForm({ ...form, [name]: value });
  };
  const handleAssignWorkPlan = (selectedWorkPlanList = []) => {
    setWorkPlan(selectedWorkPlanList);

    const WorkPlanIds = selectedWorkPlanList.map(
      (selectedWorkPlanDetails) => selectedWorkPlanDetails.id
    );
    setForm({ ...form, ["work_plan"]: WorkPlanIds[0] });
  };
  const handleAssignContainer = (selectedContainerList = []) => {
    setContainerGroups(selectedContainerList);

    const containerIds = selectedContainerList?.map((item) => item.id);
    setForm({ ...form, ["containers"]: containerIds });
  };

  const handleAssignCustomer = (selectedCustomerList = []) => {
    setCustomerGroups(selectedCustomerList);

    const customerIds = selectedCustomerList?.map((item) => item.id);
    setForm({ ...form, ["customer"]: customerIds });
  };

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


  const onHandleSubmit = (e) => {
    
    e.preventDefault();
    if (containsForbiddenSymbols(form?.name)) {
      toast.error(
        translate(
          "Forbidden symbol detected in name. Please remove it"
        )
      );
      return;
    }
    const validationStatus = validateContainerGroupDetails({...form,
      containers: selectedContainer.map((el) => el?.id),
      containers: selectedContainer.map((el) => el?.id),
    });
    if (validationStatus) {
      let customer = [];
      if (form?.customer.length > 0) {
        if (Object.keys(form?.customer[0])?.includes("id")) {
          form?.customer?.map((item) => customer.push(item.id));
        } else {
          customer = form?.customer;
        }
      }

      form.containers = selectedContainer.map((el) => el?.id);
      form.container_types = containerType.map((el) => el?.id)

      const data = {
        ...form,
        name: form?.name,
        description: form?.description,
        work_plan: form?.work_plan?.id,
        containers: form?.containers,
        customer: customer,
        collection_cost: form?.collection_cost,
        currency: form?.currency,
      };
      dispatch({
        type: UPDATE_CONATINER_GROUP,
        payload: form,
      });
      updateSingleContainerGroup(form?.id, data)
        .then(async () => {
          await getAllContainerGroupList();

          props?.setSingleContainerGroup({});
          toast.success("Container Group Updated Successfully!");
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
            type: UPDATE_CONATINER_GROUP,
            payload: props?.form,
          });
        });
      props?.onHide();
    }
  };
  useEffect(() => {
    if (_.isEmpty(allContainerType)) {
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
    }
    if (Region && _.isEmpty(Region) && customerGroups.length === 0) {
      dispatch(getAllRegionWithLimitedData());
    }
    if (Sites && _.isEmpty(Sites) && customerGroups.length === 0) {
      dispatch(getAllSitesWithLimitedData());
    }
    if (Cities && _.isEmpty(Cities) && customerGroups.length === 0) {
      dispatch(getAllCitiesWithLimitedData());
    }
    if (Zones && _.isEmpty(Zones) && customerGroups.length === 0) {
      dispatch(getAllZonesWithLimitedData());
    }
    if (_.isEmpty(allContainers) && customerGroups.length === 0) {
      getAllContainersLimited(1, 99999999)
        .then((response) => {
          dispatch({
            type: GET_ALL_CONTAINER_SUCCESS,
            payload: response?.data?.results,
          });
        })
        .catch((error) => {
          toast.error("Something went wrong, please try again");
        });
    }
  }, []);

  
  useEffect(() => {
    if (customerGroups && customerGroups.length) {
      const customerIds = customerGroups.map((customer) => customer.id);
      dispatch(allZoneByCustomer(customerIds));
      dispatch(getLocationByCustomer(customerIds.join(",")));
      dispatch(getAllCitiesByCustomer(customerIds));
      dispatch(allRegionByCustomer(customerIds));
      dispatch(allSiteByCustomer(customerIds));
      getAllContainersLimited(
        1,
        99999999,
        customerGroups ? customerGroups?.map((el) => el?.id)?.join(",") : null,
        selectedContainerType
          ? selectedContainerType?.map((el) => el?.id)?.join(",")
          : null,
        null,
  
        containerName,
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
    }
  }, [customerGroups]);

  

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
      console.log("data", data);
      setSelectedContainer(data);
    }
  };
  const handleSetFilter = (e) => {
    e.preventDefault();
    setLoading(true);
    getAllContainersLimited(
      1,
      9999999,
      customerGroups ? customerGroups?.map((el) => el?.id)?.join(",") : null,

      selectedContainerType
        ? selectedContainerType?.map((el) => el?.id)?.join(",")
        : null,
      null,

      containerName,
      null,

      selectedSiteId ? selectedSiteId?.map((el) => el?.id)?.join(",") : null,
      selectedRegion ? selectedRegion?.map((el) => el?.id).join(",") : null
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
    getAllContainersLimited(
      1,
      9999999,
      customerGroups ? customerGroups?.map((el) => el?.id)?.join(",") : null
    )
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
              {translate("Edit Container Group")}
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
                <div className="col-lg-6">
                  <div className="mb-3">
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
                        {
                          if (containsForbiddenSymbols(e.target.value)) {
                            toast.error(
                              translate(
                                "Forbidden symbol detected in name. Please remove it"
                              )
                            );
                            return;
                          }
                          onHandleChange(e.target.name, e.target.value)}
                      }
                      value={form?.name}
                    />
                  </div>
                </div>
                <div className="col-lg-6 mb-3">
                  <div>
                    <label className="form-label">
                      {translate("Container Type")}{" "}
                      <span className="require-star">*</span>{" "}
                    </label>
                    <CustomMultiSelect
                        options={allContainerType?.results}
                        displayValue="name"
                        title={"Container type"}
                        placeholder={"Type"}
                        selectedValues={containerType}
                        onSelect={(data) => {
                         setContainerType(data)
                         setForm({ ...form, ["container_types"]: data })
                        }}
                        onRemove={(data) => {
                          setContainerType(data)
                         setForm({ ...form, ["container_types"]: data })


                        }}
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
                      <label className="form-label">Assign Containers</label>
                      <div>
                        <SelectInput
                          placeholder={"Assign Containers"}
                          options={allContainers?.map((el) => ({
                            id: el?.id,
                            name: el?.container_id,
                            container_name: el?.container_name,
                          }))}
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
                          customerGroups.length === 0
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
                          customerGroups.length === 0
                            ? Zones
                            : allZone?.results
                            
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
                      {console.log('selectedRegion',selectedRegion)}
                      <CustomMultiSelect
                        options={customerGroups.length === 0
                          ? Region
                          : allRegion?.results}
                        displayValue="name"
                        placeholder={"Region"}
                        title={"Reason"}
                        selectedValues={selectedRegion}
                        onSelect={(data) => {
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
                          customerGroups.length === 0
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
                        onChange={(e) => setContainerName(e.target.value)}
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
                      type="button"
                      onClick={(e) => handleSetFilter(e)}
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
                      type="button"
                      onClick={(e) => handleClear(e)}
                    >
                      Clear
                    </button>
                  </div>
                </div>

                <div className="col-lg-12">
                  <div className="mb-3">
                    <label className="form-label">
                      {translate("Description")}{" "}
                    </label>
                    <div className="form-floating">
                      <textarea
                        placeholder="Short Description Here(50 words)"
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

                      <label htmlFor="floatingTextarea2"></label>
                    </div>
                  </div>
                </div>

                {/* <div className="col-lg-12">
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
                className="btn-fill btn"
                onClick={onHandleSubmit}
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
