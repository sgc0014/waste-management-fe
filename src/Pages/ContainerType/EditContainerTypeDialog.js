import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getAllContainer,
  getContainerManufacture,
  getContainerShape,
  updateSingleContainerType,
} from "../../API/Container/ContainerType";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect";
import {
  GET_ALL_CONTAINER_TYPE_SUCCESS,
  GET_CONTAINER_MANUFACTURE,
  GET_CONTAINER_SHAPE,
  UPDATE_CONATINER_TYPE,
} from "../../Redux/Action/types";
import { toast } from "react-toastify";
import { validateContainerTypeDetails } from "../../helpers/Validation";
import { CheckIsItAccessible, containsForbiddenSymbols } from "../../Helper";
import { Col, Form } from "react-bootstrap";
import { CurrencyInput } from "../../Components/Currency";
import { useTranslation } from "react-i18next";

export const EditContainerTypeDialog = (props) => {
  const dispatch = useDispatch();
  const {t:translate} = useTranslation()

  const [form, setForm] = useState(props?.form);
  const [positionGroups, setPositionGroups] = useState([props?.form?.position]);
  const [customerGroups, setCustomerGroups] = useState(props?.form?.customer);
  const [selectedContainerShape, setSelectedContainerShape] = useState([
    props?.form?.container_shape,
  ]);
  const [selectedContainerManufacture, setSelectedContainerManufacture] =
    useState([props?.form?.container_manufacturer]);
  const {
    getAllContainerPosition,
    conatinerManufacture,
    containerShape,
    allContainerCategory,
  } = useSelector((state) => state.containerReducer);
  const { AllCustomer } = useSelector((state) => state.userReducer);
  const onHandleChange = (name, value) => {
    setForm({ ...form, [name]: value });
  };
  const [containerType, setContainerType] = useState(props?.form?.container_category);

  const handleAssignCustomer = (selectedCustomerList = []) => {
    setCustomerGroups(selectedCustomerList);
    setForm({ ...form, ["customer"]: selectedCustomerList });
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
  const onHandleSubmit = (e) => {
    e.preventDefault();
    if (containsForbiddenSymbols(form?.name)) {
      toast.error(
        translate("Forbidden symbol detected in name. Please remove it")
      );
      return;
    }
    const validationStatus = validateContainerTypeDetails(form);
    if (validationStatus) {
      const customer = [];
      form?.customer?.map((item) => customer.push(item.id));
      const data = {
        name: form?.name,
        // capacity: form?.capacity,
        description: form?.description,
        position: form?.position?.id,
        customer: customer,
        container_shape: selectedContainerShape[0]?.id || "",
        container_manufacturer: selectedContainerManufacture[0]?.id || "",
        container_category: containerType.map((el) => el.id),
        currency: form?.currency,
        collection_cost: form?.collection_cost,
        container_volume: form?.container_volume,
        container_height: form?.container_height,
        container_weight: form?.container_weight,
      };
      dispatch({
        type: UPDATE_CONATINER_TYPE,
        payload: form,
      });
      updateSingleContainerType(form?.id, data)
        .then(async () => {
          toast.success("Container Type Updated Successfully!");
           getAllContainerTypeList();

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

  const handleAssignContainerShape = (selectedContainerShapeList = []) => {
    setSelectedContainerShape(selectedContainerShapeList);
    const ID = selectedContainerShapeList.map((item) => item.id);
    setForm({ ...form, ["container_shape"]: ID?.[0] || null });
  };

  const handleAssignContainerManufacture = (
    selectedContainerManufactureList = []
  ) => {
    setSelectedContainerManufacture(selectedContainerManufactureList);
    const ID = selectedContainerManufactureList.map((item) => item.id);
    setForm({ ...form, ["container_manufacturer"]: ID?.[0] || null });
  };
  useEffect(() => {
    setData();
  }, []);
  const setData = () => {
    if (!containerShape?.length) {
      getContainerShape()
        .then((result) => {
          dispatch({
            type: GET_CONTAINER_SHAPE,
            payload: result?.data?.results,
          });
        })
        .catch((error) =>
          toast.error("Something went wrong. Please try again!!")
        );
    }
    if (!conatinerManufacture?.length) {
      getContainerManufacture()
        .then((result) => {
          dispatch({
            type: GET_CONTAINER_MANUFACTURE,
            payload: result?.data?.results,
          });
        })
        .catch((error) =>
          toast.error("Something went wrong. Please try again!!")
        );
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
              {translate("Edit Container Type")}{" "}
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
                <div className="row">
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <label className="form-label">
                        {translate("Container Type Name")}{" "}
                        <span className="require-star">*</span>{" "}
                      </label>
                      <input
                        name="name"
                        placeholder={translate("Name Here")}
                        type="text"
                        id=""
                        className="form-control"
                        value={form?.name}
                        onChange={(e) => {
                          if (containsForbiddenSymbols(e.target.value)) {
                            toast.error(
                              translate(
                                "Forbidden symbol detected in name. Please remove it"
                              )
                            );
                          }
                          onHandleChange(e?.target?.name, e?.target?.value);
                        }}
                      />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <label className="form-label">
                        {translate("Container Category")}
                        <span className="require-star">*</span>
                      </label>
                      <CustomMultiSelect
                        options={allContainerCategory}
                        displayValue="name"
                        selectedValues={containerType}
                        onSelect={(data) => {
                          setForm({
                            ...form,
                            ["container_category"]: data.map((d) => d?.id),
                          });

                          setContainerType(data);
                        }}
                        onRemove={(data) => {
                          setForm({ ...form, ["container_category"]: data.map(d=>d?.id) });

                          setContainerType(data);
                        }}
                      />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <Col lg={12} className="mb-3">
                      <Form.Label>
                        {translate("Container Position")}{" "}
                      </Form.Label>
                      <CustomMultiSelect
                        options={getAllContainerPosition}
                        displayValue={"title"}
                        selectedValues={positionGroups}
                        onSelect={(data) => handleAssignPosition(data)}
                        onRemove={(data) => handleAssignPosition(data)}
                        singleSelect
                      />
                    </Col>
                  </div>
                </div>

                <div className="row">
                  <div className="col-lg-6">
                    <div className="my-3">
                      <Form.Label>{translate("Container Shape")}</Form.Label>
                      <CustomMultiSelect
                        options={containerShape}
                        displayValue={"title"}
                        selectedValues={selectedContainerShape}
                        onSelect={(data) => handleAssignContainerShape(data)}
                        onRemove={(data) => handleAssignContainerShape(data)}
                        singleSelect
                      />
                    </div>
                  </div>

                  <div className="col-lg-6">
                    <Col lg={12} className="my-3">
                      <Form.Label>{translate("Manufacture")}</Form.Label>
                      <CustomMultiSelect
                        options={conatinerManufacture}
                        displayValue={"title"}
                        selectedValues={selectedContainerManufacture}
                        onSelect={(data) =>
                          handleAssignContainerManufacture(data)
                        }
                        onRemove={(data) =>
                          handleAssignContainerManufacture(data)
                        }
                        singleSelect
                      />
                    </Col>
                  </div>
                </div>
                <div className="row">
                  {/* <div className="col-lg-6">
                    <div className="my-3">
                      <label className="form-label" >
                        Container Capacity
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
                  </div> */}

                  <div className="col-lg-6">
                    <Col lg={12} className="my-3">
                      <label className="form-label">
                        {translate("Container Height(Meter)")}
                        <span className="require-star">*</span>{" "}
                      </label>
                      <input
                        name="container_height"
                        placeholder={translate("Container Height Here")}
                        type="number"
                        id=""
                        className="form-control"
                        value={form?.container_height}
                        step=".10"
                        onChange={(e) =>
                          onHandleChange(e?.target?.name, e?.target?.value)
                        }
                      />
                    </Col>
                  </div>
                  <div className="col-lg-6">
                    <div className="my-3">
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
                </div>

                <div className="row">
                  <div className="col-lg-6">
                    <div className="my-3">
                      <label className="form-label">
                        {translate("Container Volume(Liter)")}
                      </label>
                      <input
                        name="container_volume"
                        placeholder={translate("Container Volume Here")}
                        type="number"
                        id=""
                        className="form-control"
                        value={form?.container_volume}
                        onChange={(e) =>
                          onHandleChange(e?.target?.name, e?.target?.value)
                        }
                      />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="my-3">
                      <label className="form-label">
                        {translate("Container Weight(Kilograms)")}
                      </label>
                      <input
                        name="container_weight"
                        placeholder={translate("Container Weight_Here")}
                        type="number"
                        id=""
                        className="form-control"
                        value={form?.container_weight}
                        onChange={(e) =>
                          onHandleChange(e?.target?.name, e?.target?.value)
                        }
                      />
                    </div>
                  </div>
                </div>
                <div className="col-lg-12">
                  <div className="mb-3">
                    <label className="form-label">
                      {translate("Description")}{" "}
                    </label>
                    <div className="form-floating">
                      <textarea
                        placeholder={translate(
                          "Short_Description_Here_(50_words)"
                        )}
                        id="floatingTextarea2"
                        className="form-control"
                        name="description"
                        value={form?.description}
                        onChange={(e) =>
                          onHandleChange(e?.target?.name, e?.target?.value)
                        }
                      ></textarea>
                      <label htmlFor="floatingTextarea2"></label>
                    </div>
                  </div>
                </div>
                {CheckIsItAccessible("assignCustomer", "customer") && (
                  <Col lg={12} className="my-3">
                    <Form.Label>{translate("Assign Customer(s)")}</Form.Label>
                    <CustomMultiSelect
                      options={AllCustomer?.results}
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
