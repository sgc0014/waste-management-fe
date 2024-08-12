import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import moment from 'moment';
import { Modal, Form, Row, Col, Button } from 'react-bootstrap';
import FloatingLabel from 'react-bootstrap/FloatingLabel';

import { toast } from 'react-toastify';

import CustomMultiSelect from '../../Components/CustomMultiSelect/CustomMultiSelect';

import { CheckIsItAccessible, containsForbiddenSymbols } from '../../Helper';
import { validateLocationTypeDetails } from '../../helpers/Validation';

import { updateSingleLocationTypeDetails } from '../../Redux/Action/locationAction';
import { getAllDisposalTypes, getSingleVehicleType, updateVehicleType } from '../../Redux/Action/fleetTypeAction';
import { getAllCustomerNamesList, getAllCustomers } from '../../Redux/Action/userAction';
import { EDIT_LOCATION_TYPE_REQUEST, GET_SUCCESS_SINGLE_VEHICLE_UPDATE_TYPE } from '../../Redux/Action/types';
import { isEmpty } from 'lodash';
import { useTranslation } from 'react-i18next';

function EditLocationTypeModal(props) {
  const dispatch = useDispatch();
  const {t:translate} = useTranslation()

  const { locationTypeDetails } = props;

  const { allCustomerNamesList } = useSelector((state) => state.userReducer);

  const { successUpdatedVehicleType,singleVehicleType } = useSelector((state) => state.fleetTypeReducer);

  const { allDisposalType, allVehicleManufacturer } = useSelector((state) => state.fleetTypeReducer);


  const [customersOptions, setCustomersOptions] = useState([]);


  const [customerGroups, setCustomerGroups] = useState([]);
  const [manufacturer, setManufacturer] = useState([]);

  const [vehicleTypeName, setVehicleTypeName] = useState("");
  const [disposalType, setDisposalType] = useState([]);
  const [truckMinWeight, setTruckMinWeight] = useState("");
  const [truckMaxWeight, setTruckMaxWeight] = useState("");
  const [description, setDescription] = useState("");



  useEffect(() => {
    CheckIsItAccessible("assignCustomer", "customer") && dispatch(getAllCustomerNamesList());
    if (allDisposalType.length === 0) {
      dispatch(getAllDisposalTypes());
    }
  }, []);

  useEffect(() => {
    setCustomersOptions(allCustomerNamesList?.map((data) => ({
      id: data.id,
      name: data.customer_name,
    })));
  }, [allCustomerNamesList]);

  useEffect(() => {
   
    if(locationTypeDetails){
      dispatch(getSingleVehicleType(locationTypeDetails?.id))
    }

  }, [locationTypeDetails]);
  useEffect(() => {
    if(singleVehicleType && !isEmpty(singleVehicleType)){

    
    setVehicleTypeName(singleVehicleType?.name);
    setDisposalType(singleVehicleType?.disposal_type || []);
    setCustomerGroups(
      singleVehicleType?.customer?.map((data) => ({
        id: data.id,
        name: data.customer_name,
      })));
    setTruckMinWeight(singleVehicleType?.truck_min_weight)
    setTruckMaxWeight(singleVehicleType?.truck_max_weight)
    setDescription(singleVehicleType?.description)
    if (singleVehicleType?.vehicle_manufacturer) {
      setManufacturer([singleVehicleType?.vehicle_manufacturer])
    }

   
  }

  

  }, [singleVehicleType]);

  useEffect(() => {
    if (successUpdatedVehicleType && successUpdatedVehicleType === 200) {
      toast.success("Vehicle_Type_Updated_Successfully.");
      dispatch({ type: GET_SUCCESS_SINGLE_VEHICLE_UPDATE_TYPE, payload: {} });

      props.onSave()

      
    }
  }, [successUpdatedVehicleType]);

  const validateLocationTypeDetails = (locationTypeDetailsProps = {}) => {
    const { vehicleTypeName, manufacturer, truckMinWeight, truckMaxWeight } = locationTypeDetailsProps;

    if (vehicleTypeName === "") {
      toast.error("Please Enter Name.");
      return false;
    }
    if (disposalType.length === 0) {
      toast.error("Please select Disposal Type");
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


  function handleSaveLocationTypeDetails() {
    if (containsForbiddenSymbols(vehicleTypeName)) {
      toast.error(
        translate(
          "Forbidden symbol detected in name. Please remove it"
        )
      );
      return;
    }
    const isValidLocationTypeDetails = validateLocationTypeDetails({ vehicleTypeName, disposalType, manufacturer, truckMinWeight, truckMaxWeight });

    const customerIds = customerGroups.length ? customerGroups?.map((customerGroup) => customerGroup?.id) : [];
    const locationTypesDetailsJson = {
      name: vehicleTypeName,
      customer: customerIds,
      disposal_type: disposalType ? disposalType.map(d=>d?.id) : null,
      truck_min_weight: truckMinWeight,
      truck_max_weight: truckMaxWeight,
      vehicle_manufacturer: manufacturer.length ? manufacturer[0]?.id : [],
      description

    };

    if (isValidLocationTypeDetails) {
      dispatch(updateVehicleType(locationTypesDetailsJson, locationTypeDetails?.id));
    }
  }

  function handleDeleteLocationTypeDetails() {
    props.onDelete()
  }

  function handleCancelLocationTypeDetailsEdit() {
    props.onCancel()
  }

  return (
    <Modal
      className="new-wastemgmt-model"
      show={props.visibility}
      onHide={props.onHide}
      dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}

    >
      <Modal.Header closeButton>
        <Modal.Title>{translate("Edit_Vehicle_Type")} </Modal.Title>
      </Modal.Header>
      <Modal.Body dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}>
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
                  onChange={(e) =>{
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

                    onChange={(e) =>
                      setDescription(e.target.value)

                    }
                  />
                </FloatingLabel>
              </Form.Group>
            </Col>
          </Row>
        </Form>
      </Modal.Body>
      <Modal.Footer dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}>
        <div className="model-footer-left">
          <Button
            className="btn-null"
            variant=""
            onClick={handleCancelLocationTypeDetailsEdit}
          >
            {translate("Cancel")}
          </Button>
        </div>
        <div className="model-footer-right">
          <Button
            className="btn-outline"
            variant=""
            onClick={handleDeleteLocationTypeDetails}
          >
            {translate("Delete")}
          </Button>
          <Button
            className="btn-fill"
            variant=""
            onClick={handleSaveLocationTypeDetails}
          >
            {translate("Save")}
          </Button>
        </div>
      </Modal.Footer>
    </Modal>
  );
}

export default EditLocationTypeModal;