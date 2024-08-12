import { useEffect, useState } from "react";
import { Col, Form } from "react-bootstrap";
import { CheckIsItAccessible, containsForbiddenSymbols } from "../../Helper";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect";
import { useDispatch, useSelector } from "react-redux";
import {
  GET_ALL_CONTAINER_TYPE_SUCCESS,
  GET_CONTAINER_MANUFACTURE,
  GET_CONTAINER_SHAPE,
} from "../../Redux/Action/types";
import {
  AddContainerType,
  getAllContainer,
  getContainerShape,
  getContainerManufacture,
} from "../../API/Container/ContainerType";
import { toast } from "react-toastify";
import { validateContainerTypeDetails } from "../../helpers/Validation";
import { CurrencyInput } from "../../Components/Currency";
import { useTranslation } from "react-i18next";

export const AddContainerTypeDialog = (props) => {
  const dispatch = useDispatch();
  const {t:translate} = useTranslation()

  const [form, setForm] = useState({
    name: "",
    // capacity: "",
    position: [],
    container_manufacturer: [],
    container_height: "",
    container_volume: "",
    container_weight: "",
    currency: "",
    container_category:[]
  });
  const { AllCustomer } = useSelector((state) => state.userReducer);
  const {
    getAllContainerPosition,
    conatinerManufacture,
    containerShape,
    allContainerCategory,
  } = useSelector((state) => state.containerReducer);
  const [customerGroups, setCustomerGroups] = useState([]);
  const [positionGroups, setPositionGroups] = useState([]);
  const [selectedContainerShape, setSelectedContainerShape] = useState([]);
  const [selectedContainerManufacture, setSelectedContainerManufacture] =
    useState([]);
  const [disableSave, setDisableSave] = useState(false);
  const [containerType, setContainerType] = useState([]);

  const onHandleChange = (name, value) => {
    setForm({ ...form, [name]: value });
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
      // capacity: "",
      description: "",
    });
    setCustomerGroups([]);
    setPositionGroups([]);
    setDisableSave(false);
  };

  const onHandleSubmit = async (type) => {
    if (containsForbiddenSymbols(form?.name)) {
      toast.error(
        translate("Forbidden symbol detected in name. Please remove it")
      );
      return;
    }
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

  const handleAssignContainerShape = (selectedContainerShapeList = []) => {
    setSelectedContainerShape(selectedContainerShapeList);
    const ID = selectedContainerShapeList.map((item) => item.id);
    setForm({ ...form, ["container_shape"]: ID?.[0] });
  };

  const handleAssignContainerManufacture = (
    selectedContainerManufactureList = []
  ) => {
    setSelectedContainerManufacture(selectedContainerManufactureList);
    const ID = selectedContainerManufactureList.map((item) => item.id);
    setForm({ ...form, ["container_manufacturer"]: ID?.[0] });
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
              {translate("Add New Container Type")}{" "}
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
                          setForm({ ...form, ["container_category"]: data.map(d=>d?.id) });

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
                        placeholder={translate("Container Weight Here")}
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
                          "Short Description Here(50 words)"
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
                    <Form.Label>{translate("Assign_Customer(s)")}</Form.Label>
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
                onClick={props?.onHide}
                className="btn-null btn"
              >
                {translate("Cancel")}
              </button>
            </div>
            <div className="model-footer-right">
              <button
                type="button"
                className="btn-outline btn"
                onClick={() => onHandleSubmit("save&another")}
                disabled={disableSave}
              >
                {translate("Save & Add Another")}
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
