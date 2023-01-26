import { useState } from 'react';
import { Modal } from 'react-bootstrap';
import { Form } from 'react-bootstrap';
import { Row } from 'react-bootstrap';
import { Col } from 'react-bootstrap';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import CustomMultiSelect from '../../Components/CustomMultiSelect/CustomMultiSelect';
import { Button } from 'react-bootstrap';
import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { CheckIsItAccessible } from '../../Helper';
import { getAllCustomers } from "../../Redux/Action/userAction.js";
import { getLocationDetail, updateSingleLocationGroup } from "../../Redux/Action/locationAction.js";
import { useDispatch } from 'react-redux';
import moment from 'moment';
import { toast } from 'react-toastify';
import { deleteLocationGroup } from './../../Redux/Action/locationAction';

function EditLocationTypeGroupModal(props) {
    const dispatch = useDispatch();

    const { locationTypeGroupDetails = {} } = props;

    const [locationTypeGroupName, setLocationTypeGroupName] = useState("");
    const [locationTypeGroupDescription, setLocationTypeGroupDescription] = useState("");
    const [selectedLocationList, setSelectedLocationList] = useState([]);
    const [selectedCustomerList, setSelectedCustomerList] = useState([]);
    const [createdBy, setCreatedBy] = useState([]);


    const [locationList, setLocationList] = useState([]);
    const { allLocation, successUpdatedSingleLocationGroup, successSelectedDeleteLocationGroup } = useSelector((state) => state.locationReducer);
    const [customerList, setCustomerList] = useState([]);
    const { allCustomer } = useSelector((state) => state.userReducer);

    useEffect(() => {
        dispatch(getLocationDetail());
        dispatch(getAllCustomers());
        setLocationTypeGroupName(locationTypeGroupDetails.name);
        setLocationTypeGroupDescription(locationTypeGroupDetails.description);
        setSelectedLocationList(locationTypeGroupDetails.location);
        setSelectedCustomerList(locationTypeGroupDetails.customer);
        setCreatedBy(`${locationTypeGroupDetails.created_by?.username} ${moment(locationTypeGroupDetails?.created_at).format("DD-MM-YYYY")}`);
    }, [])

    useEffect(() => {
        setLocationList(allLocation?.results?.map((data) => ({ id: data.id, name: data.name, address: data.address })));
    }, [allLocation]);

    useEffect(() => {
        setCustomerList(allCustomer?.results?.map((data) => ({ id: data.id, name: data.customer_name })));
    }, [allCustomer]);

    useEffect(() => {
        if (successUpdatedSingleLocationGroup === 200) {
            toast.success("Location Group Updated Sucessfully.");
            props.onSave();
        }
    }, [successUpdatedSingleLocationGroup])

    useEffect(() => {
        if (successSelectedDeleteLocationGroup === 204) {
            toast.success("Location Groups Deleted Successfully");
        }
    }, [successSelectedDeleteLocationGroup]);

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

    const editLocationTypeGroupDetails = () => {
        if (validateLocationTypeGroupDetails()) {
            const selectedLocationIds = selectedLocationList?.map(data => data.id);
            const selectedCustomerIds = selectedCustomerList?.map(data => data.id);

            const updateData = {
                name: locationTypeGroupName,
                description: locationTypeGroupDescription,
                location: selectedLocationIds,
                customer: selectedCustomerIds,
            };
            dispatch(updateSingleLocationGroup(locationTypeGroupDetails?.id, updateData));
        }
    }

    return (
        <Modal
            show={props.visibility}
            className="new-wastemgmt-model"
            onHide={props.onHide}
        >
            <Modal.Header closeButton>
                <Modal.Title>Edit New Location Group</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form>
                    <Row>
                        <Col lg={6}>
                            <Form.Group className="zone-type-name" controlId="">
                                <Form.Label>
                                    Location Group Name{" "}
                                    <span className="require-star">*</span>{" "}
                                </Form.Label>
                                <Form.Control
                                    type="name"
                                    placeholder="Name Here"
                                    value={locationTypeGroupName}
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
                                        style={{ height: "100px" }}
                                        value={locationTypeGroupDescription}
                                        onChange={(e) => setLocationTypeGroupDescription(e.target.value)}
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

                        {console.log({ selectedCustomerList })}
                        {
                            CheckIsItAccessible("assignCustomer", "customer") &&
                            (
                                <Col lg={12}>
                                    <Form.Label>Assign Customer(s)</Form.Label>
                                    <CustomMultiSelect
                                        options={customerList}
                                        displayValue="customer_name"
                                        selectedValues={selectedCustomerList}
                                        onSelect={(data) => setSelectedCustomerList(data)}
                                        onRemove={(data) => setSelectedCustomerList(data)}
                                    />
                                </Col>
                            )
                        }
                        <br />
                        <Col lg={6} style={{ marginTop: "15px" }}>
                            <Form.Group
                                className="mb-3 zone-type-created"
                                controlId=""
                            >
                                <Form.Label>Created by</Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="Admin 24-08-2022"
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
                        onClick={props.onCancel}
                    >
                        Cancel
                    </Button>
                </div>
                <div className="model-footer-right">
                    {
                        CheckIsItAccessible("delete", "locationgroup") && (
                            <Button
                                className="btn-outline"
                                variant=""
                                onClick={() => props.onDelete(locationTypeGroupDetails, 'EDIT')}
                            >
                                Delete
                            </Button>
                        )
                    }
                    <Button
                        className="btn-fill"
                        variant=""
                        onClick={editLocationTypeGroupDetails}
                    >
                        Save
                    </Button>
                </div>
            </Modal.Footer>
        </Modal >
    );
}

export default EditLocationTypeGroupModal;