import React, { useState } from "react";
import moment from "moment";
import {
  Col,
  Row,
  Form,
  Button,
  Modal,
  FloatingLabel,
} from "react-bootstrap";
import { useEffect } from "react";
import GoogleCustomMap from "../../Components/Map/GoogleCustomMap";
import { useDispatch, useSelector } from "react-redux";
import { getAllCustomerNamesList } from "../../Redux/Action/userAction";
import { CheckIsItAccessible } from "../../Helper";
import ViewGroupModal from "./ViewGroupModal";
import { translate } from "../../helpers/common";

function ViewLocationModel(props) {
  const { locationDetails } = props;
  const dispatch = useDispatch();

  const { allCustomerNamesList } = useSelector((state) => state.userReducer);

  const [locationName, setLocationName] = useState("");
  const [locationType, setLocationType] = useState("");
  const [description, setDescription] = useState("");
  const [address, setAddress] = useState("");
  const [createdBy, setCreatedBy] = useState("");
  const [geofenceRadius, setGeofenceRadius] = useState(500);
  const [coords, setCoords] = useState({});
  const [customerIds, setCustomerIds] = useState([]);
  const [customerGroups, setCustomerGroups] = useState([]);

  useEffect(() => {
    CheckIsItAccessible("assignCustomer", "customer") && dispatch(getAllCustomerNamesList());
  }, []);

  useEffect(() => {
    const customer_ids = locationDetails?.customer?.map((data) => data.id);
    setCustomerIds(customer_ids);
    setLocationName(locationDetails?.name);
    setLocationType(locationDetails?.type?.name || "");
    setDescription(locationDetails?.description);
    setAddress(locationDetails?.address);
    setCreatedBy(
      locationDetails?.created_by?.username +
      " " +
      moment(locationDetails?.createdAt).format("DD-MM-YYYY")
    );
    setGeofenceRadius(500);
    setCoords({
      lat: locationDetails?.latitude,
      lng: locationDetails?.longitude,
    });
    setCustomerGroups(
      customer_ids?.map((customerId) => {
        let result = allCustomerNamesList?.find(
          (data) => data.id === customerId
        );
        return {
          id: result?.id,
          name: result?.customer_name,
        };
      })
    );
  }, [locationDetails]);

  return (
    <Modal
      show={props.visibility}
      className="new-wastemgmt-model"
      onHide={props.onHide}
    >
      <Modal.Header closeButton>
        <Modal.Title>
          {translate("View")} {locationDetails.name}
        </Modal.Title>
        <Button
          variant=""
          className="btn-add-group"
          onClick={() => {
            props?.setshowGroupModal(true);
          }}
        >
          {translate("+ Add to Group")}
        </Button>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Row>
            {props?.showGroupModal && (
              <ViewGroupModal
                setLocationGroup={props?.setLocationGroup}
                allLocationGroup={props?.allLocationGroup}
                handleGroupModalClose={props?.handleGroupModalClose}
                handleSaveLocationGroup={props?.handleSaveLocationGroup}
              />
            )}
            <Col lg={12}>
              <Form.Group className="mb-3">
                <Form.Label>
                  {translate("Name")} <span className="require-star">*</span>{" "}
                </Form.Label>
                <Form.Control
                  type="name"
                  placeholder="Name Here"
                  defaultValue={locationName}
                  value={locationName}
                  onChange={(e) => setLocationName(e.target.value)}
                  readOnly={true}
                />
              </Form.Group>
            </Col>

            {CheckIsItAccessible("assignCustomer", "customer") && (
              <Col lg={12}>
                <Form.Group className="mb-3">
                  <Form.Label>{translate("Assign Customer(s)")}</Form.Label>
                  <div className="model-customer-box">
                    <ul>
                      {customerIds?.length > 0 &&
                        customerGroups?.map((row, key) => (
                          <li key={key}>
                            <span className="customer-list mb-1">
                              {row.name}
                            </span>
                          </li>
                        ))}
                    </ul>
                  </div>
                </Form.Group>
              </Col>
            )}

            <Col lg={12}>
              <Form.Group className=" ">
                <Form.Label>
                  {translate("Location Type")}{" "}
                  <span className="require-star">*</span>
                </Form.Label>
                <Form.Control
                  type="name"
                  placeholder="Location type"
                  value={locationType}
                  readOnly={true}
                />
              </Form.Group>
            </Col>
            <Col lg={12}>
              <Form.Group className="mb-3">
                <Form.Label>{translate("Description")} </Form.Label>
                <FloatingLabel controlId="floatingTextarea2">
                  <Form.Control
                    as="textarea"
                    placeholder="Short Description Here (50 words)"
                    style={{ height: "150px" }}
                    defaultValue={description}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    readOnly={true}
                  />
                </FloatingLabel>
              </Form.Group>
            </Col>
            <Col lg={12}>
              <div className="add-location mb-4">
                <Form.Label>
                  {translate("Address")} <span className="require-star">*</span>
                </Form.Label>
                <Form.Control
                  type="name"
                  placeholder={address}
                  defaultValue={address}
                  value={address}
                  readOnly={true}
                />
              </div>
            </Col>

            <Col lg={12}>
              {/* Here  Map Component */}
              <div className="map-control">
                <GoogleCustomMap
                  type="location"
                  coords={coords}
                  address={address}
                  geofenceRadius={geofenceRadius}
                />
              </div>
            </Col>
            <Col lg={6} className="my-3">
              <Form.Label>{translate("Geofence radius")} </Form.Label>
              <Form.Select
                defaultValue={geofenceRadius}
                value={geofenceRadius}
                onChange={(e) => setGeofenceRadius(parseInt(e.target.value))}
                disabled={true}
              >
                <option value={500}>{translate("500 meters")}</option>
                <option value={1000}>{translate("1000 meters")}</option>
                <option value={1500}>{translate("1500 meters")}</option>
              </Form.Select>
            </Col>
            <Col lg={6} className="my-3">
              <p className="model-text-details">
                {translate(
                  "The geofence radius is used to determine the location entries that are associated to this place."
                )}
              </p>
            </Col>
            <Col lg={6}>
              <Form.Group className="mb-3">
                <Form.Label>{translate("Created by")}</Form.Label>
                <Form.Control
                  type="text"
                  placeholder=""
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
          {CheckIsItAccessible("delete", "location") && (
            <Button
              className="btn-outline"
              variant=""
              onClick={() => {
                props.onDelete(locationDetails);
              }}
            >
              {translate("Delete")}
            </Button>
          )}
          <Button className="btn-fill" variant="" onClick={props.onEdit}>
            {translate("Edit")}
          </Button>
        </div>
      </Modal.Footer>
    </Modal>
  );
}

export default ViewLocationModel;
