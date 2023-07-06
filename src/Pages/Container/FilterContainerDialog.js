import { Col, Form, Row } from "react-bootstrap";
import { CheckIsItAccessible } from "../../Helper";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect";
import { useSelector } from "react-redux";
import { translate } from "../../helpers/common";

export const FilterContainerDialog = ({
  onHide,
  selectedCustomer,
  setSelectedCustomer,
  selectedContainerType,
  setSelectedContainerType,
  createdBy,
  setCreatedBy,
  handleApply,
  selectedLocation,
  setSelectedLocation,
  selectedSiteId,
  setSelectedSiteId,
}) => {
  const { AllCustomer } = useSelector((state) => state.userReducer);
  const {
    allContainerType,
    allContainerUser,
    allContainerLocations,
    allContainerSiteIds,
  } = useSelector((state) => state.containerReducer);

  return (
    <div className="filter-model filter-model-detail">
      <div className="filter-header">
        <h3>{translate("Filter_Options")}</h3>
      </div>
      <div
        className="filter-body"
        style={{ maxHeight: "345px", overflow: "scroll" }}
      >
        <Row>
          <Col lg={12} className="">
            <Form.Label>{translate("Container Type")}</Form.Label>
            <Form.Select
              aria-label="Default select example"
              defaultValue={selectedContainerType}
              onChange={(e) => setSelectedContainerType(e.target.value)}
            >
              <option value="">{translate("Select Container Type")}</option>
              {allContainerType?.results?.map((data) => (
                <option value={data?.id}>{data?.name}</option>
              ))}
            </Form.Select>
          </Col>
          {CheckIsItAccessible("assignCustomer", "customer") && (
            <Col lg={12}>
              <Form.Label>{translate("Customer(s)")}</Form.Label>
              <CustomMultiSelect
                options={AllCustomer?.results}
                displayValue="customer_name"
                selectedValues={selectedCustomer}
                onSelect={(data) => setSelectedCustomer(data)}
                onRemove={(data) => setSelectedCustomer(data)}
              />
            </Col>
          )}
          {
            <Col lg={12}>
              <Form.Label>{translate("Location")}</Form.Label>
              <CustomMultiSelect
                options={allContainerLocations}
                displayValue="name"
                selectedValues={selectedLocation}
                onSelect={(data) => setSelectedLocation(data)}
                onRemove={(data) => setSelectedLocation(data)}
              />
            </Col>
          }
          {
            <Col lg={12}>
              <Form.Label>{translate("Site_ID")}</Form.Label>
              <CustomMultiSelect
                options={allContainerSiteIds}
                displayValue="id"
                selectedValues={selectedSiteId}
                onSelect={(data) => setSelectedSiteId(data)}
                onRemove={(data) => setSelectedSiteId(data)}
              />
            </Col>
          }
          <Col lg={12} className="">
            <Form.Label>{translate("Created_By")}</Form.Label>
            <Form.Select
              aria-label="Default select example"
              defaultValue={createdBy}
              onChange={(e) => setCreatedBy(e.target.value)}
            >
              <option value="">{translate("Select_Created_By")}</option>
              {allContainerUser?.map((data) => (
                <option value={data?.id}>{data?.email}</option>
              ))}
            </Form.Select>
          </Col>
        </Row>
      </div>
      <div className="filter-footer modal-footer">
        <div className="model-footer-left"></div>
        <div className="model-footer-right">
          <button type="button" className="btn-null btn" onClick={onHide}>
            {" "}
            {translate("Cancel")}{" "}
          </button>
          <button type="button" className="btn-fill btn" onClick={handleApply}>
            {translate("Apply")}
          </button>
        </div>
      </div>
    </div>
  );
};
