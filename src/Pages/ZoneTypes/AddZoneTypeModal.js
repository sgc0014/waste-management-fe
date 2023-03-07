
import { Modal, Form, Row, Col, Button } from 'react-bootstrap';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import { CheckIsItAccessible } from './../../Helper';
import CustomMultiSelect from './../../Components/CustomMultiSelect/CustomMultiSelect';

function AddZoneTypeModel(props) {
    return (
        <Modal
            className="new-wastemgmt-model"
            show={props.show}
            onHide={props.handleClose}
        >
            <Modal.Header closeButton>
                <Modal.Title>Add New Zone Type</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form>
                    <Row>
                        <Col lg={6}>
                            <Form.Group
                                className="zone-type-name"
                                controlId=""
                            >
                                <Form.Label>
                                    Zone Type Name
                                    <span className="require-star">*</span>
                                </Form.Label>
                                <Form.Control
                                    type="name"
                                    placeholder="Name_Here"
                                    value={props.zoneTypesName}
                                    onChange={(e) =>
                                        props.setZoneTypesName(e.target.value)
                                    }
                                />
                            </Form.Group>
                        </Col>

                        <Col lg={12}>
                            <Form.Group className="mb-3" controlId="">
                                <Form.Label>Description </Form.Label>
                                <FloatingLabel controlId="floatingTextarea2">
                                    <Form.Control
                                        as="textarea"
                                        placeholder="Short_Description_Here_(50_words)"
                                        style={{ height: "100px" }}
                                        value={props.zoneTypesDescription}
                                        onChange={(e) =>
                                            props.setZoneTypesDescription(e.target.value)
                                        }
                                    />
                                </FloatingLabel>
                            </Form.Group>
                        </Col>
                        {CheckIsItAccessible(
                            "assignCustomer",
                            "customer"
                        ) && (
                                <Col lg={12}>
                                    <Form.Label>
                                        Assign Customer(s) to Zone(s)
                                    </Form.Label>
                                    <CustomMultiSelect
                                        options={props?.CustomersOptions}
                                        displayValue="customer_name"
                                        selectedValues={props.Customers}
                                        onSelect={(data) => props.setCustomers(data)}
                                        onRemove={(data) => props.setCustomers(data)}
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
                        onClick={props.handleClose}
                    >
                        Cancel
                    </Button>
                </div>
                <div className="model-footer-right">
                    <Button
                        className="btn-outline"
                        variant=""
                        onClick={() => props.createZoneTypes("save&add")}
                    >
                        Save & Add Another
                    </Button>
                    <Button
                        className="btn-fill"
                        variant=""
                        onClick={() => props.createZoneTypes("save")}
                    >
                        Save
                    </Button>
                </div>
            </Modal.Footer>
        </Modal>
    )
}

export default AddZoneTypeModel;