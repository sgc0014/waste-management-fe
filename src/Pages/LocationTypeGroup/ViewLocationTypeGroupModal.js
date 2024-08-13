import LocationClose from "../../assets/images/close.svg";
import moment from 'moment';
import { Modal } from 'react-bootstrap';
import { Form } from 'react-bootstrap';
import { Row } from 'react-bootstrap';
import { Col } from 'react-bootstrap';
// import { getLocationDetail } from '../../Redux/Action/locationAction';
import { getAllCustomers } from '../../Redux/Action/userAction';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useState } from 'react';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import { Tooltip } from 'react-bootstrap';
import { OverlayTrigger } from 'react-bootstrap';
import { Button } from 'react-bootstrap';
import { CheckIsItAccessible } from '../../Helper';
import { useTranslation } from "react-i18next";

function ViewLocationTypeGroupModal(props) {
    const dispatch = useDispatch();
    const {t:translate} = useTranslation()

    const { locationTypeGroupDetails = {} } = props;

    const [locationTypeGroupName, setLocationTypeGroupName] = useState("");
    const [locationTypeGroupDescription, setLocationTypeGroupDescription] = useState("");
    const [selectedLocationList, setSelectedLocationList] = useState([]);
    const [selectedCustomerList, setSelectedCustomerList] = useState([]);
    const [createdBy, setCreatedBy] = useState([]);


    // const [locationList, setLocationList] = useState([]);
    const { successUpdatedSingleLocationGroup, successSelectedDeleteLocationGroup } = useSelector((state) => state.locationReducer);
    const [customerList, setCustomerList] = useState([]);
    const { allCustomer } = useSelector((state) => state.userReducer);

    useEffect(() => {
        // dispatch(getLocationDetail());
        CheckIsItAccessible("assignCustomer", "customer") && dispatch(getAllCustomers());
        setLocationTypeGroupName(locationTypeGroupDetails.name);
        setLocationTypeGroupDescription(locationTypeGroupDetails.description);
        setSelectedLocationList(locationTypeGroupDetails.location);
        setSelectedCustomerList(locationTypeGroupDetails.customer);
        setCreatedBy(`${locationTypeGroupDetails.created_by?.username} ${moment(locationTypeGroupDetails?.created_at).format("DD-MM-YYYY")}`);
    }, [])

    // useEffect(() => {
    //     setLocationList(allLocation?.results?.map((data) => ({ id: data.id, name: data.name, address: data.address })));
    // }, [allLocation]);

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
          <Modal.Title>{translate("View_New_Location_Group")}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Row>
              <Col lg={6}>
                <Form.Group className="zone-type-name" controlId="">
                  <Form.Label>
                    {translate("Location_Type_Group_Name")}
                    <span className="require-star">*</span>
                  </Form.Label>
                  <Form.Control
                    type="name"
                    placeholder={translate("Name_Here")}
                    value={locationTypeGroupName}
                    disabled
                  />
                </Form.Group>
              </Col>

              <Col lg={12}>
                <Form.Group className="mb-3" controlId="">
                  <Form.Label>{translate("Description")} </Form.Label>
                  <FloatingLabel controlId="floatingTextarea2">
                    <Form.Control
                      as="textarea"
                      placeholder="Short_Description_Here_(50_words)"
                      style={{ height: "100px" }}
                      value={locationTypeGroupDescription}
                      disabled
                    />
                  </FloatingLabel>
                </Form.Group>
              </Col>

              <Col lg={12}>
                <Form.Group className="mb-3 zone-type-created" controlId="">
                  <Form.Label>{translate("Grouped_Locations")}</Form.Label>
                  <div className="grouped-locations-box">
                    {selectedLocationList?.map((data, index) => (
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
                      </div>
                    ))}
                  </div>
                </Form.Group>
              </Col>
              <Col lg={6}>
                <Form.Group className="mb-3 zone-type-created" controlId="">
                  <Form.Label>{translate("Created_by")}</Form.Label>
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
            <Button className="btn-null" variant="" onClick={props.onCancel}>
              {translate("Cancel")}
            </Button>
          </div>
          <div className="model-footer-right">
            {CheckIsItAccessible("delete", "locationgroup") && (
              <Button
                className="btn-outline"
                variant=""
                onClick={() => props.onDelete(locationTypeGroupDetails, "VIEW")}
              >
                {translate("Delete")}
              </Button>
            )}
            <Button
              className="btn-fill"
              variant=""
              onClick={() => props.onEdit(locationTypeGroupDetails, "VIEW")}
            >
              {translate("Edit")}
            </Button>
          </div>
        </Modal.Footer>
      </Modal>
    );
}

export default ViewLocationTypeGroupModal;