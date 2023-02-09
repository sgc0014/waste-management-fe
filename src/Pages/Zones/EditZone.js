import { Button, Col, Form, Modal, Row } from "react-bootstrap";
import MapboxPolygon from "../../Components/Map/MapboxPolygon";
import { Wrapper } from "@googlemaps/react-wrapper";
import { CheckIsItAccessible } from "../../Helper";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect";
import zoneIcon from "../../assets/images/activity_zone.svg";
import deleteIcon from "../../assets/images/delete.svg";

export const EditZone = ({
  EditZoneName,
  setEditZoneName,
  MapEditMode,
  setEditZoneType,
  allZoneType,
  EditZoneType,
  handleEditMode,
  handleEditZoneClose,
  UpdatedZone,
  saveModelHandleShow,
  ModelShow,
  saveModelHandleClose,
  handleUpdateZone,
  handleEditPolygonCoordinates,
  EditFeature,
  MarkerIcon,
  EditZonePolygons,
  CustomersOptions,
  EditCustomers,
  setEditCustomers,
  MultipleVehicle,
  EditSelectedVehicle,
  setEditSelectedVehicle,
  editSelectedVehicleGroups,
  seteditSelectedVehicleGroups,
  VehicleGroupOptions,
}) => {
  return (
    
        <div className="zone-map">
          <div className="zone-map-top">
            <div className="zone-map-left">
              <Form.Group controlId="" className="selected-zone">
                <img src={zoneIcon} alt="" />
                <Form.Control
                  type="text"
                  placeholder="Zone A"
                  value={EditZoneName}
                  onChange={(e) => setEditZoneName(e.target.value)}
                  readOnly={!MapEditMode}
                />
              </Form.Group>
              <Form.Select
                aria-label="Default select example"
                onChange={(e) => setEditZoneType(e.target.value)}
                disabled={!MapEditMode}
              >
                <option>Select Zone Type</option>
                {allZoneType?.results?.map((data,index) => {
                  return(
                  <option key={index} value={data.id} selected={EditZoneType === data.id}>
                    {data.name}
                  </option>
                )
                  })}
              </Form.Select>
            </div>
            <div className="zone-map-right">
              {CheckIsItAccessible("change", "zone") && (
                <Button
                  variant=""
                  className="btn-null"
                  onClick={handleEditMode}
                >
                  Edit Mode
                </Button>
              )}
              <div className="zone-map-save-cancel">
                {UpdatedZone ? (
                  <Button variant="" className="zone-btn-saved">
                    Saved
                  </Button>
                ) : (
                  <>
                    <Button
                      variant=""
                      className="zone-btn-cancel"
                      onClick={handleEditZoneClose}
                    >
                      Cancel
                    </Button>
                    {CheckIsItAccessible("change", "zone") && (
                      <Button
                        variant=""
                        className="zone-btn-save"
                        onClick={saveModelHandleShow}
                        disabled={!MapEditMode}
                      >
                        Save
                      </Button>
                    )}
                  </>
                )}
                <Modal show={ModelShow} onHide={saveModelHandleClose}>
                  <Modal.Header closeButton>
                    <Modal.Title className="save-zone">Save Zone?</Modal.Title>
                  </Modal.Header>
                  <Modal.Body>Save zone before leaving?</Modal.Body>
                  <Modal.Footer>
                    <div className="model-footer-left"></div>
                    <div className="model-footer-right">
                      <Button
                        className="btn-null"
                        variant=""
                        onClick={saveModelHandleClose}
                      >
                        Cancel
                      </Button>

                      <Button
                        className="zone-btn-save"
                        variant=""
                        onClick={handleUpdateZone}
                      >
                        Save
                      </Button>
                    </div>
                  </Modal.Footer>
                </Modal>
              </div>
            </div>
          </div>

          <div className="mt-3 map-view">
            <div className="map-control-view">
              <button
                onClick={(e) => {
                  document
                    .querySelector(
                      ".zone-map .mapboxgl-ctrl-group button.mapbox-gl-draw_polygon"
                    )
                    .click();
                }}
                className={!MapEditMode ? "anchorDisabled" : ""}
              >
                <img src={zoneIcon} alt="" />
              </button>
              <button
                onClick={(e) => {
                  document
                    .querySelector(
                      ".zone-map .mapboxgl-ctrl-group button.mapbox-gl-draw_trash"
                    )
                    .click();
                }}
                className={!MapEditMode ? "anchorDisabled" : ""}
              >
                <img src={deleteIcon} alt="" />
              </button>
            </div>
            <MapboxPolygon
              onChange={handleEditPolygonCoordinates}
              coords={EditFeature}
              MarkerIcon={MarkerIcon}
              editMode={MapEditMode}
              coordinates={EditZonePolygons}
              edit
            />
            <Wrapper
              apiKey={"Q390QS9ASUCs73oK0R_IwiOoAjQMk-U4mW396Np_XH4"}
            ></Wrapper>
          </div>
          <Row>
            {
              (CheckIsItAccessible("assignCustomer", "customer") && (
                <Form.Group
                  className="mb-6 zone-type-created add-location-field vehicle-label"
                  controlId=""
                >
                  <Form.Label>Assign Customer(s) to Zone(s)</Form.Label>
                  <CustomMultiSelect
                    options={CustomersOptions}
                    displayValue="name"
                    selectedValues={EditCustomers}
                    onSelect={(data) => setEditCustomers(data)}
                    onRemove={(data) => setEditCustomers(data)}
                    disable={!MapEditMode}
                  />
                </Form.Group>
              ))
            }
            <Col lg={12}>
              <Form.Group
                className="my-3 zone-type-created add-location-field vehicle-label"
                controlId=""
              >
                <Form.Label>Add Vehicles to Zone</Form.Label>
                <CustomMultiSelect
                  options={MultipleVehicle}
                  displayValue="name"
                  selectedValues={EditSelectedVehicle}
                  onSelect={(data) => setEditSelectedVehicle(data)}
                  onRemove={(data) => setEditSelectedVehicle(data)}
                  disable={!MapEditMode}
                />
              </Form.Group>
              <Form.Group
                className="mb-3 zone-type-created add-location-field vehicle-label"
                controlId=""
              >
                <Form.Label>Add Vehicle Group(s) to Zone</Form.Label>
                <CustomMultiSelect
                  options={VehicleGroupOptions}
                  displayValue="name"
                  selectedValues={editSelectedVehicleGroups}
                  onSelect={(data) => seteditSelectedVehicleGroups(data)}
                  onRemove={(data) => seteditSelectedVehicleGroups(data)}
                  disable={!MapEditMode}
                />
              </Form.Group>
            </Col>
          </Row>
        </div>
  );
};
