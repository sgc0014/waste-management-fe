import { useEffect, useState } from "react";
import { Col, Form } from "react-bootstrap";
import { CheckIsItAccessible } from "../../Helper";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect";
import { translate } from "../../helpers/common";
import { useDispatch, useSelector } from "react-redux";
import {
  Add_CONTAINER_TYPE,
  GET_ALL_CONTAINER_POSITION,
  GET_ALL_CONTAINER_TYPE_SUCCESS,
} from "../../Redux/Action/types";
import {
  AddContainerType,
  getAllContainer,
  getAllContainerPostion,
} from "../../API/Container/ContainerType";
import { toast } from "react-toastify";
import { validateContainerTypeDetails } from "../../helpers/Validation";

export const AddContainerTypeDialog = (props) => {
  const dispatch = useDispatch();
  const [form, setForm] = useState({ name: "", capacity: "" });
  const { allCustomerNamesList } = useSelector((state) => state.userReducer);
  const { getAllContainerPosition } = useSelector(
    (state) => state.containerReducer
  );
  const [customerGroups, setCustomerGroups] = useState([]);
  const [positionGroups, setPositionGroups] = useState([]);
  const [disableSave, setDisableSave] = useState(false);

  const onHandleChange = (name, value) => {
    setForm({ ...form, [name]: value });
  };

  const getAllContainerTypeList = () => {
    getAllContainer(1, 10)
      .then((response) => {
        dispatch({
          type: GET_ALL_CONTAINER_TYPE_SUCCESS,
          payload: response?.data?.results,
        });
      })
      .catch((error) => {
        toast.error("Something went wrong. Please try again!!");
      });
    props.setCurrentPage(1);
  };

  const resetForm = () => {
    setForm({
      name: "",
      capacity: "",
      description: "",
    });
    setCustomerGroups([]);
    setPositionGroups([]);
    setDisableSave(false);
  };

  const onHandleSubmit = async (type) => {
    const validationStatus = await validateContainerTypeDetails(form);
    if (validationStatus) {
      setDisableSave(true);
      //validate data
      AddContainerType(form)
        .then(async (response) => {
          await getAllContainerTypeList();
          toast.success("Successfully Container type added!!");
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

  const handleAssignCustomer = (selectedCustomerList = []) => {
    setCustomerGroups(selectedCustomerList);

    const customerIds = selectedCustomerList.map(
      (selectedCustomerDetails) => selectedCustomerDetails.id
    );
    setForm({ ...form, ["customer"]: customerIds });
  };

  const handleAssignPosition = (selectedPositionList = []) => {
    setPositionGroups(selectedPositionList);

    const positionIds = getAllContainerPosition.map(
      (selectedPositionDetails) => selectedPositionDetails.id
    );
    setForm({ ...form, ["position"]: positionIds?.toString() });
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
            <div className="modal-title h4">Add New Container Type </div>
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
                    <Col lg={12} className="my-3">
                      <Form.Label>Container Position</Form.Label>
                      <CustomMultiSelect
                        options={getAllContainerPosition}
                        displayValue={"title"}
                        selectedValues={positionGroups}
                        onSelect={(data) => handleAssignPosition(data)}
                        onRemove={(data) => handleAssignPosition(data)}
                      />
                    </Col>
                    {/* <label className="form-label" for="">
                        Container Position{" "}
                        <span className="require-star">*</span>{" "}
                      </label>
                      <input
                        name="position"
                        placeholder="Name Here"
                        type="text"
                        id=""
                        className="form-control"
                        value={form?.position}
                        onChange={(e) =>
                          onHandleChange(e?.target?.name, e?.target?.value)
                        }
                      /> */}
                  </div>
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <label className="form-label" for="">
                        Container Capacity
                        <span className="require-star">*</span>{" "}
                      </label>
                      <input
                        name="capacity"
                        placeholder="Capacity Here"
                        type="number"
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
                <div className="row">
                  <div className="col-lg-6">
                    <Col lg={12} className="my-3">
                      <Form.Label>Manufacture</Form.Label>
                      <CustomMultiSelect
                        // options={getAllContainerPosition}
                        displayValue={"title"}
                        selectedValues={positionGroups}
                        // onSelect={(data) => handleAssignPosition(data)}
                        // onRemove={(data) => handleAssignPosition(data)}
                      />
                    </Col>
                  </div>
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <label className="form-label" for="">
                        Container Height
                        <span className="require-star">*</span>{" "}
                      </label>
                      <input
                        name="container_height"
                        placeholder="Container Height Here"
                        type="number"
                        id=""
                        className="form-control"
                        // value={form?.capacity}
                        // onChange={(e) =>
                        //   onHandleChange(e?.target?.name, e?.target?.value)
                        // }
                      />
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <label className="form-label" for="">
                        Container Volume
                        <span className="require-star">*</span>{" "}
                      </label>
                      <input
                        name="container_volumn"
                        placeholder="Container Volumn Here"
                        type="number"
                        id=""
                        className="form-control"
                        // value={form?.capacity}
                        // onChange={(e) =>
                        //   onHandleChange(e?.target?.name, e?.target?.value)
                        // }
                      />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <label className="form-label" for="">
                        Container Weight
                        <span className="require-star">*</span>{" "}
                      </label>
                      <input
                        name="container_weight"
                        placeholder="Container Weight Here"
                        type="number"
                        id=""
                        className="form-control"
                        // value={form?.capacity}
                        // onChange={(e) =>
                        //   onHandleChange(e?.target?.name, e?.target?.value)
                        // }
                      />
                    </div>
                  </div>
                </div>
                <div className="col-lg-12">
                  <div className="mb-3">
                    <Form.Label>Container Shape</Form.Label>
                    <CustomMultiSelect
                      // options={getAllContainerPosition}
                      displayValue={"title"}
                      selectedValues={positionGroups}
                      // onSelect={(data) => handleAssignPosition(data)}
                      // onRemove={(data) => handleAssignPosition(data)}
                    />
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
                      options={allCustomerNamesList}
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
                onClick={props?.onHide}
                className="btn-null btn"
              >
                Cancel
              </button>
            </div>
            <div className="model-footer-right">
              <button
                type="button"
                className="btn-outline btn"
                onClick={() => onHandleSubmit("save&another")}
                disabled={disableSave}
              >
                Save & Add Another
              </button>
              <button
                type="button"
                className="btn-fill btn"
                onClick={() => onHandleSubmit("save")}
                disabled={disableSave}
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
