import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { Modal, Form, Row, Col, Button } from 'react-bootstrap';
import FloatingLabel from 'react-bootstrap/FloatingLabel';

import { toast } from 'react-toastify';

import CustomMultiSelect from '../../Components/CustomMultiSelect/CustomMultiSelect';

import { CheckIsItAccessible } from '../../Helper';

import { saveLocationType } from "../../Redux/Action/locationAction";
import { getAllCustomers } from "../../Redux/Action/userAction";

function AddLocationTypeModal(props) {
    const dispatch = useDispatch();

    const { allCustomer } = useSelector((state) => state.userReducer);

    const [locationTypeName, setLocationTypeName] = useState("");
    const [locationDescription, setLocationDescription] = useState("");
    const [locationTypeAttribute, setLocationTypeAttribute] = useState([]);
    const [customerGroups, setCustomerGroups] = useState([]);
    const [customersOptions, setCustomersOptions] = useState([]);

    useEffect(() => {
        dispatch(getAllCustomers());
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

    function validateLocationTypeDetails() {
        if (locationTypeName === "") {
            toast.error("Please Enter Name.");
            return false;
        }
        if (!locationTypeAttribute.length) {
            toast.error("Please Enter Attribute.");
            return false;
        }
        return true;
    }

    function createLocationTypes() {
        const isValidLocationTypeDetails = validateLocationTypeDetails();
        if (isValidLocationTypeDetails) {
            const customerIds = customerGroups.map((data) => data.id);

            const locationTypesDetailsJson = {
                name: locationTypeName,
                attribute: locationTypeAttribute,
                description: locationDescription,
                customers: customerIds,
            };

            dispatch(saveLocationType(locationTypesDetailsJson));
            resetForm();
        }
    }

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
                                        onChange={(e) => setLocationDescription(e.target.value)}
                                    />
                                </FloatingLabel>
                            </Form.Group>
                        </Col>
                        {CheckIsItAccessible("assignCustomer", "location_type") && (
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
                            createLocationTypes();
                        }}
                    >
                        Save & Add Another
                    </Button>
                    <Button
                        className="btn-fill"
                        variant=""
                        onClick={() => {
                            createLocationTypes()
                            props.onSave();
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