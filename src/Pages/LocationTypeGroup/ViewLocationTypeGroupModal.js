import LocationClose from "../../assets/images/close.svg";
import moment from 'moment';
import { Modal } from 'react-bootstrap';
import { Form } from 'react-bootstrap';
import { Row } from 'react-bootstrap';
import { Col } from 'react-bootstrap';
import { getLocationDetail } from '../../Redux/Action/locationAction';
import { getAllCustomers } from '../../Redux/Action/userAction';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useState } from 'react';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import { Tooltip } from 'react-bootstrap';
import { OverlayTrigger } from 'react-bootstrap';
import { Button } from 'react-bootstrap';
import { CheckIsItAccessible } from '../../Helper';

function ViewLocationTypeGroupModal(props) {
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
        CheckIsItAccessible("assignCustomer", "customer") && dispatch(getAllCustomers());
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

    const renderTooltip = (props, text) => (
        <Tooltip id="button-tooltip" className="tool-tip-z-index" {...props}>
            {text}
        </Tooltip>
    );

    return (
        <Modal
            show={props.visibility}
            className="new-wastemgmt-model location-group-view-model location-group-view-model-new"
            onHide={props.onHide}
        >
            <Modal.Header closeButton>
                <Modal.Title>View New Location Group</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form>
                    <Row>
                        <Col lg={6}>
                            <Form.Group className="zone-type-name" controlId="">
                                <Form.Label>
                                    Location Type Group Name
                                    <span className="require-star">*</span>
                                </Form.Label>
                                <Form.Control
                                    type="name"
                                    placeholder="Name Here"
                                    value={locationTypeGroupName}
                                    disabled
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
                                        disabled
                                    />
                                </FloatingLabel>
                            </Form.Group>
                        </Col>

                        <Col lg={12}>
                            <Form.Group
                                className="mb-3 zone-type-created"
                                controlId=""
                            >
                                <Form.Label>Grouped Locations</Form.Label>
                                <div className="grouped-locations-box">
                                    {
                                        selectedLocationList?.map(
                                            (data, index) => (
                                                <div className="grouped-locations-list" key={index}>
                                                    <h3>{data.name}</h3>
                                                    <OverlayTrigger
                                                        placement="right"
                                                        delay={{ show: 250, hide: 400 }}
                                                        overlay={(e) => renderTooltip(e, data.address)}
                                                    >
                                                        <div className="grouped-address-cite">
                                                            <span>{data.address}</span>
                                                        </div>
                                                    </OverlayTrigger>
                                                    <a
                                                        href="#"
                                                        onClick={() => {
                                                            selectedLocationList.splice(index, 1);
                                                            setSelectedLocationList(selectedLocationList);
                                                        }}
                                                        className="location-list-close-icon"
                                                    >
                                                        <img src={LocationClose} alt="" />
                                                    </a>
                                                </div >
                                            )
                                        )
                                    }
                                </div >
                            </Form.Group >
                        </Col >
                        <Col lg={6}>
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
                    </Row >
                </Form >
            </Modal.Body >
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
                    {CheckIsItAccessible("delete", "locationgroup") && (
                        <Button
                            className="btn-outline"
                            variant=""
                            onClick={() => props.onDelete(locationTypeGroupDetails, 'VIEW')}
                        >
                            Delete
                        </Button>
                    )}
                    <Button
                        className="btn-fill"
                        variant=""
                        onClick={() => props.onEdit(locationTypeGroupDetails, 'VIEW')}
                    >
                        Edit
                    </Button>
                </div>
            </Modal.Footer>
        </Modal >
    );
}

export default ViewLocationTypeGroupModal;