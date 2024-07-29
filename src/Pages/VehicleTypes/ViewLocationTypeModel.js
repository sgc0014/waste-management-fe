import moment from 'moment';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Col, Form, Modal, Row, Button } from 'react-bootstrap';
import CustomMultiSelect from '../../Components/CustomMultiSelect/CustomMultiSelect';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import { CheckIsItAccessible } from '../../Helper';
import { translate } from '../../helpers/common';
import { getSingleVehicleType } from '@/Redux/Action/fleetTypeAction';
import { isEmpty } from 'lodash';

function ViewLocationTypeModel(props) {
  const dispatch = useDispatch()
  const { locationTypeDetails } = props;
  const { singleVehicleType, allVehicleManufacturer } = useSelector((state) => state.fleetTypeReducer);


  const [locationDescription, setLocationDescription] = useState("");
  const [locationTypeAttribute, setLocationTypeAttribute] = useState([]);
  const [customerGroups, setCustomerGroups] = useState([]);

  const [vehicleTypeName, setVehicleTypeName] = useState("");
  const [disposalType, setDisposalType] = useState([]);
  const [truckMinWeight, setTruckMinWeight] = useState("");
  const [truckMaxWeight, setTruckMaxWeight] = useState("");
  const [manufacturer, setManufacturer] = useState([]);
  const [description, setDescription] = useState("");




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

  function handleHideViewLocationDetailsModel() { props.onHide() }
  function handleCancelLocationTypeDetailsView() { props.onCancel() }
  function handleDeleteLocationTypeDetails() { props.onDelete() }
  function handleEditLocationTypeDetails() { props.onEdit() }

  return (
    <Modal
      show={props.visibility}
      className="new-wastemgmt-model"
      onHide={handleHideViewLocationDetailsModel}
      dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}

    >
      <Modal.Header closeButton>
        <Modal.Title>{translate("View Vehicle Type")} </Modal.Title>
      </Modal.Header>
      <Modal.Body dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}>
        <Form>
          <Row>
            <Col lg={6}>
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
                  readOnly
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
                  options={[]}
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
                  {translate("Truck min weight:")}
                  <span className="require-star">*</span>
                </Form.Label>
                <Form.Control
                  type="number"
                  name="nameLocationType"
                  placeholder={translate("Name_Here")}
                  value={truckMinWeight}
                  readOnly
                />
              </Form.Group>
            </Col>
            <Col lg={6}>
              <Form.Group className="mb-3" controlId="">
                <Form.Label>
                  {translate("Truck max weight:")}
                  <span className="require-star">*</span>
                </Form.Label>
                <Form.Control
                  type="text"
                  name="nameLocationType"
                  placeholder={translate("Name_Here")}
                  value={truckMaxWeight}
                  readOnly
                />
              </Form.Group>
            </Col>
            {CheckIsItAccessible("assignCustomer", "customer") && (
              <Col lg={12} className="my-3">
                <Form.Label>{translate("Assign_Customer(s)")}</Form.Label>
                <CustomMultiSelect
                  displayValue="name"
                  selectedValues={customerGroups}
                  disabled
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
            onClick={handleCancelLocationTypeDetailsView}
          >
            {translate("Cancel")}
          </Button>
        </div>
        <div className="model-footer-right">
          {CheckIsItAccessible("delete", "locationtype") && (
            <Button
              className="btn-outline"
              variant=""
              onClick={handleDeleteLocationTypeDetails}
            >
              {translate("Delete")}
            </Button>
          )}
          <Button
            className="btn-fill"
            variant=""
            onClick={handleEditLocationTypeDetails}
          >
            {translate("Edit")}
          </Button>
        </div>
      </Modal.Footer>
    </Modal>
  );
}

export default ViewLocationTypeModel;