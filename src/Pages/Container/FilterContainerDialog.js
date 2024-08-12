import { Col, Form, Row } from "react-bootstrap";
import { CheckIsItAccessible } from "../../Helper";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect";
import { useSelector } from "react-redux";
import { getLanguageBasedAlignmentTable } from "../../helpers/common";
import SingleCalendarPicker from "@/Components/SingleCalendarPicker";
import moment from "moment";
import { useTranslation } from "react-i18next";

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
  selectedRegion,
  setSelectedRegion,
  selectedCity,
  setSelectedCity,
  selectedZone,
  setSelectedZone,
  containerDate,
  setContainerDate
}) => {
  const { AllCustomer } = useSelector((state) => state.userReducer);
  const {
    allContainerType,
    allContainerUser,
    allContainerLocations,
    allContainerSiteIds,
  } = useSelector((state) => state.containerReducer);
  const {t:translate} = useTranslation()

  const { Region } = useSelector((state) => state.regionReducer);
  const { Sites } = useSelector((state) => state.siteReducer);
  const { Cities } = useSelector((state) => state.cityReducer);
  const { Zones } = useSelector((state) => state.zoneReducer);

  return (
    <div className="filter-model filter-model-detail">
      <div className="filter-header" style={getLanguageBasedAlignmentTable()}>
        <h3>{translate("Filter_Options")}</h3>
      </div>
      <div
        className="filter-body"
        style={{ maxHeight: "345px", overflow: "scroll" }}
      >
        <Row>
        <Col lg={12} style={getLanguageBasedAlignmentTable()} className="">
            <Form.Label>{translate("Date")}</Form.Label>
            <SingleCalendarPicker
        date={containerDate}
        onChange={(newValue) => {
        
         setContainerDate(newValue ?moment(newValue).format('YYYY-MM-DD'):null)
        }}
        showChip={false}
        clearAction={true}
      />
          </Col>
          <Col lg={12} style={getLanguageBasedAlignmentTable()} className="">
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
            <Col lg={12} style={getLanguageBasedAlignmentTable()}>
              <Form.Label>{translate("Customer(s)")}</Form.Label>
              <CustomMultiSelect
                options={AllCustomer?.results}
                displayValue="customer_name"
                selectedValues={selectedCustomer}
                onSelect={(data) => setSelectedCustomer(data)}
                onRemove={(data) => setSelectedCustomer(data)}
                onIt={true}
              />
            </Col>
          )}
          {
            <Col lg={12} style={getLanguageBasedAlignmentTable()}>
              <Form.Label>{translate("City")}</Form.Label>
              <CustomMultiSelect
                options={Cities}
                displayValue="name"
                selectedValues={selectedCity}
                onSelect={(data) => setSelectedCity(data)}
                onRemove={(data) => setSelectedCity(data)}
                onIt={true}
              />
            </Col>
          }
          {
            <Col lg={12} style={getLanguageBasedAlignmentTable()}>
              <Form.Label>{translate("Zone")}</Form.Label>
              <CustomMultiSelect
                options={Zones}
                displayValue="name"
                selectedValues={selectedZone}
                onSelect={(data) => setSelectedZone(data)}
                onRemove={(data) => setSelectedZone(data)}
                onIt={true}
              />
            </Col>
          }
          {
            <Col lg={12} style={getLanguageBasedAlignmentTable()}>
              <Form.Label>{translate("Region")}</Form.Label>
              <CustomMultiSelect
                options={Region}
                displayValue="name"
                selectedValues={selectedRegion}
                onSelect={(data) => setSelectedRegion(data)}
                onRemove={(data) => setSelectedRegion(data)}
                onIt={true}
              />
            </Col>
          }
          {
            <Col lg={12} style={getLanguageBasedAlignmentTable()}>
              <Form.Label>{translate("Site")}</Form.Label>
              <CustomMultiSelect
                options={Sites}
                displayValue="name"
                selectedValues={selectedSiteId}
                onSelect={(data) => setSelectedSiteId(data)}
                onRemove={(data) => setSelectedSiteId(data)}
              />
            </Col>
          }
          <Col lg={12} style={getLanguageBasedAlignmentTable()} className="">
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
        <div className="model-footer-left" style={localStorage.getItem('language') === 'he' ? { gap: '10px' } : { width: '100%', justifyContent: 'end', gap: '10px' }}>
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
