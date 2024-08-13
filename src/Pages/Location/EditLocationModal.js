import React, { useMemo, useState } from "react";
import moment from "moment";
import {
  Col,
  Row,
  Form,
  Button,
  Nav,
  Modal,
  FloatingLabel,
} from "react-bootstrap";
import autoLocation from "../../assets/images/autoLocation.svg";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect";
import { useEffect } from "react";
import GoogleCustomMap from "./../../Components/Map/GoogleCustomMap";
import { useDispatch, useSelector } from "react-redux";
import { getAllCustomerNamesList } from "../../Redux/Action/userAction";
import { CheckIsItAccessible, containsForbiddenSymbols } from "../../Helper";
import { getLocationTypesListByCustomer, getSingleLocation } from "../../Redux/Action/locationAction";
import GoogleSearchBox from "../../Components/Map/GoogleSearchBox";
import {
  getLanguageBasedAlignmentTable,
} from "../../helpers/common";
import { allRegionByCustomer, getRegionLinked } from "@/Redux/Action/regionAction";
import { allZoneByCustomer, getLinkedZone } from "@/Redux/Action/zoneAction";
import { getAllCitiesByCustomer, getCityLinked } from "@/Redux/Action/cityAction";
import { allSiteByCustomer, getSiteLinked } from "@/Redux/Action/siteAction";
import { toast } from "react-toastify";
import useCityList from "@/hooks/useCityPlaces";
import useZonePlaces from "@/hooks/useZonePlaces";
import useRegionPlaces from "@/hooks/useRegionPlaces";
import useSitePlaces from "@/hooks/useSitePlaces";
import { getAllVehicleByCustomer } from "@/Redux/Action/fleetAction";
import useVehiclePlaces from "@/hooks/useVehiclePlaces";
import { useTranslation } from "react-i18next";

function EditLocationModel(props) {
  const { locationDetails } = props;
  const dispatch = useDispatch();
  const { allLocationType ,singlelocationDetail} = useSelector((state) => state.locationReducer);
  const { allCustomerNamesList } = useSelector((state) => state.userReducer);
  const { Zones, allZone ,} = useSelector((state) => state.zoneReducer);
  const { Cities, allCity, } = useSelector((state) => state.cityReducer);
  const { Vehicles, allVehicle } = useSelector(
    (state) => state.fleetReducer
  );

  const { allRegion, Region, } = useSelector((state) => state.regionReducer);
  const { allSite, Sites } = useSelector((state) => state.siteReducer);
  const authState = useSelector((state) => state.authReducer);

  const [locationName, setLocationName] = useState("");
  const [locationType, setLocationType] = useState("");
  const [description, setDescription] = useState("");
  const [address, setAddress] = useState("");
  const [createdBy, setCreatedBy] = useState("");
  const [geofenceRadius, setGeofenceRadius] = useState(500);
  const [coords, setCoords] = useState({});
  const [customerIds, setCustomerIds] = useState([]);
  const [customerGroups, setCustomerGroups] = useState([]);
  const [cities, setCities] = useState([]);
  const [zones, setZones] = useState([]);
  const [region, setRegion] = useState([]);
  const [site, setSite] = useState([]);

  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");


  const [vehicleOptions, setVehicleOptions] = useState([]);
  const [selectedVehicles, setSelectedVehicle] = useState([]);

  const memoizedZone = useMemo(() => zones || [], [zones]);
  const memoizedSite = useMemo(() => site || [], [site]);
  const memoizedRegion = useMemo(() => region || [], [region]);
  const memoizedCustomer = useMemo(
    () => customerGroups || [],
    [customerGroups]
  );

  const { linkedCity } = useCityList(
    memoizedZone,
    memoizedSite,
    memoizedRegion,
    memoizedCustomer
  );
  const { linkedZone } = useZonePlaces(
    cities,
    memoizedSite,
    memoizedRegion,
    memoizedCustomer
  );
  const { linkedRegion } = useRegionPlaces(
    cities,
    memoizedSite,
    memoizedZone,
    memoizedCustomer
  );
  const { linkedSite } = useSitePlaces(
    cities,
    memoizedRegion,
    memoizedZone,
    memoizedCustomer
  );
  const { linkedVehicle } = useVehiclePlaces(
    cities,
    memoizedZone,
    memoizedSite,
    memoizedRegion,
    memoizedCustomer
  );

  const {t:translate} = useTranslation()


  const getAddressFromLatLng = (latitude, longitude) => {
    var geocoder = new window.google.maps.Geocoder();
    var latlng = new window.google.maps.LatLng(latitude, longitude);
    geocoder.geocode({ latLng: latlng }, function (results, status) {
      if (status === window.google.maps.GeocoderStatus.OK) {
        if (results[0]) {
          var formattedAddress = results[0].formatted_address;
          setAddress(formattedAddress);
        } else {
          console.log("No results found");
        }
      } else {
        console.log("Geocoder failed due to: " + status);
      }
    });
  };

  useEffect(() => {
    setVehicleOptions(
      cities.length !== 0 ||
      region.length !== 0 ||
      site.length !== 0 ||
      zones.length !== 0 
        ? linkedVehicle:
      !!customerGroups.length ? allVehicle?.results ?? [] : Vehicles
    );
  }, [Vehicles, customerGroups, allVehicle,cities,region,site,zones,linkedVehicle]);
              {console.log('vehicleOptions',vehicleOptions)}

  useEffect(() => {
    if (latitude && longitude) {
      getAddressFromLatLng(latitude, longitude);
      setCoords({
        lat: (latitude),
        lng: (longitude),
      });
    }
  }, [latitude, longitude]);

  useEffect(() => {
    if (customerIds?.length)
      dispatch(getLocationTypesListByCustomer(customerIds?.join(",")));
  }, [customerIds]);

  useEffect(() => {
    CheckIsItAccessible("assignCustomer", "customer") &&
      dispatch(getAllCustomerNamesList());
  }, []);

useEffect(() => {
 if(locationDetails){
  dispatch(getSingleLocation(locationDetails?.id))
 }
}, [locationDetails])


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
    setSelectedVehicle(
      singlelocationDetail?.vehicles ? singlelocationDetail?.vehicles : []
    );
  }
  }, [singlelocationDetail]);

  useEffect(() => {
    if (customerGroups && customerGroups.length) {
      
      const customerIds = customerGroups.map((customer) => customer.id);
      dispatch(allZoneByCustomer(customerIds));
      dispatch(getAllCitiesByCustomer(customerIds));
      dispatch(allRegionByCustomer(customerIds));
      dispatch(allSiteByCustomer(customerIds));
      dispatch(getAllVehicleByCustomer(customerIds));

    
    }
  }, [customerGroups]);


;


  const handleAssignCustomer = (selectedCustomerList = []) => {
    setCustomerGroups(selectedCustomerList);
    setZones([]);
    setCities([]);
    setSite([]);
    setSite([]);
   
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
  const handleAssignSite = (selectedZoneList = []) => {
    setSite(selectedZoneList);

    const ZoneIds = selectedZoneList.map(
      (selectedZoneDetails) => selectedZoneDetails.id
    );
  };

  const handleAddressCoords = (data) => {
    setAddress(data.address);
    setCoords({ lat: data.lat, lng: data.lng });
    setLatitude(data.lat)
    setLongitude(data.lng)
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

  const validateLocationDetails = (locationDetailsProps = {}) => {
    const {
      locationName,
      address,
      locationType,
      site,
      region,
      zones,
      city,
      latitude,
      longitude,
      customerIds,
    } = locationDetailsProps;

    if (locationName === "") {
      toast.error("Please enter name");
      return false;
    }
    if (locationType === "") {
      toast.error("Please select location type");
      return false;
    }
    if (!latitude) {
      toast.error("Please enter Latitude");
      return false;
    }
    if (!longitude) {
      toast.error("Please enter Longitude");
      return false;
    }
    if (address === "") {
      toast.error("Please enter address");
      return false;
    }

    if (latitude === "") {
      toast.error("Please enter address");
      return false;
    }
    if (
      city.length === 0 &&
      zones.length === 0 &&
      region.length === 0 &&
      site.length === 0
    ) {
      toast.error("Please select atleast one city or zone or region or site");
      return false;
    }
    if (
      CheckIsItAccessible("assignCustomer", "customer") &&
      customerIds.length === 0
    ) {
      toast.error("Please select customer");
      return false;
    }
    return true;
  };

  const saveLocation = () => {
    if (containsForbiddenSymbols(locationName)) {
      toast.error(
        translate(
          "Forbidden symbol detected in name. Please remove it"
        )
      );
      return;
    }
    const locationId = locationType?.id || locationType;

    const isValidLocationDetails = validateLocationDetails({
      locationName,
      address,
      locationType,
      site: site.map((el) => el?.id),
      region: region.map((el) => el?.id),
      zones: zones.map((el) => el?.id),
      city: cities.map((el) => el?.id),
      latitude,
      longitude,
      customerIds,
    });

    if (isValidLocationDetails) {
      props.onSave({
        locationName,
        description,
        address,
        coords,
        geofenceRadius,
        locationType: locationId,
        customerIds:  authState?.userProfile?.view_by_customer_id  ?  [...customerIds,authState?.userProfile?.view_by_customer_id ] :customerIds,
        
        city: cities ? cities[0]?.id : null,
        zone: zones ? zones[0]?.id : null,
        region: region ? region[0]?.id : null,
        site: site ? site[0]?.id : null,
        vehicles: !!selectedVehicles.length ? selectedVehicles.map(el => el?.id) : [],

      });
    }
  };

  return (
    <Modal
      show={props.visibility}
      className="new-wastemgmt-model"
      onHide={props.onHide}
      dir={localStorage.getItem("language") === "he" ? "rtl" : "ltr"}
    >
      <Modal.Header closeButton>
        <Modal.Title>
          {translate("Edit")} {locationDetails.name}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body
        dir={localStorage.getItem("language") === "he" ? "rtl" : "ltr"}
      >
        <Form>
          <Row>
            <Col lg={12}>
              <Form.Group className="mb-3">
                <Form.Label>
                  {" "}
                  {translate("Name")} <span className="require-star">*</span>{" "}
                </Form.Label>
                <Form.Control
                  type="name"
                  placeholder={translate("Name_Here")}
                  defaultValue={locationName}
                  value={locationName}
                  onChange={(e) => {
                    if (containsForbiddenSymbols(e.target.value)) {
                      toast.error(
                        translate(
                          "Forbidden symbol detected in name. Please remove it"
                        )
                      );
                    }
                    setLocationName(e.target.value)}}
                />
              </Form.Group>
            </Col>

            {CheckIsItAccessible("assignCustomer", "customer") && (
              <Col lg={12}>
                <Form.Group className="mb-3">
                  <Form.Label>
                    {translate("Assign_Customer(s)")}
                    <span className="require-star">*</span>
                  </Form.Label>
                  <CustomMultiSelect
                    options={allCustomerNamesList}
                    displayValue="customer_name"
                    selectedValues={customerGroups}
                    onSelect={(data) => handleAssignCustomer(data)}
                    onRemove={(data) => handleAssignCustomer(data)}
                  />
                </Form.Group>
              </Col>
            )}
            <Col lg={12} className="my-3">
              <Form.Label>{translate("Link City")}</Form.Label>
              {console.log("customerGroups", customerGroups, Cities, allCity)}
              <CustomMultiSelect
                singleSelect
                options={
                  zones.length !== 0 ||
                  site.length !== 0 ||
                  region.length !== 0
                    ? linkedCity?.results 
                  : customerGroups.length === 0
                  ? Cities
                  : allCity?.results
                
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
                options={
                  cities.length !== 0 ||
                  site.length !== 0 ||
                  region.length !== 0
                    ? linkedZone?.results
                  : customerGroups.length === 0
                  ? Zones
                  : allZone?.results
                }
                displayValue={"name"}
                selectedValues={zones}
                onSelect={(data) => handleAssignZones(data)}
                onRemove={(data) => handleAssignZones(data)}
              />
            </Col>
            <Col lg={12} className="my-3">
              <Form.Label>{translate("Link Region")}</Form.Label>
              <CustomMultiSelect
                singleSelect
                options={
                  cities.length !== 0 ||
                  site.length !== 0 ||
                  zones.length !== 0
                    ? linkedRegion?.results
                    : customerGroups.length === 0
                    ? Region
                    : allRegion?.results
                }
                displayValue={"name"}
                selectedValues={region}
                onSelect={(data) => handleAssignRegion(data)}
                onRemove={(data) => handleAssignRegion(data)}
              />
            </Col>
            <Col lg={12} className="my-3">
              <Form.Label>{translate("Link Site")}</Form.Label>
              <CustomMultiSelect
                singleSelect
                options={
                  cities.length !== 0 ||
                  region.length !== 0 ||
                  zones.length !== 0
                    ? linkedSite?.results
                  : customerGroups.length === 0
                  ? Sites
                  : allSite?.results
                }
                displayValue={"name"}
                selectedValues={site}
                onSelect={(data) => handleAssignSite(data)}
                onRemove={(data) => handleAssignSite(data)}
              />
            </Col>
            <Col lg={12} className="my-3">
            <Form.Group
                >
                  <Form.Label>{translate('Add Vehicles')}</Form.Label>
                  <CustomMultiSelect
                    options={vehicleOptions}
                    displayValue="vehicle_name"
                    selectedValues={selectedVehicles}
                    onSelect={setSelectedVehicle}
                    onRemove={setSelectedVehicle}
                    placeholder={translate('Select')}
                  />
                </Form.Group>

              </Col>

            <Col lg={12}>
              <Form.Group className=" ">
                <Form.Label>
                  {translate("Location_Type")}{" "}
                  <span className="require-star">*</span>
                </Form.Label>
                <Form.Select
                  aria-label="Default select example"
                  defaultValue={locationType?.id}
                  value={locationType?.id}
                  onChange={(e) => setLocationType(e.target.value)}
                >
                  <option>{translate("Select_Type")}</option>
                  {allLocationType?.results?.map(
                    (locationTypeDetails, index) => {
                      return (
                        <option
                          key={index}
                          value={locationTypeDetails.id}
                          selected={locationType?.id === locationTypeDetails.id}
                        >
                          {locationTypeDetails.name}{" "}
                        </option>
                      );
                    }
                  )}
                </Form.Select>
              </Form.Group>
              {CheckIsItAccessible("add", "locationtype") && (
                <Form.Text className="text-muted my-2 d-block">
                  <Nav.Link
                    onClick={() => {
                      props.createNewType("EDIT_LOCATION");
                    }}
                  >
                    {translate("+_Create_New_Type")}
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
                    placeholder="Short_Description_Here_(50_words)"
                    style={{ height: "150px" }}
                    defaultValue={description}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </FloatingLabel>
              </Form.Group>
            </Col>
            <Form.Label>
              {translate("GeoLocation")} <span className="require-star">*</span>
            </Form.Label>
            <Col lg={6}>
              <div className="mb-3" style={getLanguageBasedAlignmentTable()}>
                <input
                  placeholder={translate("Container Lat")}
                  name="latitude"
                  type="name"
                  id=""
                  className="form-control"
                  value={latitude}
                  onChange={(e) => {
                    setLatitude(e.target.value);
                    if (e.target.value === "" && longitude === "") {
                    }
                  }}
                />
              </div>
            </Col>
            <Col lg={6}>
              <div className="mb-3" style={getLanguageBasedAlignmentTable()}>
                <input
                  placeholder={translate("Container Lng")}
                  name="longitude"
                  type="name"
                  id=""
                  className="form-control"
                  value={longitude}
                  onChange={(e) => {
                    setLongitude(e.target.value);

                    if (e.target.value === "" && longitude === "") {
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
                <GoogleSearchBox
                  handleAddressCoords={handleAddressCoords}
                  address={address}
                  setAddress={setAddress}
                />
                <img
                  className="auto-location"
                  onClick={requestLocation}
                  src={autoLocation}
                  alt=""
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
              <div className="mb-3" style={getLanguageBasedAlignmentTable()}>
                <input
                  placeholder={translate("Geofence_radius")}
                  name="geofenceRadius"
                  type="number"
                  id=""
                  className="form-control"
                  min="0"
                  value={geofenceRadius}
                  onChange={(e) => {
                    const inputValue = parseInt(e.target.value, 10);
                    if (/^\d+$/.test(inputValue)) {
                      // Round off the number and set the state
                      setGeofenceRadius(Math.round(parseInt(inputValue, 10)));
                    } else {
                      // If the input is not a valid positive integer without a decimal point, you can handle it accordingly
                      // Here, I'm setting it to 0 as an example, but you can adjust this based on your requirements.
                      setGeofenceRadius(0);
                    }
                  }}
                />
              </div>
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
      <Modal.Footer
        dir={localStorage.getItem("language") === "he" ? "rtl" : "ltr"}
      >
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
              onClick={() => props.onDelete(locationDetails)}
            >
              {translate("Delete")}
            </Button>
          )}
          <Button className="btn-fill" variant="" onClick={saveLocation}>
            {translate("Save")}
          </Button>
        </div>
      </Modal.Footer>
    </Modal>
  );
}

export default EditLocationModel;
