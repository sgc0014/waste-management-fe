import { Modal, Form, Row, Col, Button } from 'react-bootstrap';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import CustomMultiSelect from './../../Components/CustomMultiSelect/CustomMultiSelect';
import { CheckIsItAccessible } from './../../Helper';
import { useDispatch, useSelector } from 'react-redux';
import { useState } from 'react';
import { useEffect } from 'react';
import { toast } from 'react-toastify';
import { saveLocationGroup } from '../../Redux/Action/locationAction';
import { getLocationDetail } from './../../Redux/Action/locationAction';
import { getAllCustomers } from './../../Redux/Action/userAction';

let saveButtonType = "";

function AddLocationTypeGroupModal(props) {
    const dispatch = useDispatch();


    const [locationTypeGroupName, setLocationTypeGroupName] = useState("");
    const [locationTypeGroupDescription, setLocationTypeGroupDescription] = useState("");
    const [selectedLocationList, setSelectedLocationList] = useState([]);
    const [selectedCustomerList, setSelectedCustomerList] = useState([]);

    const [locationList, setLocationList] = useState([]);
    const { allLocation, successAddLocationGroup } = useSelector((state) => state.locationReducer);
    const [customerList, setCustomerList] = useState([]);
    const { allCustomer } = useSelector((state) => state.userReducer);

    useEffect(() => {
        dispatch(getLocationDetail());
        dispatch(getAllCustomers());
    }, [])

    useEffect(() => {
        setLocationList(allLocation?.results?.map((data) => ({ id: data.id, name: data.name, address: data.address })));
    }, [allLocation]);

    useEffect(() => {
        setCustomerList(allCustomer?.results?.map((data) => ({ id: data.id, name: data.customer_name })));
    }, [allCustomer]);

    useEffect(() => {
        if (successAddLocationGroup?.status === 201) {
            if (saveButtonType === "SAVE_AND_ADD") {
                props.onSaveAndAdd();
            }
            else if (saveButtonType === "SAVE") {
                props.onSave();
            }
            toast.success("Location Group Added Sucessfully.");
            resetForm();
            saveButtonType = "";
        } else if (successAddLocationGroup?.status === 400) {
            toast.success(successAddLocationGroup?.data?.detail);
        }
    }, [successAddLocationGroup]);

    const resetForm = () => {
        setLocationTypeGroupName("");
        setSelectedLocationList([]);
        setSelectedCustomerList([]);
        setLocationTypeGroupDescription("");
    }

    const validateLocationTypeGroupDetails = () => {

        if (!locationTypeGroupName) {
            toast.error("Please Enter Name");
            return false;
        } else if (!selectedLocationList.length) {
            toast.error("Please Select Location.");
            return false;
        } else if (!selectedLocationList.length) {
            toast.error("Please Select Location.");
            return false;
        }
        return true;
    }

    const addLocationTypeGroupDetails = (type) => {
        if (validateLocationTypeGroupDetails()) {
            saveButtonType = type;
            const selectedLocationIds = selectedLocationList?.map(data => data.id);
            const selectedCustomerIds = selectedCustomerList?.map(data => data.id);

            const locationTypeGroupDetails = {
                name: locationTypeGroupName,
                description: locationTypeGroupDescription,
                location: selectedLocationIds,
                customer: selectedCustomerIds,
            };
            dispatch(saveLocationGroup(locationTypeGroupDetails));
        }
    }

    return (
        <Modal
            className="new-wastemgmt-model "
            show={props.visibility}
            onHide={props.onHide}>
            <Modal.Header closeButton>
                <Modal.Title>Add New Location Group</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form>
                    <Row>
                        <Col lg={6}>
                            <Form.Group className="zone-type-name" controlId="">
                                <Form.Label>
                                    Location Group Name <span className="require-star">*</span>{" "}
                                </Form.Label>
                                <Form.Control
                                    type="name"
                                    value={locationTypeGroupName}
                                    placeholder="Name Here"
                                    onChange={(e) => setLocationTypeGroupName(e.target.value)}
                                />
                            </Form.Group>
                        </Col>
                        <Col lg={12}>
                            <Form.Group className="mb-3" controlId="">
                                <Form.Label>Description </Form.Label>
                                <FloatingLabel controlId="floatingTextarea2">
                                    <Form.Control
                                        as="textarea"
                                        placeholder="Short Description Here (50 words)"
                                        value={locationTypeGroupDescription}
                                        style={{ height: "100px" }}
                                        onChange={(e) =>
                                            setLocationTypeGroupDescription(e.target.value)
                                        }
                                    />
                                </FloatingLabel>
                            </Form.Group>
                        </Col>
                        <Col lg={12} className="hide-option-preview">
                            <Form.Group
                                className="mb-3 zone-type-created add-location-field"
                                controlId=""
                            >
                                <Form.Label>
                                    Add Location(s)
                                    <span className="require-star">*</span>{" "}
                                </Form.Label>
                                <CustomMultiSelect
                                    options={locationList}
                                    displayValue="name"
                                    selectedValues={selectedLocationList}
                                    onSelect={(data) => setSelectedLocationList(data)}
                                    onRemove={(data) => setSelectedLocationList(data)}
                                />
                            </Form.Group>
                        </Col>
                        {CheckIsItAccessible("assignCustomer", "customer") && (
                            <Col lg={12} className="my-3">
                                <Form.Label>Assign Customer(s)</Form.Label>
                                <CustomMultiSelect
                                    options={customerList}
                                    displayValue="name"
                                    selectedValues={selectedCustomerList}
                                    onSelect={(data) => setSelectedCustomerList(data)}
                                    onRemove={(data) => setSelectedCustomerList(data)}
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
                        onClick={props.onCancel}>
                        Cancel
                    </Button>
                </div>
                <div className="model-footer-right">
                    <Button
                        name="saveAdd"
                        className="btn-outline"
                        variant=""
                        onClick={() => addLocationTypeGroupDetails('SAVE_AND_ADD')}
                    >
                        Save & Add Another
                    </Button>
                    <Button
                        name="save"
                        className="btn-fill"
                        variant=""
                        onClick={() => addLocationTypeGroupDetails('SAVE')}
                    >
                        Save
                    </Button>
                </div>
            </Modal.Footer>
        </Modal>
    );
}

export default AddLocationTypeGroupModal;