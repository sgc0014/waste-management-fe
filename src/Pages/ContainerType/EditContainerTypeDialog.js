import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateSingleContainerType } from "../../API/Container/ContainerType";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect";
import { UPDATE_CONATINER_TYPE } from "../../Redux/Action/types";
import { toast } from "react-toastify";
import { validateContainerTypeDetails } from "../../helpers/Validation";
import { CheckIsItAccessible } from "../../Helper";
import { Col, Form } from "react-bootstrap";
import { translate } from "../../helpers/common";
import { getAllCustomerNamesList } from "../../Redux/Action/userAction";

export const EditContainerTypeDialog = (props) => {
  const dispatch = useDispatch();
  const [form, setForm] = useState(props?.form);
  const [positionGroups, setPositionGroups] = useState([props?.form?.position]);
  const [customerGroups, setCustomerGroups] = useState(props?.form?.customer);
  const { getAllContainerPosition } = useSelector(
    (state) => state.containerReducer
  );

  const onHandleChange = (name, value) => {
    setForm({ ...form, [name]: value });
  };

  const handleAssignCustomer = (selectedCustomerList = []) => {
    setCustomerGroups(selectedCustomerList);

    const customerIds = selectedCustomerList.map(
      (selectedCustomerDetails) => selectedCustomerDetails.id
    );
    setForm({ ...form, ["customer"]: customerIds });
  };

  const onHandleSubmit = (e) => {
    e.preventDefault();
    const validationStatus = validateContainerTypeDetails(form);
    if (validationStatus) {
      const customer = [];
      form?.customer?.map((item) => customer.push(item.id));
      const data = {
        name: form?.name,
        capacity: form?.capacity,
        description: form?.description,
        position: form?.position?.id,
        customer: customer,
      };
      dispatch({
        type: UPDATE_CONATINER_TYPE,
        payload: form,
      });
      updateSingleContainerType(form?.id, data)
      .then(()=>{
        toast.success("Container Type Updated Successfully!")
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
          type: UPDATE_CONATINER_TYPE,
          payload: props?.form,
        });
      });
      props?.onHide();
    }
  };

  const handleAssignPosition = (selectedPositionList = []) => {
    setPositionGroups(selectedPositionList);
    setForm({ ...form, position: selectedPositionList?.[0] });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="popblock fade new-wastemgmt-model modal show"
      tabindex="-1"
    >
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <div className="modal-title h4">Edit Container Type </div>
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
                    <label className="form-label" for="">
                      Container Type Name{" "}
                      <span className="require-star">*</span>{" "}
                    </label>
                    <input
                      name="name"
                      placeholder="Name Here"
                      type="text"
                      id=""
                      className="form-control"
                      value={form?.name}
                      onChange={(e) =>
                        onHandleChange(e?.target?.name, e?.target?.value)
                      }
                    />
                  </div>
                </div>
                <div className="row">
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <label className="form-label" for="">
                        Container Position{" "}
                        {/* <span className="require-star">*</span>{" "} */}
                      </label>
                      <CustomMultiSelect
                        options={getAllContainerPosition}
                        displayValue={"title"}
                        selectedValues={positionGroups}
                        onSelect={(data) => handleAssignPosition(data)}
                        onRemove={(data) => handleAssignPosition(data)}
                        singleSelect
                      />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <label className="form-label" for="">
                        Container Capacity
                        <span className="require-star">*</span>{" "}
                      </label>
                      <input
                        name="capacity"
                        placeholder="Name Here"
                        type="text"
                        id=""
                        className="form-control"
                        value={form?.capacity}
                        onChange={(e) =>
                          onHandleChange(e?.target?.name, e?.target?.value)
                        }
                      />
                    </div>
                  </div>
                </div>
                <div className="col-lg-12">
                  <div className="mb-3">
                    <label className="form-label" for="">
                      Description{" "}
                    </label>
                    <div className="form-floating">
                      <textarea
                        placeholder="Short Description Here (50 words)"
                        id="floatingTextarea2"
                        className="form-control"
                        name="description"
                        value={form?.description}
                        onChange={(e) =>
                          onHandleChange(e?.target?.name, e?.target?.value)
                        }
                      ></textarea>
                      <label for="floatingTextarea2"></label>
                    </div>
                  </div>
                </div>
                {CheckIsItAccessible("assignCustomer", "customer") && (
                  <Col lg={12} className="my-3">
                    <Form.Label>{translate("Assign_Customer(s)")}</Form.Label>
                    <CustomMultiSelect
                      options={getAllCustomerNamesList}
                      displayValue={"customer_name"}
                      selectedValues={customerGroups}
                      onSelect={(data) => handleAssignCustomer(data)}
                      onRemove={(data) => handleAssignCustomer(data)}
                    />
                  </Col>
                )}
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
                Cancel
              </button>
            </div>
            <div className="model-footer-right">
              <button
                type="button"
                className="btn-fill btn"
                onClick={onHandleSubmit}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
