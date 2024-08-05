import { CheckIsItAccessible } from "@/Helper.js";
import { getAllCitiesByCustomer } from "@/Redux/Action/cityAction.js";
import {
  getSingleSite,
  getSiteTypesList,
  getSiteTypesListByCustomer,
  saveSite,
  updateSingleSite,
} from "@/Redux/Action/siteAction.js";
import { SUCCESS_ADD_SITE } from "@/Redux/Action/types.js";
import { allZoneByCustomer } from "@/Redux/Action/zoneAction.js";
import "bootstrap/dist/css/bootstrap.min.css";
import { useEffect, useState } from "react";
import { Button, Col, Form, Modal, Row } from "react-bootstrap";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import { useDispatch, useSelector } from "react-redux";
import "react-toastify/dist/ReactToastify.css";
import CustomMultiSelect from "@/Components/CustomMultiSelect/CustomMultiSelect.js";
import "@/Css/LocationTable.css";
import {
  getLocationTypesList,
  saveLocation,
} from "@/Redux/Action/locationAction.js";
import { validateLocationDetails } from "@/helpers/Validation.js";
import { translate } from "@/helpers/common.js";
import {
  getRegionList,
  allRegionByCustomer,
} from "@/Redux/Action/regionAction";
import { isEmpty } from "lodash";

function AddLocation(props) {
  const { siteDetails } = props;
  console.log("siteDetails", siteDetails);
  const dispatch = useDispatch();

  const { allSiteType, SuccessAddSite,singleSite } = useSelector(
    (state) => state.siteReducer
  );
  const { allRegion } = useSelector((state) => state.regionReducer);
  const { allCustomerNamesList } = useSelector((state) => state.userReducer);
  const { Zones, allZone } = useSelector((state) => state.zoneReducer);
  const { Cities, allCity } = useSelector((state) => state.cityReducer);
  const { Locations, allLocationByCustomer } = useSelector(
    state => state.locationReducer
  )
  console.log("Cities, allCity", Cities, allCity);
  console.log("Zones, allZone", Zones, allZone);

  const [name, setName] = useState("");
  const [locationType, setLocationType] = useState("");
  const [description, setDescription] = useState("");
  const [customerGroups, setCustomerGroups] = useState([]);
  const [cities, setCities] = useState([]);
  const [zones, setZones] = useState([]);
  const [region, setRegion] = useState([]);
  const [entrance_point, setEntrance_point] = useState([])
  const [exit_point, setExit_point] = useState([])
  const resetForm = () => {
    setName("");
    setLocationType("");
    setDescription("");
    setCities([]);
    setZones([]);
    setCustomerGroups([]);
  };
  useEffect(() => {
    if (siteDetails && !isEmpty(siteDetails)) {
      dispatch(getSingleSite(siteDetails?.id));
    } 
  }, [siteDetails]);
  useEffect(() => {
    if (singleSite && !isEmpty(singleSite)) {
      console.log('singleSite',singleSite)
      setCustomerGroups(singleSite?.customer ?? []);
      setName(singleSite?.name);
      setLocationType(singleSite?.type?.id || "");
      setDescription(singleSite?.description);
      setCities(singleSite?.link_city ? singleSite?.link_city : []);
      setZones(singleSite?.link_zone ? singleSite?.link_zone : []);
      setRegion(singleSite?.link_region ? [singleSite?.link_region] : []);

      setExit_point([singleSite?.exit_point] ?? []);
      setEntrance_point([singleSite?.entrance_point] ?? []);
      const customerIds =
        singleSite?.customer && singleSite?.customer.map((el) => el?.id);
console.log('customerIds',customerIds)
    
    } 
  }, [singleSite]);

  useEffect(() => {
    if (SuccessAddSite.status === 201) {
      resetForm();
      dispatch({ type: SUCCESS_ADD_SITE, payload: {} });
    }
  }, [SuccessAddSite]);

  useEffect(() => {
    dispatch(getSiteTypesList());
    dispatch(getRegionList());
  }, []);

  const handleAssignCustomer = (selectedCustomerList = []) => {
    setCustomerGroups(selectedCustomerList);
    const customerIds = selectedCustomerList.map((el) => el?.id);

    if (
      customerIds.length > 0 &&
      CheckIsItAccessible("assignCustomer", "customer")
    ) {
      dispatch(getSiteTypesListByCustomer(customerIds));
      dispatch(allZoneByCustomer(customerIds));
      // dispatch(allRegionByCustomer(customerIds));
      dispatch(getAllCitiesByCustomer(customerIds));
      dispatch(allRegionByCustomer(customerIds));
    }
  };

  const handleAssignCities = (selectedTypeList = []) => {
    setCities(selectedTypeList);

    const cityIds = selectedTypeList.map(
      (selectedCityDetails) => selectedCityDetails.id
    );
  };
  const handleAssignZones = (selectedZoneList = []) => {
    setZones(selectedZoneList);

    const ZoneIds = selectedZoneList.map(
      (selectedZoneDetails) => selectedZoneDetails.id
    );
  };
  const handleAssignRegion = (selectedZoneList = []) => {
    setRegion(selectedZoneList);

    const ZoneIds = selectedZoneList.map(
      (selectedZoneDetails) => selectedZoneDetails.id
    );
  };

  const generateSiteDetailsJson = (locationDetailsProps = {}) => {
    const {
      name,
      description,
      locationType,
      customerIds,
      cities,
      zones,
      region,
    } = locationDetailsProps;

    return {
      name: name,
      description,
      type: locationType,
      customers: customerIds,
      cities,
      zones,
      region,
    };
  };
  function createLocation() {
    const isValidLocationDetails = validateLocationDetails({
      name,
      locationType,
    });

    if (isValidLocationDetails) {
      let customerIds = customerGroups.map((data) => data.id);
      const locationDetailsJson = generateSiteDetailsJson({
        name,
        description,
        locationType,
        customerIds,
        cities: cities.map((el) => el?.id),
        zones: zones.map((el) => el?.id),
        region: region.map((el) => el?.id)[0],
      });
      dispatch(updateSingleSite(siteDetails?.id, locationDetailsJson));
    }
  }

  const handleAssignEntrancePoint = (selectedZoneList = []) => {
    setEntrance_point(selectedZoneList)
  }

  const handleAssignExitPoint = (selectedZoneList = []) => {
    setExit_point(selectedZoneList)
  }

  return (
    <Modal
      className="new-wastemgmt-model"
      show={props.visibility}
      onHide={props.onHide}
      dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}

    >
      <Modal.Header closeButton>
        <Modal.Title>{translate("View_Site")}</Modal.Title>
      </Modal.Header>
      <Modal.Body dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}>
        <Form>
          <Row>
            <Col lg={12}>
              <Form.Group className="mb-3">
                <Form.Label>
                  {translate("Name")}
                  <span className="require-star">*</span>
                </Form.Label>
                <Form.Control
                  type="name"
                  placeholder={translate("Name_Here")}
                  // placeholder="Name_Here"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </Form.Group>
            </Col>
            {CheckIsItAccessible("assignCustomer", "customer") && (
              <Col lg={12} className="my-3">
                <Form.Label>{translate("Assign_Customer(s)")}</Form.Label>
                <CustomMultiSelect
                  options={allCustomerNamesList}
                  displayValue={"customer_name"}
                  selectedValues={customerGroups}
                  onSelect={(data) => handleAssignCustomer(data)}
                  onRemove={(data) => handleAssignCustomer(data)}
                />
              </Col>
            )}

            <Col lg={12}>
              <Form.Group className=" ">
                <Form.Label>
                  {" "}
                  {translate("Site_Type")}
                  <span className="require-star">*</span>
                </Form.Label>
                <Form.Select
                  aria-label="Default select example"
                  value={locationType}
                  onChange={(e) => setLocationType(e.target.value)}
                >
                  <option>{translate("Select_Type")}</option>
                  {allSiteType?.results?.map((data, index) => {
                    return (
                      <option key={index} value={data.id}>
                        {data.name}
                      </option>
                    );
                  })}
                </Form.Select>
              </Form.Group>
              {/* {CheckIsItAccessible("add", "sitetype") && (
                <Form.Text className="text-muted my-2 d-block">
                  <Nav.Link onClick={() => props.createNewType("ADD_LOCATION")}>
                    {translate("+_Create_New_Type")}
                  </Nav.Link>
                </Form.Text>
              )} */}
            </Col>
            <Col lg={12} className="my-3">
              <Form.Label>{translate("Link City")}</Form.Label>
              {console.log("customerGroups", customerGroups, Cities, allCity)}
              <CustomMultiSelect
                singleSelect
                options={
                  customerGroups.length === 0 ? Cities : allCity?.results
                }
                displayValue={"name"}
                selectedValues={cities}
                onSelect={(data) => handleAssignCities(data)}
                onRemove={(data) => handleAssignCities(data)}
              />
            </Col>
            <Col lg={12} className="my-3">
              <Form.Label>{translate("Link Zone")}</Form.Label>
              <CustomMultiSelect
                singleSelect
                options={customerGroups.length === 0 ? Zones : allZone?.results}
                displayValue={"name"}
                selectedValues={zones}
                onSelect={(data) => handleAssignZones(data)}
                onRemove={(data) => handleAssignZones(data)}
              />
            </Col>
            {console.log("allRegion", allRegion)}
            <Col lg={12} className="my-3">
              <Form.Label>{translate("Link Region")}</Form.Label>
              <CustomMultiSelect
                singleSelect
                options={
                  customerGroups.length === 0
                    ? allRegion?.results
                    : allRegion?.results
                }
                displayValue={"name"}
                selectedValues={region}
                onSelect={(data) => handleAssignRegion(data)}
                onRemove={(data) => handleAssignRegion(data)}
              />
            </Col>
            <Col lg={12} className='my-3'>
              <Form.Label>
                {translate('Entrance Point')}
                <span className='require-star'>*</span>
              </Form.Label>
              <CustomMultiSelect
                singleSelect
                options={
                  customerGroups.length !== 0
                    ? allLocationByCustomer
                    : Locations
                }
                displayValue={'name'}
                selectedValues={entrance_point}
                onSelect={data => handleAssignEntrancePoint(data)}
                onRemove={data => handleAssignEntrancePoint(data)}
              />
            </Col>
            <Col lg={12} className='my-3'>
              <Form.Label>
                {translate('Exit Point')}
                <span className='require-star'>*</span>
              </Form.Label>
              <CustomMultiSelect
                singleSelect
                options={
                  customerGroups.length !== 0
                    ? allLocationByCustomer
                    : Locations
                }
                displayValue={'name'}
                selectedValues={exit_point}
                onSelect={data => handleAssignExitPoint(data)}
                onRemove={data => handleAssignExitPoint(data)}
              />
            </Col>
    

            <Col lg={12}>
              <Form.Group className="mb-3">
                <Form.Label>{translate("Description")} </Form.Label>
                <FloatingLabel controlId="floatingTextarea2">
                  <Form.Control
                    as="textarea"
                    placeholder={translate("Short_Description_Here_(50_words)")}
                    style={{ height: "150px" }}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </FloatingLabel>
              </Form.Group>
            </Col>
          </Row>
        </Form>
      </Modal.Body>
      <Modal.Footer dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}>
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
                props.onDelete(siteDetails);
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

export default AddLocation;
