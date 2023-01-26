import moment from 'moment';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Col, Form, Modal, Row, Button } from 'react-bootstrap';
import CustomMultiSelect from './../../Components/CustomMultiSelect/CustomMultiSelect';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import { CheckIsItAccessible } from './../../Helper';

function ViewLocationTypeModel(props) {
    const { locationTypeDetails } = props;

    const [locationTypeName, setLocationTypeName] = useState("");
    const [locationDescription, setLocationDescription] = useState("");
    const [locationTypeAttribute, setLocationTypeAttribute] = useState([]);
    const [customerGroups, setCustomerGroups] = useState([]);
    const [createdBy, setCreatedBy] = useState("");


    useEffect(() => {
        setLocationTypeName(locationTypeDetails?.name);
        setLocationDescription(locationTypeDetails?.description);
        setLocationTypeAttribute(locationTypeDetails?.attribute || "");
        setCustomerGroups(locationTypeDetails?.customer);
        setCreatedBy(`${locationTypeDetails?.created_by?.username} ${moment(locationTypeDetails?.createdAt).format("DD-MM-YYYY")}`);
    }, [locationTypeDetails]);

    function handleHideViewLocationDetailsModel() { props.onHide() }
    function handleCancelLocationTypeDetailsView() { props.onCancel() }
    function handleDeleteLocationTypeDetails() { props.onDelete() }
    function handleEditLocationTypeDetails() { props.onEdit() }

    return (
        <Modal
            show={props.visibility}
            className="new-wastemgmt-model"
            onHide={handleHideViewLocationDetailsModel}
        >
            <Modal.Header closeButton>
                <Modal.Title>View Location Type </Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form>
                    <Row>
                        <Col lg={6}>
                            <Form.Group className="mb-3" controlId="">
                                <Form.Label>
                                    Location Type Name
                                    <span className="require-star">*</span>
                                </Form.Label>
                                <Form.Control
                                    type="text"
                                    name="nameLocationType"
                                    placeholder="Name Here"
                                    value={locationTypeName}
                                    readOnly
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
                                    value={locationTypeAttribute}
                                    disabled
                                >
                                    <option>Select Attribute </option>
                                    <option value="STARTING POINT"> Starting Point </option>
                                    <option value="ENDING POINT"> Ending Point </option>
                                    <option value="DUMPING STATION"> Dumping Station </option>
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
                                        readOnly
                                    />
                                </FloatingLabel>
                            </Form.Group>
                        </Col>
                        {CheckIsItAccessible(
                            "assignCustomer",
                            "locationtype"
                        ) && (
                                <Col lg={12} className="my-3">
                                    <Form.Label>Assign Customer(s)</Form.Label>
                                    <CustomMultiSelect
                                        displayValue="customer_name"
                                        selectedValues={customerGroups}
                                        disabled
                                    />
                                </Col>
                            )}
                        <Col lg={6}>
                            <Form.Group className="mb-3" controlId="">
                                <Form.Label>Created by</Form.Label>
                                <Form.Control
                                    type="text"
                                    value={createdBy}
                                    disabled
                                />
                            </Form.Group>
                        </Col>
                    </Row>
                </Form>
            </Modal.Body>
            <Modal.Footer>
                <div className="model-footer-left">
                    <Button
                        className="btn-null"
                        variant=""
                        onClick={handleCancelLocationTypeDetailsView}
                    >
                        Cancel
                    </Button>
                </div>
                <div className="model-footer-right">
                    {CheckIsItAccessible("delete", "locationtype") && (
                        <Button
                            className="btn-outline"
                            variant=""
                            onClick={handleDeleteLocationTypeDetails}
                        >
                            Delete
                        </Button>
                    )}
                    <Button
                        className="btn-fill"
                        variant=""
                        onClick={handleEditLocationTypeDetails}
                    >
                        Edit
                    </Button>
                </div>
            </Modal.Footer>
        </Modal >
    );
}

export default ViewLocationTypeModel;