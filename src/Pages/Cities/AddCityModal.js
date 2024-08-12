import { Button, Col, Form, Modal, Row } from "react-bootstrap";
import GoogleCityPolygonMap from "../../Components/Map/GoogleCityPolygonMap";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect";
import { CheckIsItAccessible, containsForbiddenSymbols } from "../../Helper";
import { useState } from "react";
import mapicon from "../../assets/images/activity_zone.png";
import delete_icon from "../../assets/images/delete.svg";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { addCity } from "../../Redux/Action/cityAction";
import { validateCityDetails } from "../../helpers/Validation";
import { useTranslation } from "react-i18next";

export const AddCityModal = ({ visibility, onHide }) => {
  const dispatch = useDispatch();
  const {t:translate} = useTranslation()

  const [CityName, setCityName] = useState("");
  const [CityLocation, setCityLocation] = useState("");
  const [AutocompleteList, setAutocompleteList] = useState([]);
  const [selectedOption, setselectedOption] = useState({});
  const [PolygonCoordinates, setPolygonCoordinates] = useState([]);
  const [CustomerOptions, setCustomerOptions] = useState([]);
  const [CityCustomer, setCityCustomer] = useState([]);
  const { allCustomerNamesList } = useSelector((state) => state.userReducer);
  const authState = useSelector((state) => state.authReducer);

  useEffect(() => {
    if (allCustomerNamesList?.length > 0) {
      setCustomerOptions(allCustomerNamesList);
    }
  }, [allCustomerNamesList]);

  const handleCityName = (event) => {
    const cityVal = event.target.value;
   
    setCityLocation(cityVal);
    if (cityVal !== "") {
      fetch(
        `https://nominatim.openstreetmap.org/search.php?q=${cityVal}&polygon_geojson=1&format=json`
      )
        .then((res) => res.json())
        .then((json) => {
          let filterGeoJsonType = json.filter(function (data) {
            return (
              data.geojson.type === "MultiPolygon" ||
              data.geojson.type === "Polygon"
            );
          });
          setAutocompleteList(filterGeoJsonType);
        });
    }
  };
  const addMarkerToMap = (data) => {
    setCityLocation(data?.display_name);
    setAutocompleteList([]);
    // setCityCoords(coords);
    setselectedOption(data);
  };

  const handleSaveCity = () => {
    let tempCustomers = [];
    CityCustomer && CityCustomer?.map((data) => tempCustomers.push(data.id));
    const validateStatus = validateCityDetails({
      CityName,
      PolygonCoordinates,
      tempCustomers,
    });
    if (containsForbiddenSymbols(CityName)) {
      toast.error(translate("Forbidden symbol detected in name. Please remove it"));
      return
    }
    const cityData = {
      name: CityName,
      city_coordinates: selectedOption,
      customer:  authState?.userProfile?.view_by_customer_id  ?  [...tempCustomers,authState?.userProfile?.view_by_customer_id ] :tempCustomers,
    };
    validateStatus && dispatch(addCity(cityData));
  };
  return (
    <Modal
      dir={localStorage.getItem("language") === "he" ? "rtl" : "ltr"}
      className="new-wastemgmt-model"
      show={visibility}
      onHide={onHide}
    >
      <Modal.Header closeButton>
        <Modal.Title>{translate("Add_New_City")}</Modal.Title>
      </Modal.Header>
      <Modal.Body
        dir={localStorage.getItem("language") === "he" ? "rtl" : "ltr"}
      >
        <Col lg={6}>
          <Form.Group className="mb-3" controlId="">
            <Form.Label>
              {translate("City_Name")} <span className="require-star">*</span>{" "}
            </Form.Label>
            <Form.Control
              type="name"
              placeholder={translate("Search_City")}
              onChange={(e) => {
                if (containsForbiddenSymbols(e.target.value)) {
                  toast.error(translate("Forbidden symbol detected. Please remove it"));
                }
                setCityName(e.target.value)}}
              value={CityName}
            />
            {/* <img src={mapImage} alt="" className="mt-4" /> */}
          </Form.Group>
        </Col>
        <Col lg={12}>
          <Form.Group className="mb-3" controlId="">
            <Form.Label>
              {translate("Location")} <span className="require-star">*</span>{" "}
            </Form.Label>
            <Form.Control
              type="name"
              placeholder={translate("Search_location")}
              onChange={(e) => handleCityName(e)}
              value={CityLocation}
            />
            {AutocompleteList.length > 0 &&
            selectedOption?.display_name !== CityLocation ? (
              <div className="dropdowndiv">
                <ul className="dropdowndivul">
                  {AutocompleteList.map((todo) => {
                    return (
                      <li onClick={() => addMarkerToMap(todo)}>
                        {todo.display_name}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ) : (
              ""
            )}
          </Form.Group>
        </Col>
        <Row>
          <Col lg={12}>
            <div className="new-zone-map citie-map" style={{ height: "500px" }}>
              {/* <EditPolygonGoogleMap
                              // onClick={}
                              // onChange={}
                              editMode={false}
                              coordinates={PolygonCoordinates}
                              edit
                            /> */}
              <GoogleCityPolygonMap
                option={selectedOption}
                handleCordinateVal={(coords) => setPolygonCoordinates(coords)}
              />
              {/* <MapboxMap onChange={handleCoordinates} /> */}
              <div className="map-icon">
                <img src={mapicon} alt="MapIcon" />
                <img src={delete_icon} alt="DeleteIcon" />
              </div>
            </div>
          </Col>
        </Row>
        <Row style={{ marginTop: "15px" }}>
          {CheckIsItAccessible("assignCustomer", "customer") && (
            <>
              <Col lg={12}>
                <Form.Group className="mb-3" controlId="">
                  <Form.Label>
                    {translate("Assign_to_Customer")}{" "}
                    <span className="require-star">*</span>{" "}
                  </Form.Label>
                  <CustomMultiSelect
                    options={CustomerOptions}
                    displayValue="customer_name"
                    selectedValues={CityCustomer}
                    onSelect={(data) => setCityCustomer(data)}
                    onRemove={(data) => setCityCustomer(data)}
                  />
                </Form.Group>
              </Col>
            </>
          )}
        </Row>
      </Modal.Body>
      <Modal.Footer className="modelfooter">
        <div className="model-footer-left"></div>

        <div className="model-footer-right">
          <Button className="btn-null" variant="" onClick={onHide}>
            {translate("Cancel")}
          </Button>
          <Button className="btn-fill" variant="" onClick={handleSaveCity}>
            {translate("Create_new_city")}
          </Button>
        </div>
      </Modal.Footer>
    </Modal>
  );
};
