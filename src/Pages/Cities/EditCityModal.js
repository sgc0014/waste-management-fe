import { Button, Col, Form, Modal, Row } from "react-bootstrap";
import CustomMultiSelect from "../../Components/CustomMultiSelect/CustomMultiSelect";
import { CheckIsItAccessible, containsForbiddenSymbols } from "../../Helper";
import GoogleCityPolygonMap from "../../Components/Map/GoogleCityPolygonMap";
import { useEffect, useState } from "react";
import mapicon from "../../assets/images/activity_zone.png";
import delete_icon from "../../assets/images/delete.svg";
import { validateCityDetails } from "../../helpers/Validation";
import { useDispatch, useSelector } from "react-redux";
import { updateCityDetails } from "../../Redux/Action/cityAction";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";

export const EditCityModal = ({
  visibility,
  onHide,
  ActionId,
  cityDetailsForEdit,
}) => {
  const {t:translate} = useTranslation()

  const dispatch = useDispatch();
  const [CityName, setCityName] = useState("");
  const [CityLocation, setCityLocation] = useState("");
  const [AutocompleteList, setAutocompleteList] = useState([]);
  const [selectedOption, setselectedOption] = useState({});
  const [PolygonCoordinates, setPolygonCoordinates] = useState([]);
  const [CustomerOptions, setCustomerOptions] = useState([]);
  const [CityCustomer, setCityCustomer] = useState([]);
  const { allCustomer } = useSelector((state) => state.userReducer);
  const authState = useSelector((state) => state.authReducer);

  useEffect(() => {
    setCityName(cityDetailsForEdit?.CityName);
    setCityLocation(cityDetailsForEdit?.CityLocation);
    setAutocompleteList(cityDetailsForEdit?.AutocompleteList);
    setselectedOption(cityDetailsForEdit?.selectedOption);
    setCityCustomer(cityDetailsForEdit?.CityCustomer);
  }, [cityDetailsForEdit]);

  useEffect(() => {
    let temp = [];
    allCustomer?.results?.forEach((data) => {
      temp.push({
        id: data.id,
        name: data.customer_name,
      });
    });
    setCustomerOptions(temp);
  }, [allCustomer]);

  const handleUpdateCity = () => {
    let tempCustomers = [];
    CityCustomer && CityCustomer?.map((data) => tempCustomers.push(data.id));
    const validateStatus = validateCityDetails({
      CityName,
      PolygonCoordinates,
      tempCustomers,
    });
     
    const cityData = {
      name: CityName,
      city_coordinates: selectedOption,
    };

    if (tempCustomers.length > 0) {
      cityData["customer"] = authState?.userProfile?.view_by_customer_id  ?  [...tempCustomers,authState?.userProfile?.view_by_customer_id ] :tempCustomers
      ;
    }
    if (containsForbiddenSymbols(CityName)) {
      toast.error(translate("Forbidden symbol detected in name. Please remove it"));
      return
    }
    validateStatus && dispatch(updateCityDetails(ActionId, cityData));
  };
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

  return (
    <Row>
      <Col lg={12}>
        <Modal
          className="new-wastemgmt-model"
          show={visibility}
          onHide={onHide}
          dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}

        >
          <Modal.Header closeButton>
            <Modal.Title>{translate("Edit_City")}</Modal.Title>
          </Modal.Header>
          <Modal.Body dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}>
            <Col lg={6}>
              <Form.Group className="mb-3" controlId="">
                <Form.Label>
                  {translate("City_Name")} <span className="require-star">*</span>{" "}
                </Form.Label>
                <Form.Control
                  type="name"
                  placeholder="Search City"
                onChange={(e) => {
                if (containsForbiddenSymbols(e.target.value)) {
                  toast.error(translate("Forbidden symbol detected. Please remove it"));
                }
                setCityName(e.target.value)}}
                  value={CityName}
                />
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
                {AutocompleteList.length > 0 ? (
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
                <div
                  className="new-zone-map citie-map"
                  style={{ height: "500px" }}
                >
                  <GoogleCityPolygonMap
                    option={selectedOption}
                    handleCordinateVal={(coords) =>
                      setPolygonCoordinates(coords)
                    }
                    id="4"
                  />
                  <div className="map-icon">
                    <img src={mapicon} className="" alt="MapIcon" />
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
                        displayValue="name"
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
              <Button
                className="btn-fill"
                variant=""
                onClick={handleUpdateCity}
              >
                {translate("Update_city")}
              </Button>
            </div>
          </Modal.Footer>
        </Modal>
      </Col>
    </Row>
  );
};
