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
import { getLanguageBasedAlignmentTable, translate } from "../../helpers/common";
import CustomMultiSelect from "@/Components/CustomMultiSelect/CustomMultiSelect";
import { getSingleLocation } from "@/Redux/Action/locationAction";

function ViewLocationModel(props) {
  const { locationDetails } = props;
  const dispatch = useDispatch();

  const { singlelocationDetail } = useSelector((state) => state.locationReducer);
  const { allCustomerNamesList } = useSelector((state) => state.userReducer);
  const { Zones, allZone } = useSelector((state) => state.zoneReducer);
  const { Cities, allCity } = useSelector((state) => state.cityReducer);

  const { allRegion, Region } = useSelector((state) => state.regionReducer);
  const { allSite, Sites } = useSelector((state) => state.siteReducer);

  const [locationName, setLocationName] = useState("");
  const [locationType, setLocationType] = useState("");
  const [description, setDescription] = useState("");
  const [address, setAddress] = useState("");
  const [createdBy, setCreatedBy] = useState("");
  const [geofenceRadius, setGeofenceRadius] = useState(500);
  const [coords, setCoords] = useState({});
  const [customerIds, setCustomerIds] = useState([]);
  const [customerGroups, setCustomerGroups] = useState([]);
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [cities, setCities] = useState([]);
  const [zones, setZones] = useState([]);
  const [region, setRegion] = useState([]);
  const [site, setSite] = useState([]);


  useEffect(() => {
    CheckIsItAccessible("assignCustomer", "customer") && dispatch(getAllCustomerNamesList());
  }, []);
  const getAddressFromLatLng = (latitude, longitude) => {
    var geocoder = new window.google.maps.Geocoder();
    var latlng = new window.google.maps.LatLng(latitude, longitude);
    geocoder.geocode({ latLng: latlng }, function (results, status) {
      if (status === window.google.maps.GeocoderStatus.OK) {
        if (results[0]) {
          var formattedAddress = results[0].formatted_address;
          setAddress(formattedAddress);
        } else {
          console.log('No results found');
        }
      } else {
        console.log('Geocoder failed due to: ' + status);
      }
    });
  };
  useEffect(() => {
    if(locationDetails){
     dispatch(getSingleLocation(locationDetails?.id))
    }
   }, [locationDetails])
  useEffect(() => {
    if (latitude && longitude) {
      getAddressFromLatLng(latitude, longitude);
      setCoords({
        lat: parseFloat(latitude),
        lng: parseFloat(longitude)
      });
    }
  }, [latitude, longitude]);


     useEffect(() => {
       if(singlelocationDetail){
   
       const customer_ids = singlelocationDetail?.customer?.map((data) => data.id);
       setCustomerIds(customer_ids);
       setLocationName(singlelocationDetail?.name);
       setLocationType(singlelocationDetail?.type || "");
       setDescription(singlelocationDetail?.description);
       setAddress(singlelocationDetail?.address);
       setRegion(
         singlelocationDetail?.link_region ? [singlelocationDetail?.link_region] : []
       );
       setCities(singlelocationDetail?.link_city ? [singlelocationDetail?.link_city] : []);
       setZones(singlelocationDetail?.link_zone ? [singlelocationDetail?.link_zone] : []);
       setSite(singlelocationDetail?.link_site ? [singlelocationDetail?.link_site] : []);
       setCreatedBy(
         singlelocationDetail?.created_by?.username +
           " " +
           moment(singlelocationDetail?.createdAt).format("DD-MM-YYYY")
       );
       setGeofenceRadius(singlelocationDetail?.geofence_radius ?? 500);
       setCoords({
         lat: singlelocationDetail?.latitude,
         lng: singlelocationDetail?.longitude,
       });
       if (singlelocationDetail?.latitude != null) {
         const fixedLatitude = parseFloat(Number(singlelocationDetail.latitude).toFixed(6));
         setLatitude(fixedLatitude);
       }
       if (singlelocationDetail?.latitude != null) {
         const fixedLongitude = parseFloat(Number(singlelocationDetail.longitude).toFixed(6));
         setLongitude(fixedLongitude);
       }
       setCustomerGroups(
         singlelocationDetail?.customer ? singlelocationDetail?.customer : []
       );
    
     }
     }, [singlelocationDetail]);
   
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
  const handleAssignSite = (selectedZoneList = []) => {
    setSite(selectedZoneList);

    const ZoneIds = selectedZoneList.map(
      (selectedZoneDetails) => selectedZoneDetails.id
    );
  };

  return (
    <Modal
      show={props.visibility}
      className="new-wastemgmt-model"
      onHide={props.onHide}
      dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}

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
          {translate("+_Add_to_Group")}
        </Button>
      </Modal.Header>
      <Modal.Body dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}>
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
                  placeholder={translate("Name_Here")}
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
                  <Form.Label>{translate("Assign_Customer(s)")}</Form.Label>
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
    <Col lg={12} className="my-3">
              <Form.Label>{translate('Link City')}</Form.Label>
              {console.log('customerGroups', customerGroups, Cities, allCity)}
              <CustomMultiSelect
                singleSelect
                options={
                  customerGroups.length === 0 ? Cities : allCity?.results
                }
                displayValue={'name'}
                selectedValues={cities}
                onSelect={(data) => handleAssignCities(data)}
                onRemove={(data) => handleAssignCities(data)}
              />
            </Col>
            <Col lg={12} className="my-3">
              <Form.Label>{translate('Link Zone')}</Form.Label>
              <CustomMultiSelect
                singleSelect
                options={customerGroups.length === 0 ? Zones : allZone?.results}
                displayValue={'name'}
                selectedValues={zones}
                onSelect={(data) => handleAssignZones(data)}
                onRemove={(data) => handleAssignZones(data)}
              />
            </Col>
            <Col lg={12} className="my-3">
              <Form.Label>{translate('Link Region')}</Form.Label>
              <CustomMultiSelect
                singleSelect
                options={
                  customerGroups.length === 0 ? Region : allRegion?.results
                }
                displayValue={'name'}
                selectedValues={region}
                onSelect={(data) => handleAssignRegion(data)}
                onRemove={(data) => handleAssignRegion(data)}
              />
            </Col>
            <Col lg={12} className="my-3">
              <Form.Label>{translate('Link Site')}</Form.Label>
              <CustomMultiSelect
                singleSelect
                options={customerGroups.length === 0 ? Sites : allSite?.results}
                displayValue={'name'}
                selectedValues={site}
                onSelect={(data) => handleAssignSite(data)}
                onRemove={(data) => handleAssignSite(data)}
              />
            </Col>
            <Col lg={12}>
              <Form.Group className=" ">
                <Form.Label>
                  {translate("Location_Type")}{" "}
                  <span className="require-star">*</span>
                </Form.Label>
                <Form.Control
                  type="name"
                  placeholder="Location type"
                  value={locationType?.name}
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
                    placeholder="Short_Description_Here_(50_words)"
                    style={{ height: "150px" }}
                    defaultValue={description}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    readOnly={true}
                  />
                </FloatingLabel>
              </Form.Group>
            </Col>
            <Form.Label>
              {translate('GeoLocation')} <span className="require-star">*</span>
            </Form.Label>
            <Col lg={6}>
              <div className="mb-3" style={getLanguageBasedAlignmentTable()}>
                <input
                  placeholder={translate('Container Lat')}
                  name="latitude"
                  type="name"
                  id=""
                  className="form-control"
                  value={latitude}
                  onChange={(e) => {
                    setLatitude(e.target.value);
                    if (e.target.value === '' && longitude === '') {
                    }
                  }}
                />
              </div>
            </Col>
            <Col lg={6}>
              <div className="mb-3" style={getLanguageBasedAlignmentTable()}>
                <input
                  placeholder={translate('Container Lng')}
                  name="longitude"
                  type="name"
                  id=""
                  className="form-control"
                  value={longitude}
                  onChange={(e) => {
                    setLongitude(e.target.value);

                    if (e.target.value === '' && longitude === '') {
                      // setLocationBy("");
                    }
                  }}
                />
              </div>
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
              <Form.Label>{translate("Geofence_radius")} </Form.Label>
              <Form.Select
                defaultValue={geofenceRadius}
                value={geofenceRadius}
                onChange={(e) => setGeofenceRadius(parseInt(e.target.value))}
                disabled={true}
              >
                <option value={500}>{translate("500_meters")}</option>
                <option value={1000}>{translate("1000_meters")}</option>
                <option value={1500}>{translate("1500_meters")}</option>
              </Form.Select>
            </Col>
            <Col lg={6} className="my-3">
              <p className="model-text-details">
                {translate(
                  "The_geofence_radius_is_used_to_determine_the_location_entries_that_are_associated_to_this_place."
                )}
              </p>
            </Col>
            <Col lg={6}>
              <Form.Group className="mb-3">
                <Form.Label>{translate("Created_by")}</Form.Label>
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
