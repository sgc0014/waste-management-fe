import { Button, Col, FloatingLabel, Form, Modal, Row } from "react-bootstrap";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect";
import { CheckIsItAccessible } from "../../Helper";

export const AddZoneGroupModal = ({
  addZoneShow,
  addZoneHandleClose,
  zoneGroupName,
  setZoneGroupName,
  zoneGroupDescription,
  setZoneGroupDescription,
  zoneGorups,
  locationTypeGroupLocation,
  setLocationTypeGroupLocation,
  CustomersOptions,
  Customers,
  setCustomers,
  handleCreateZoneGroup,
}) => {
  return (
    <Modal
      show={addZoneShow}
      className="new-wastemgmt-model"
      onHide={addZoneHandleClose}
    >
      <Modal.Header closeButton>
        <Modal.Title>Add New Zone Group</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Row>
            <Col lg={6}>
              <Form.Group className="zone-type-name" controlId="">
                <Form.Label>
                  Zone Group Name
                  <span className="require-star">*</span>
                </Form.Label>
                <Form.Control
                  type="name"
                  placeholder="Name Here"
                  value={zoneGroupName}
                  onChange={(e) => setZoneGroupName(e.target.value)}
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
                    value={zoneGroupDescription}
                    onChange={(e) => setZoneGroupDescription(e.target.value)}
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
                  Add Zone(s)<span className="require-star">*</span>
                </Form.Label>
                <CustomMultiSelect
                  options={zoneGorups}
                  displayValue="name"
                  selectedValues={locationTypeGroupLocation}
                  onSelect={(data) => setLocationTypeGroupLocation(data)}
                  // onRemove={(data) =>
                  //   setLocationTypeGroupLocation(data)
                  // }
                />
              </Form.Group>
            </Col>

            {CheckIsItAccessible("assignCustomer", "customer") && (
              <Col lg={12} className="my-3">
                <Form.Label>Assign Customer(s)</Form.Label>
                <CustomMultiSelect
                  options={CustomersOptions}
                  displayValue="name"
                  selectedValues={Customers}
                  onSelect={(data) => setCustomers(data)}
                  onRemove={(data) => setCustomers(data)}
                />
              </Col>
            )}
          </Row>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <div className="model-footer-left">
          <Button className="btn-null" variant="" onClick={addZoneHandleClose}>
            Cancel
          </Button>
        </div>
        <div className="model-footer-right">
          <Button
            className="btn-outline"
            variant=""
            onClick={(e) => handleCreateZoneGroup("Add another")}
          >
            Save & Add Another
          </Button>
          <Button
            className="btn-fill"
            variant=""
            onClick={(e) => handleCreateZoneGroup("Save")}
          >
            Save
          </Button>
        </div>
      </Modal.Footer>
    </Modal>
  );
};
