import { Button, Col, Form, Modal, Row } from "react-bootstrap";
import GoogleSearchBox from "../../Components/Map/GoogleSearchBox";
import MapboxPolygon from "../../Components/Map/MapboxPolygon";
import { CheckIsItAccessible } from "../../Helper";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect";
import activityZone from "../../assets/images/zone-polygon.svg";
import activityZoneDelete from "../../assets/images/zone-delete-polygon.svg";

export const AddZoneModal = ({
  show,
  handleClose,
  setZoneTypesName,
  hanldezonetyChange,
  zoneType,
  allZoneType,
  handleAddressCoords,
  Address,
  setAddress,
  handlePolygonCoordinates,
  handleAddressChange,
  feature,
  MarkerIcon,
  CustomersOptions,
  Customers,
  setCustomers,
  MultipleVehicle,
  SelectedVehicles,
  setSelectedVehicles,
  VehicleGroupOptions,
  SelectedVehicleGroups,
  setSelectedVehicleGroups,
  createZoneTypes,
}) => {
  return (
    <Modal className="new-wastemgmt-model" show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Add New Zone</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Row>
            <Col lg={6}>
              <Form.Group className="mb-3" controlId="">
                <Form.Label>
                  Zone Name <span className="require-star">*</span>{" "}
                </Form.Label>
                <Form.Control
                  type="name"
                  placeholder="Name Here"
                  onChange={(e) => setZoneTypesName(e.target.value)}
                />
              </Form.Group>
            </Col>

            <Col lg={6}>
              <Form.Group className=" " controlId="">
                <Form.Label>
                  Zone Type <span className="require-star">*</span>{" "}
                </Form.Label>
                <Form.Select
                  aria-label="Default select example"
                  onChange={(e) => hanldezonetyChange(e.target.value)}
                  value={zoneType}
                >
                  <option value="">Select Type</option>
                  {allZoneType?.results?.map((data,index) => {
                  return(
                    <option key={index} value={data.id}>{data.name}</option>
                  )})}
                </Form.Select>
              </Form.Group>
            </Col>

            <Col lg={12}>
              <Form.Group className="location-select">
                <Form.Label>
                  Address <span className="require-star">*</span>{" "}
                </Form.Label>
                <GoogleSearchBox
                  handleAddressCoords={handleAddressCoords}
                  address={Address}
                  setAddress={setAddress}
                />
              </Form.Group>
              <p className="location-sub-text">
                Drag the map marker to point location. Address field given above
                can be used to search location.
              </p>
            </Col>

            <Col lg={9}>
              <div className="button-polygon">
                <Button
                  variant=""
                  className="btn-dark"
                  onClick={(e) => {
                    document
                      .querySelector(
                        ".new-zone-map .mapboxgl-ctrl-group button.mapbox-gl-draw_polygon"
                      )
                      .click();
                  }}
                >
                  <img src={activityZone} alt="" /> Polygon Tool (P)
                </Button>
                <Button
                  variant=""
                  className="btn-dark"
                  onClick={(e) => {
                    document
                      .querySelector(
                        ".new-zone-map .mapboxgl-ctrl-group button.mapbox-gl-draw_trash"
                      )
                      .click();
                  }}
                >
                  <img src={activityZoneDelete} alt="" /> Delete Polygon
                </Button>
              </div>
            </Col>

            <Col lg={12}>
              <div className="new-zone-map mb-3">
                <MapboxPolygon
                  onChange={handlePolygonCoordinates}
                  handleAddressChange={handleAddressChange}
                  coords={feature}
                  MarkerIcon={MarkerIcon}
                />
              </div>
            </Col>
            <Row>
              <Col lg={12}>
                {
                  (CheckIsItAccessible("assignCustomer", "customer") && (
                    <Form.Group
                      className="mb-6 zone-type-created add-location-field"
                      controlId=""
                    >
                      <Form.Label>Assign Customer(s) to Zone(s)</Form.Label>
                      <CustomMultiSelect
                        options={CustomersOptions}
                        displayValue="name"
                        selectedValues={Customers}
                        onSelect={(data) => setCustomers(data)}
                        onRemove={(data) => setCustomers(data)}
                      />
                    </Form.Group>
                  ))
                }
                <Form.Group
                  className="mb-3 zone-type-created add-location-field"
                  controlId=""
                >
                  <Form.Label>Add Vehicles to Zone</Form.Label>
                  <CustomMultiSelect
                    options={MultipleVehicle}
                    displayValue="name"
                    selectedValues={SelectedVehicles}
                    onSelect={(data) => setSelectedVehicles(data)}
                    onRemove={(data) => setSelectedVehicles(data)}
                  />
                </Form.Group>
                <Form.Group
                  className="mb-3 zone-type-created add-location-field"
                  controlId=""
                >
                  <Form.Label>Add Vehicle Group(s) to Zone</Form.Label>
                  <CustomMultiSelect
                    options={VehicleGroupOptions}
                    displayValue="name"
                    selectedValues={SelectedVehicleGroups}
                    onSelect={(data) => setSelectedVehicleGroups(data)}
                    onRemove={(data) => setSelectedVehicleGroups(data)}
                  />
                </Form.Group>
              </Col>
            </Row>
          </Row>
        </Form>
      </Modal.Body>
      <Modal.Footer className="modelfooter">
        <div className="model-footer-left"></div>

        <div className="model-footer-right">
          <Button className="btn-null" variant="" onClick={handleClose}>
            Cancel
          </Button>
          <Button className="btn-fill" variant="" onClick={createZoneTypes}>
            Save
          </Button>
        </div>
      </Modal.Footer>
    </Modal>
  );
};

