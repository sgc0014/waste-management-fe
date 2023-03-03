import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { Modal, Form, Row, Col, Button } from 'react-bootstrap';
import FloatingLabel from 'react-bootstrap/FloatingLabel';

import CustomMultiSelect from '../../Components/CustomMultiSelect/CustomMultiSelect';

import { CheckIsItAccessible } from '../../Helper';

import { saveLocationType } from "../../Redux/Action/locationAction";
import { getAllCustomers } from "../../Redux/Action/userAction";
import { validateLocationTypeDetails } from '../../helpers/Validation';
import { toast } from 'react-toastify';
import { setInitialVal } from './../../Redux/Action/locationAction';

let actionSaveButtonType = "";

function AddLocationTypeModal(props) {
    const dispatch = useDispatch();

    const { allCustomer } = useSelector((state) => state.userReducer);
    const { successAddLocationType } = useSelector((state) => state.locationReducer);

    const [locationTypeName, setLocationTypeName] = useState("");
    const [locationDescription, setLocationDescription] = useState("");
    const [locationTypeAttribute, setLocationTypeAttribute] = useState([]);
    const [customerGroups, setCustomerGroups] = useState([]);
    const [customersOptions, setCustomersOptions] = useState([]);

    useEffect(() => {
        CheckIsItAccessible("assignCustomer", "customer") && dispatch(getAllCustomers());
    }, []);

    useEffect(() => {
        setCustomersOptions(allCustomer?.results?.map((data) => ({
            id: data.id,
            name: data.customer_name,
        })));
    }, [allCustomer]);

    function resetForm() {
        setLocationTypeName("");
        setLocationDescription("");
        setLocationTypeAttribute([]);
        setCustomerGroups([]);
    }

    function createLocationTypes() {
        const isValidLocationTypeDetails = validateLocationTypeDetails({ locationTypeName, locationTypeAttribute });
        if (isValidLocationTypeDetails) {
            const customerIds = customerGroups.map((data) => data.id);

            const locationTypesDetailsJson = {
                name: locationTypeName,
                attribute: locationTypeAttribute,
                description: locationDescription,
                customer: customerIds,
            };

            dispatch(saveLocationType(locationTypesDetailsJson));
        }
    }

    useEffect(() => {
        if (successAddLocationType.status === 201) {
            toast.success("Location Type Added Successfully.");
            (actionSaveButtonType == "SAVE") && props.onSave();
            resetForm();
            dispatch(setInitialVal());

        } else if (successAddLocationType.status === 400) {
            toast.error(successAddLocationType?.data?.detail);
            dispatch(setInitialVal());
        } else if (successAddLocationType.status === 500) {
            toast.error("Something went wrong!!");
            dispatch(setInitialVal());
        }
        actionSaveButtonType = "";
    }, [successAddLocationType]);

    return (
        <Modal
            className="new-wastemgmt-model"
            show={props.visibility}
            onHide={props.onHide}
        >
            <Modal.Header closeButton>
                <Modal.Title>Add New Location Type</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form>
                    <Row>
                        <Col lg={6}>
                            <Form.Group className="mb-3" controlId="">
                                <Form.Label>
                                    Location Type Name{" "}
                                    <span className="require-star">*</span>{" "}
                                </Form.Label>
                                <Form.Control
                                    type="text"
                                    name="nameLocationType"
                                    placeholder="Name Here"
                                    value={locationTypeName}
                                    onChange={(e) => setLocationTypeName(e.target.value)}
                                />
                            </Form.Group>
                        </Col>
                        <Col lg={6}>
                            <Form.Group className=" " controlId="">
                                <Form.Label>
                                    Location Type Attribute
                                    <span className="require-star">*</span>
                                </Form.Label>
                                <Form.Select
                                    aria-label="Default select example"
                                    onChange={(e) => setLocationTypeAttribute(e.target.value)}
                                    value={locationTypeAttribute}
                                >
                                    <option>select attribute </option>
                                    <option value="STARTING POINT">
                                        Starting Point
                                    </option>
                                    <option value="ENDING POINT">Ending Point</option>
                                    <option value="DUMPING STATION">
                                        Dumping Station
                                    </option>
                                </Form.Select>
                            </Form.Group>
                        </Col>
                        <Col lg={12}>
                            <Form.Group className="mb-3" controlId="">
                                <Form.Label>Description </Form.Label>
                                <FloatingLabel controlId="floatingTextarea2">
                                    <Form.Control
                                        as="textarea"
                                        placeholder="Short Description Here (50 words)"
                                        style={{ height: "150px" }}
                                        value={locationDescription}
                                        onChange={(e) => setLocationDescription(e.target.value)}
                                    />
                                </FloatingLabel>
                            </Form.Group>
                        </Col>
                        {CheckIsItAccessible("assignCustomer", "customer") && (
                            <Col lg={12} className="my-3">
                                <Form.Label>Assign Customer(s)</Form.Label>
                                <CustomMultiSelect
                                    options={customersOptions}
                                    displayValue="name"
                                    selectedValues={customerGroups}
                                    onSelect={(data) => setCustomerGroups(data)}
                                    onRemove={(data) => setCustomerGroups(data)}
                                />
                            </Col>
                        )}
                    </Row>
                </Form>
            </Modal.Body>
            <Modal.Footer>
                <div className="model-footer-left">
                    <Button
                        className="btn-null"
                        variant=""
                        onClick={props.onCancel}
                    >
                        Cancel
                    </Button>
                </div>
                <div className="model-footer-right">
                    <Button
                        className="btn-outline"
                        variant=""
                        onClick={() => {
                            actionSaveButtonType = "SAVE&ADD"
                            createLocationTypes();
                        }}
                    >
                        Save & Add Another
                    </Button>
                    <Button
                        className="btn-fill"
                        variant=""
                        onClick={() => {
                            actionSaveButtonType = "SAVE"
                            createLocationTypes()
                        }}
                    >
                        Save
                    </Button>
                </div>
            </Modal.Footer>
        </Modal>
    );
}

export default AddLocationTypeModal;