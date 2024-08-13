import React, { useEffect, useState } from "react";
import {
  Col,
  Row,
  Form,
  Button,
  Nav,
  Modal,
} from "react-bootstrap";
import {
  getLocationByCustomer,
  getLocationTypesListByCustomer,
  saveLocation,
} from "../../Redux/Action/locationAction.js";
import { CheckIsItAccessible } from "../../Helper.js";
import "bootstrap/dist/css/bootstrap.min.css";
import GoogleCustomMap from "../../Components/Map/GoogleCustomMap.js";
import GoogleSearchBox from "../../Components/Map/GoogleSearchBox.js";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import "react-toastify/dist/ReactToastify.css";
import locationicon from "../../assets/images/locationicon.svg";
import "../../Css/LocationTable.css";
import { useDispatch, useSelector } from "react-redux";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect.js";
import { validateLocationDetails } from "../../helpers/Validation.js";
import { allSiteByCustomer, getSiteTypesList, getSiteTypesListByCustomer, saveSite } from "@/Redux/Action/siteAction.js";
import { allZoneByCustomer } from "@/Redux/Action/zoneAction.js";
import { getAllCitiesByCustomer } from "@/Redux/Action/cityAction.js";
import Cities from "../Cities/index.js";
import { useTranslation } from "react-i18next";


function AddLocationModel(props) {
  const dispatch = useDispatch();

  const { allLocationType } = useSelector((state) => state.locationReducer);
  const { allCustomerNamesList } = useSelector((state) => state.userReducer);
  const { Zones, allZone } = useSelector((state) => state.zoneReducer);
  const { Cities, allCity } = useSelector((state) => state.cityReducer);

  const [name, setName] = useState("");
  const [locationType, setLocationType] = useState("");
  const [description, setDescription] = useState("");
  const [address, setAddress] = useState("");
  const [geofenceRadius, setGeofenceRadius] = useState(500);
  const [coords, setCoords] = useState({});
  const [customerGroups, setCustomerGroups] = useState([]);
  const [locationTypeData, setLocationTypeData] = useState([]);
  const [cities, setCities] = useState([]);
  const [zones, setZones] = useState([]);
  const {t:translate} = useTranslation()


  const resetForm = () => {
    setName("");
    setLocationType("");
    setDescription("");
    setGeofenceRadius(500);
    setCoords({});
    setCustomerGroups([]);
    setCities([])

  }

  const handleAssignCustomer = (selectedCustomerList = []) => {
    setCustomerGroups(selectedCustomerList);

    const customerIds = selectedCustomerList.map((selectedCustomerDetails) => selectedCustomerDetails.id);
    console.log('customerIds', customerIds, selectedCustomerList)
    if (customerIds.length > 0 && CheckIsItAccessible("assignCustomer", "customer")) {
      dispatch(getSiteTypesListByCustomer(customerIds.join(",")));
      setLocationTypeData(allLocationType?.results);
    }
  }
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


  const showPosition = (position) => {
    setCoords({
      lat: position.coords.latitude,
      lng: position.coords.longitude,
    });
  };

  function requestLocation() {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(showPosition);
    }
  }

  const generateLocationDetailsJson = (locationDetailsProps = {}) => {
    const { name, description, address, coords = {}, geofenceRadius, locationType, customerIds } = locationDetailsProps;
    const { lat, lng } = coords;

    return {
      name: name,
      description,
      address,
      latitude: lat,
      longitude: lng,
      geofence_radius: geofenceRadius,
      type: locationType,
      customers: customerIds,
    }
  };

  const generateSiteDetailsJson = (locationDetailsProps = {}) => {
    const { name, description, locationType, customerIds, cities, zones } = locationDetailsProps;
    const { lat, lng } = coords;

    return {
      name: name,
      description,
      type: locationType,
      customers: customerIds,
      cities, zones,
    }
  };

  function createLocation() {
    const isValidLocationDetails = validateLocationDetails({ name, address, locationType });
    if (isValidLocationDetails) {
      let customerIds = customerGroups.map((data) => data.id);
      const locationDetailsJson = generateSiteDetailsJson({ name, description, address, locationType, customerIds });
      dispatch(saveSite(locationDetailsJson))
      resetForm()
    }
  }

  useEffect(() => {
    if (customerGroups && customerGroups.length) {
      const customerIds = customerGroups.map((customer) => customer.id);
      dispatch(allZoneByCustomer(customerIds));
      // dispatch(allRegionByCustomer(customerIds));
      dispatch(getAllCitiesByCustomer(customerIds));
    }
  }, [customerGroups]);

  return (
    <Modal
      className="new-wastemgmt-model"
      show={props.visibility}
      onHide={props.onHide}
      dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}

    >
      <Modal.Header closeButton>
        <Modal.Title>{translate("Add Site")}</Modal.Title>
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
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </Form.Group>
            </Col>
            <Col lg={12}>
              <Form.Group className=" ">
                <Form.Label>
                  {" "}
                  {translate("Site_Type")}{" "}
                  <span className="require-star">*</span>
                </Form.Label>
                <Form.Select
                  aria-label="Default select example"
                  value={locationType}
                  onChange={(e) => setLocationType(e.target.value)}
                >
                  <option>{translate("Select_Type")}</option>
                  {locationTypeData.map((data, index) => {
                    return (
                      <option key={index} value={data.id}>
                        {data.name}
                      </option>
                    );
                  })}
                </Form.Select>
              </Form.Group>
              {CheckIsItAccessible("add", "sitetype") && (
                <Form.Text className="text-muted my-2 d-block">
                  <Nav.Link onClick={props.createNewType}>
                    + {translate("Create New Type")}
                  </Nav.Link>
                </Form.Text>
              )}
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
            <Col lg={12} className="my-3">
              <Form.Label>{translate("City")}</Form.Label>
              <CustomMultiSelect
                singleSelect
                options={customerGroups.length === 0 ? Cities : allCity}
                displayValue={"name"}
                selectedValues={cities}
                onSelect={(data) => handleAssignCities(data)}
                onRemove={(data) => handleAssignCities(data)}
              />
            </Col>
            <Col lg={12} className="my-3">
              <Form.Label>{translate("Zone")}</Form.Label>
              <CustomMultiSelect
                singleSelect
                options={customerGroups.length === 0 ? Zones : allZone}
                displayValue={"name"}
                selectedValues={zones}
                onSelect={(data) => handleAssignZones(data)}
                onRemove={(data) => handleAssignZones(data)}
              />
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
          <Button
            className="btn-outline"
            variant=""
            onClick={() => {
              createLocation();
              props?.setAddLocationBtnType("save&add");
            }}
          >
            {translate("Save_&_Add_Another")}
          </Button>
          <Button
            className="btn-fill"
            variant=""
            onClick={() => {
              createLocation();
              props?.setAddLocationBtnType("add");
            }}
          >
            {translate("Save_Place")}
          </Button>
        </div>
      </Modal.Footer>
    </Modal>
  );
}

export default AddLocationModel;