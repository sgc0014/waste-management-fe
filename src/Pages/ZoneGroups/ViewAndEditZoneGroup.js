import { Button, Col, FloatingLabel, Form, Modal, Row } from "react-bootstrap";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect";
import { CheckIsItAccessible } from "../../Helper";
import { useTranslation } from "react-i18next";

export const ViewAndEditZoneGroup = ({
  showViewModal,
  handleViewModalClose,
  ActionType,
  EditZoneGroupName,
  setEditZoneGroupName,
  EditZoneGroupDesc,
  setEditZoneGroupDesc,
  zoneGorups,
  EditZoneGroupedList,
  setEditZoneGroupedList,
  CustomersOptions,
  EditCustomers,
  setEditCustomers,
  handleLocationTypeGroupDelete,
  handleUpdateZoneGroup,
  handleZoneGroupEdit,
  locationTypeGroupEditId,
}) => {
  const {t:translate} = useTranslation()

  return (
    <Modal
      show={showViewModal}
      className="new-wastemgmt-model location-group-view-model"
      onHide={handleViewModalClose}
    >
      <Modal.Header closeButton>
        <Modal.Title>
          {ActionType === "edit"
            ? translate("Edit_Zone_Group")
            : "View Zone Group"}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Row>
            <Col lg={6}>
              <Form.Group className="zone-type-name" controlId="">
                <Form.Label>
                  {translate("Location_Group_Name")}
                  <span className="require-star">*</span>
                </Form.Label>
                <Form.Control
                  type="name"
                  placeholder={translate("Name_Here")}
                  value={EditZoneGroupName}
                  readOnly={ActionType === "view"}
                  onChange={(e) => setEditZoneGroupName(e.target.value)}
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
                    value={EditZoneGroupDesc}
                    readOnly={ActionType === "view"}
                    onChange={(e) => setEditZoneGroupDesc(e.target.value)}
                  />
                </FloatingLabel>
              </Form.Group>
            </Col>

            {ActionType === "edit" ? (
              <Col lg={12} className="hide-option-preview">
                <Form.Group
                  className="mb-3 zone-type-created add-location-field"
                  controlId=""
                >
                  <Form.Label>
                    {translate("Add_Zone(s)")}<span className="require-star">*</span>
                  </Form.Label>
                  <CustomMultiSelect
                    options={zoneGorups}
                    displayValue="name"
                    selectedValues={EditZoneGroupedList}
                    onSelect={(data) => setEditZoneGroupedList(data)}
                    onRemove={(data) => setEditZoneGroupedList(data)}
                  />
                </Form.Group>
              </Col>
            ) : (
              ""
            )}

            {CheckIsItAccessible("assignCustomer", "customer") && (
              <Col lg={12} className="my-3">
                <Form.Label>{translate("Assign_Customer(s)")}</Form.Label>
                <CustomMultiSelect
                  options={CustomersOptions}
                  displayValue="customer_name"
                  selectedValues={EditCustomers}
                  onSelect={(data) => setEditCustomers(data)}
                  onRemove={(data) => setEditCustomers(data)}
                  disable={ActionType === "view"}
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
            onClick={handleViewModalClose}
          >
            {translate("Cancel")}
          </Button>
        </div>
        <div className="model-footer-right">
          <Button
            className="btn-outline"
            variant=""
            onClick={() =>
              handleLocationTypeGroupDelete(locationTypeGroupEditId)
            }
          >
            {translate("Delete")}
          </Button>
          {ActionType === "edit" ? (
            <Button
              className="btn-fill"
              variant=""
              onClick={handleUpdateZoneGroup}
            >
              {translate("Save")}
            </Button>
          ) : (
            <Button
              className="btn-fill"
              variant=""
              onClick={() =>
                handleZoneGroupEdit("edit", locationTypeGroupEditId)
              }
            >
              {translate("Edit")}
            </Button>
          )}
        </div>
      </Modal.Footer>
    </Modal>
  );
};
