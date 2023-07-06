import { useEffect, useState } from "react";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect";
import { useDispatch, useSelector } from "react-redux";
import { validateContainerGroupDetails } from "../../helpers/Validation";
import {
  ALL_CONTAINER_GROUP,
  GET_ALL_CONTAINER_BY_CUSTOMER_SUCCESS,
  UPDATE_CONATINER_GROUP,
} from "../../Redux/Action/types";
import {
  allContainersByCustomer,
  getAllContainerGroup,
  updateSingleContainerGroup,
} from "../../API/Container/ContainerGroup";
import { toast } from "react-toastify";
import { CheckIsItAccessible } from "../../Helper";
import { translate } from "../../helpers/common";
import { CurrencyInput } from "../../Components/Currency";
import { Form } from "react-bootstrap";

export const EditContainerGroupDialog = (props) => {
  const dispatch = useDispatch();
  const [form, setForm] = useState(props?.singleContainerGroup);
  const [VehicleCustomer, setVehicleCustomer] = useState([]);

  const { allWorkPlan, allContainersLimited, allContainerByCustomer } =
    useSelector((state) => state.containerReducer);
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

  const onHandleSubmit = (e) => {
    e.preventDefault();
    const validationStatus = validateContainerGroupDetails(form);
    if (validationStatus) {
      let container = [];
      if (form?.containers.length > 0) {
        if (Object.keys(form?.containers[0])?.includes("id")) {
          form?.containers?.map((item) => container.push(item.id));
        } else {
          container = form?.containers;
        }
      }
      let customer = [];
      if (form?.customer.length > 0) {
        if (Object.keys(form?.customer[0])?.includes("id")) {
          form?.customer?.map((item) => customer.push(item.id));
        } else {
          customer = form?.customer;
        }
      }

      form.containers = containerGroups;
      const data = {
        name: form?.name,
        description: form?.description,
        work_plan: form?.work_plan?.id,
        containers: container,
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
          toast.success("Container Type Updated Successfully!");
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
          <div className="modal-body">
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
                        onHandleChange(e.target.name, e.target.value)
                      }
                      value={form?.name}
                    />
                  </div>
                </div>
                <div className="col-lg-6"></div>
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
                )}
                <div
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
                      {translate("Assign_Container(s)")}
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
                        disable={false}
                      />
                    </Form.Group>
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
