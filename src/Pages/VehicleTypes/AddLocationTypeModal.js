import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { Modal, Form, Row, Col, Button } from "react-bootstrap";
import FloatingLabel from "react-bootstrap/FloatingLabel";

import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect";

import { CheckIsItAccessible, containsForbiddenSymbols } from "../../Helper";

import {
  AddVehicleType,
  getAllDisposalTypes,
} from "../../Redux/Action/fleetTypeAction";
import { getAllCustomers } from "../../Redux/Action/userAction";
import { validateLocationTypeDetails } from "../../helpers/Validation";
import { toast } from "react-toastify";
import { setInitialVal } from "../../Redux/Action/locationAction";
import { ADD_NEW_VEHICLE_TYPE_SUCCESS } from "@/Redux/Action/types";
import { useTranslation } from "react-i18next";

let actionSaveButtonType = "";

function AddLocationTypeModal(props) {
  const dispatch = useDispatch();
  const {t:translate} = useTranslation()

  const { allCustomer } = useSelector((state) => state.userReducer);
  const { addNewVehicleTypeSucess, allVehicleManufacturer, allDisposalType } =
    useSelector((state) => state.fleetTypeReducer);

  const [customerGroups, setCustomerGroups] = useState([]);
  const [manufacturer, setManufacturer] = useState([]);
  const [customersOptions, setCustomersOptions] = useState([]);
  const [vehicleTypeName, setVehicleTypeName] = useState("");
  const [disposalType, setDisposalType] = useState([]);
  const [truckMinWeight, setTruckMinWeight] = useState("");
  const [truckMaxWeight, setTruckMaxWeight] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    CheckIsItAccessible("assignCustomer", "customer") &&
      dispatch(getAllCustomers());
    if (allDisposalType.length === 0) {
      dispatch(getAllDisposalTypes());
    }
  }, []);

  useEffect(() => {
    setCustomersOptions(
      allCustomer?.results?.map((data) => ({
        id: data.id,
        name: data.customer_name,
      }))
    );
  }, [allCustomer]);

  function resetForm() {
    setVehicleTypeName("");
    setDisposalType([]);
    setTruckMinWeight("");
    setTruckMaxWeight("");
    setCustomerGroups([]);
  }
  const validateLocationTypeDetails = (locationTypeDetailsProps = {}) => {
    const { vehicleTypeName, manufacturer, truckMinWeight, truckMaxWeight } =
      locationTypeDetailsProps;

    if (vehicleTypeName === "") {
      toast.error("Please Enter Name.");
      return false;
    }
    if (disposalType.length === 0) {
      toast.error("Please select disposal tpye ");
      return false;
    }
    if (manufacturer.length === 0) {
      toast.error("Please add manufacturer.");
      return false;
    }
    if (truckMinWeight.length === 0) {
      toast.error("Please add Truck Min Weight.");
      return false;
    }
    if (truckMaxWeight.length === 0) {
      toast.error("Please add Truck Max Weight.");
      return false;
    }

    return true;
  };
  function createLocationTypes() {
    if (containsForbiddenSymbols(vehicleTypeName)) {
      toast.error(
        translate(
          "Forbidden symbol detected in name. Please remove it"
        )
      );
      return;
    }
    const isValidLocationTypeDetails = validateLocationTypeDetails({
      vehicleTypeName,
      disposalType,
      manufacturer,
      truckMinWeight,
      truckMaxWeight,
    });

    if (isValidLocationTypeDetails) {
      const customerIds = customerGroups.map((data) => data.id);

      const locationTypesDetailsJson = {
        name: vehicleTypeName,
        customer: customerIds,
        disposal_type: disposalType ? disposalType.map(d=>d?.id) : null,
        truck_min_weight: truckMinWeight,
        truck_max_weight: truckMaxWeight,
        vehicle_manufacturer: manufacturer.length ? manufacturer[0]?.id : [],
        description: description,
      };

      dispatch(AddVehicleType(locationTypesDetailsJson));
    }
  }

  useEffect(() => {
    if (addNewVehicleTypeSucess.status === 201) {
      toast.success("Vehicle Type Added Successfully.");
      dispatch({
        type: ADD_NEW_VEHICLE_TYPE_SUCCESS,
        addNewVehicleTypeSucess: {},
      });

      actionSaveButtonType == "SAVE" && props.onSave();
      resetForm();
      dispatch(setInitialVal());
    } else if (addNewVehicleTypeSucess.status === 400) {
      toast.error(addNewVehicleTypeSucess?.data?.detail);
      dispatch(setInitialVal());
    } else if (addNewVehicleTypeSucess.status === 500) {
      toast.error("Something went wrong!!");
      dispatch(setInitialVal());
    }
    actionSaveButtonType = "";
  }, [addNewVehicleTypeSucess]);

  return (
    <Modal
      className="new-wastemgmt-model"
      show={props.visibility}
      onHide={props.onHide}
      dir={localStorage.getItem("language") === "he" ? "rtl" : "ltr"}
    >
      <Modal.Header closeButton>
        <Modal.Title>{translate("Add New Vehicle Type")}</Modal.Title>
      </Modal.Header>
      <Modal.Body
        dir={localStorage.getItem("language") === "he" ? "rtl" : "ltr"}
      >
        <Form>
          <Row>
            <Col lg={12}>
              <Form.Group className="mb-3" controlId="">
                <Form.Label>
                  {translate("Vehicle Type Name")}
                  <span className="require-star">*</span>
                </Form.Label>
                <Form.Control
                  type="text"
                  name="nameLocationType"
                  placeholder={translate("Name_Here")}
                  value={vehicleTypeName}
                  onChange={(e) => {
                    if (containsForbiddenSymbols(e.target.value)) {
                      toast.error(
                        translate(
                          "Forbidden symbol detected in name. Please remove it"
                        )
                      );
                    }
                    setVehicleTypeName(e.target.value)}}
                />
              </Form.Group>
            </Col>

            <Col lg={12}>
              <Form.Group className="mb-3" controlId="">
                <Form.Label>
                  {translate("Disposal Type")}
                  <span className="require-star">*</span>
                </Form.Label>
                <CustomMultiSelect
                  options={allDisposalType}
                  displayValue="name"
                  selectedValues={disposalType}
                  onSelect={(data) => setDisposalType(data)}
                  onRemove={(data) => setDisposalType(data)}
                />
              </Form.Group>
            </Col>

            <Col lg={6}>
              <Form.Group className="mb-3" controlId="">
                <Form.Label>
                  {translate("Truck Min weight")}
                  <span className="require-star">*</span>
                </Form.Label>
                <Form.Control
                  type="number"
                  name="nameLocationType"
                  placeholder={translate("Name_Here")}
                  value={truckMinWeight}
                  onChange={(e) => setTruckMinWeight(e.target.value)}
                />
              </Form.Group>
            </Col>
            <Col lg={6}>
              <Form.Group className="mb-3" controlId="">
                <Form.Label>
                  {translate("Truck Max weight")}
                  <span className="require-star">*</span>
                </Form.Label>
                <Form.Control
                  type="text"
                  name="nameLocationType"
                  placeholder={translate("Name_Here")}
                  value={truckMaxWeight}
                  onChange={(e) => setTruckMaxWeight(e.target.value)}
                />
              </Form.Group>
            </Col>
            {CheckIsItAccessible("assignCustomer", "customer") && (
              <Col lg={12} className="my-3">
                <Form.Label>{translate("Assign_Customer(s)")}</Form.Label>
                <CustomMultiSelect
                  options={customersOptions}
                  displayValue="name"
                  selectedValues={customerGroups}
                  onSelect={(data) => setCustomerGroups(data)}
                  onRemove={(data) => setCustomerGroups(data)}
                />
              </Col>
            )}
            <Col lg={12} className="my-3">
              <Form.Label>{translate("Vehicle Manufacturer")}</Form.Label>
              <CustomMultiSelect
                options={allVehicleManufacturer?.results ?? []}
                displayValue="title"
                selectedValues={manufacturer}
                onSelect={(data) => setManufacturer(data)}
                onRemove={(data) => setManufacturer(data)}
              />
            </Col>
            <Col lg={12}>
              <Form.Group className="mb-3" controlId="">
                <Form.Label>{translate("Description")} </Form.Label>
                <FloatingLabel controlId="floatingTextarea2">
                  <Form.Control
                    as="textarea"
                    placeholder="Short_Description_Here_(50_words)"
                    style={{ height: "100px" }}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </FloatingLabel>
              </Form.Group>
            </Col>
          </Row>
        </Form>
      </Modal.Body>
      <Modal.Footer
        dir={localStorage.getItem("language") === "he" ? "rtl" : "ltr"}
      >
        <div className="model-footer-left">
          <Button className="btn-null" variant="" onClick={props.onCancel}>
            {translate("Cancel")}
          </Button>
        </div>
        <div className="model-footer-right">
          {/* <Button
            className="btn-outline"
            variant=""
            onClick={() => {
              actionSaveButtonType = "SAVE&ADD";
              createLocationTypes();
            }}
          >
            {translate("Save_&_Add_Another")}
          </Button> */}
          <Button
            className="btn-fill"
            variant=""
            onClick={() => {
              actionSaveButtonType = "SAVE";
              createLocationTypes();
            }}
          >
            {translate("Save")}
          </Button>
        </div>
      </Modal.Footer>
    </Modal>
  );
}

export default AddLocationTypeModal;
