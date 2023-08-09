import { useEffect, useState } from "react";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect";
import { useDispatch, useSelector } from "react-redux";
import {
  addContainerGroup,
  getAllContainerGroup,
  allContainersByCustomer,
} from "../../API/Container/ContainerGroup";
import { toast } from "react-toastify";
import {
  ALL_CONTAINER_GROUP,
  GET_ALL_CONTAINER_BY_CUSTOMER_SUCCESS,
} from "../../Redux/Action/types";
import { validateContainerGroupDetails } from "../../helpers/Validation";
import { CheckIsItAccessible } from "../../Helper";
import { translate } from "../../helpers/common";
import { CurrencyInput } from "../../Components/Currency";
import { Form } from "react-bootstrap";

export const AddContainerGroupDialog = (props) => {
  const [form, setForm] = useState({
    name: "",
    // work_plan: [],
    currency: "",
  });
  const dispatch = useDispatch();
  const { allWorkPlan, allContainersLimited, allContainerByCustomer } =
    useSelector((state) => state.containerReducer);
  const [customerGroups, setCustomerGroups] = useState([]);
  const { AllCustomer } = useSelector((state) => state.userReducer);
  const [workPlan, setWorkPlan] = useState([]);
  const [CustomersOptions, setCustomersOptions] = useState([]);
  const [VehicleCustomer, setVehicleCustomer] = useState([]);
  const [CustomersFilter, setCustomersFilter] = useState([]);
  const [containerGroups, setContainerGroups] = useState([]);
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

      addContainerGroup({ ...form, customer })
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
          <div className="modal-body">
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
                        <CustomMultiSelect
                          dontShowSelected={false}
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
                    </div>
                  </div>
                  <div className="col-lg-4">
                    <Form.Group className=" ">
                      <Form.Label>Type</Form.Label>
                      <Form.Select
                        aria-label="Default select example"
                        value={{ id: "a", name: "a" }}
                        onChange={(e) => {}}
                      >
                        <option style={{ border: "2px solid green" }}>
                          Type{" "}
                        </option>
                        {[
                          { name: "container a", id: "container a" },
                          {
                            name: "container b",
                            id: "container b",
                          },
                          {
                            name: "container c",
                            id: "container c",
                          },
                        ].map((data, index) => {
                          return (
                            <option key={index} value={data.id}>
                              {data.name}
                            </option>
                          );
                        })}
                      </Form.Select>
                    </Form.Group>
                  </div>
                  <div className="col-lg-4">
                    <div>
                      <CustomMultiSelect
                        options={[
                          { name: "container a", id: "container a" },
                          {
                            name: "container b",
                            id: "container b",
                          },
                          {
                            name: "container c",
                            id: "container c",
                          },
                        ]}
                        displayValue="name"
                        selectedValues={[
                          { name: "container a", id: "container a" },
                        ]}
                        onSelect={(data) => {}}
                        onRemove={(data) => {}}
                      />
                    </div>
                  </div>
                  <div className="col-lg-4">
                    <div>
                      <CustomMultiSelect
                        options={[
                          { name: "container a", id: "container a" },
                          {
                            name: "container b",
                            id: "container b",
                          },
                          {
                            name: "container c",
                            id: "container c",
                          },
                        ]}
                        displayValue="name"
                        selectedValues={[
                          { name: "container a", id: "container a" },
                        ]}
                        onSelect={(data) => {}}
                        onRemove={(data) => {}}
                      />
                    </div>
                  </div>
                  <div className="col-lg-4">
                    <Form.Group className=" ">
                      <Form.Label>Type</Form.Label>
                      <Form.Select
                        aria-label="Default select example"
                        value={{ id: "a", name: "a" }}
                        onChange={(e) => {}}
                      >
                        <option>{translate("Select_Type")}</option>
                        {[
                          { name: "container a", id: "container a" },
                          {
                            name: "container b",
                            id: "container b",
                          },
                          {
                            name: "container c",
                            id: "container c",
                          },
                        ].map((data, index) => {
                          return (
                            <option key={index} value={data.id}>
                              {data.name}
                            </option>
                          );
                        })}
                      </Form.Select>
                    </Form.Group>
                  </div>
                  <div className="col-lg-4">
                    <button
                      style={{
                        color: "#fff",
                        backgroundColor: "#7E8299",
                        borderRadius: "6px",
                        padding: "10px",
                        border: "none",
                        width: "100%",
                      }}
                    >
                      Set Filters
                    </button>
                  </div>
                  <div className="col-lg-4">
                    <button
                      style={{
                        color: "black",
                        border: "1px solid black",
                        backgroundColor: "#fff",
                        borderRadius: "6px",
                        padding: "10px",
                        width: "100%",
                      }}
                    >
                      Set Filters
                    </button>
                  </div>
                </div>
                {/* {CheckIsItAccessible("assignCustomer", "customer") && (
                  <div className="col-lg-12">
                    <label className="form-label">
                      {translate("Assign_Customer(s)")}
                    </label>
                    <CustomMultiSelect
                      options={AllCustomer?.results}
                      displayValue={"customer_name"}
                      selectedValues={customerGroups}
                      onSelect={(data) => {
                        handleAssignCustomer(data);
                        setVehicleCustomer(data);
                      }}
                      onRemove={(data) => {
                        handleAssignCustomer(data);
                        setVehicleCustomer(data);
                      }}
                    />
                  </div>
                )} */}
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
          <div className="modal-footer">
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
