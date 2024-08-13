import CustomMultiSelect from "@/Components/CustomMultiSelect/CustomMultiSelect.js";
import "@/Css/LocationTable.css";
import { CheckIsItAccessible, containsForbiddenSymbols } from "@/Helper.js";
import {
  getAllCitiesByCustomer,
  getCityLinked,
} from "@/Redux/Action/cityAction.js";
import { getLocationByCustomer } from "@/Redux/Action/locationAction";
import {
  getRegionLinked,
  getRegionTypesList,
  getRegionTypesListByCustomer,
  saveRegion,
} from "@/Redux/Action/regionAction";
import { getSiteLinked } from "@/Redux/Action/siteAction";
import { SUCCESS_ADD_REGION } from "@/Redux/Action/types.js";
import { allZoneByCustomer, getLinkedZone } from "@/Redux/Action/zoneAction.js";
import useCityList from "@/hooks/useCityPlaces";
import useZonePlaces from "@/hooks/useZonePlaces";
import "bootstrap/dist/css/bootstrap.min.css";
import { useEffect, useMemo, useState } from "react";
import { Button, Col, Form, Modal, Row } from "react-bootstrap";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function AddLocation(props) {
  const dispatch = useDispatch();

  const { allRegionType, SuccessAddRegion, getAllRegionTypeResponse } =
    useSelector((state) => state.regionReducer);
  const { allCustomerNamesList } = useSelector((state) => state.userReducer);
  const { Zones, allZone } = useSelector((state) => state.zoneReducer);
  const { Cities, allCity } = useSelector((state) => state.cityReducer);
  const { Locations, allLocationByCustomer } = useSelector(
    (state) => state.locationReducer
  );
  const authState = useSelector((state) => state.authReducer);

  console.log("Cities, allCity", Cities, allCity);
  console.log("Zones, allZone", Zones, allZone);

  const [name, setName] = useState("");
  const [locationType, setLocationType] = useState("");
  const [description, setDescription] = useState("");
  const [customerGroups, setCustomerGroups] = useState([]);
  const [cities, setCities] = useState([]);
  const [zones, setZones] = useState([]);

  const [entrance_point, setEntrance_point] = useState([]);
  const [exit_point, setExit_point] = useState([]);
  const memoizedZone = useMemo(() => zones || [], [zones]);
  const memoizedCustomer = useMemo(
    () => customerGroups || [],
    [customerGroups]
  );
  const {t:translate} = useTranslation()

  const { linkedCity } = useSelector((state) => state.cityReducer);
  useEffect(() => {
    if (!!zones.length) {
      dispatch(
        getCityLinked({
          zoneIds: zones ? zones.map((d) => d?.id) : [],
          siteIds: [],
          regionIds: [],
          customerIds: customerGroups ? customerGroups.map((d) => d?.id) : [],
        })
      );
    }
  }, [dispatch, zones, customerGroups]);

  const { linkedZone } = useSelector((state) => state.zoneReducer);
  useEffect(() => {
    if (!!cities.length) {
      dispatch(
        getLinkedZone({
          cityIds: cities ? cities.map((d) => d?.id) : [],
          regionIds: [],
          siteIds: [],
          customerIds: customerGroups ? customerGroups.map((d) => d?.id) : [],
        })
      );
    }
  }, [dispatch, cities, customerGroups]);

  const resetForm = () => {
    setName("");
    setLocationType("");
    setDescription("");
    setCities([]);
    setZones([]);
    setCustomerGroups([]);
  };

  useEffect(() => {
    if (SuccessAddRegion.status === 201) {
      resetForm();
      dispatch({ type: SUCCESS_ADD_REGION, payload: {} });
    }
  }, [SuccessAddRegion]);

  useEffect(() => {
    dispatch(getRegionTypesList());
  }, []);

  const handleAssignCustomer = (selectedCustomerList = []) => {
    setCustomerGroups(selectedCustomerList);
    setZones([]);
    setCities([]);
    setLocationType([]);
    setEntrance_point([]);
    setExit_point([]);
    const customerIds = selectedCustomerList.map((el) => el?.id);

    if (
      customerIds.length > 0 &&
      CheckIsItAccessible("assignCustomer", "customer")
    ) {
      // dispatch(getSiteTypesListByCustomer(customerIds));
      dispatch(allZoneByCustomer(customerIds));
      dispatch(getRegionTypesListByCustomer(customerIds));
      dispatch(getAllCitiesByCustomer(customerIds));
      dispatch(getLocationByCustomer(customerIds));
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

  const handleAssignEntrancePoint = (selectedZoneList = []) => {
    setEntrance_point(selectedZoneList);
  };

  const handleAssignExitPoint = (selectedZoneList = []) => {
    setExit_point(selectedZoneList);
  };

  const generateSiteDetailsJson = (locationDetailsProps = {}) => {
    const { name, description, locationType, customerIds, cities, zones } =
      locationDetailsProps;

    return {
      name: name,
      description,
      type: locationType,
      customer: customerIds,
      link_city: cities,
      link_zone: zones,
      entrance_point: entrance_point[0]?.id ?? null,
      exit_point: exit_point[0]?.id ?? null,
    };
  };
  const validateLocationDetails = (locationDetailsProps = {}) => {
    const { locationName, address, locationType, customerGroups } =
      locationDetailsProps;

    if (locationName === "") {
      toast.error("Please enter name");
      return false;
    }
    if (locationType === "") {
      toast.error("Please select region type");
      return false;
    }
    if (address === "") {
      toast.error("Please enter address");
      return false;
    }

    if (
      CheckIsItAccessible("assignCustomer", "customer") &&
      customerGroups.length === 0
    ) {
      toast.error("Please select customer");
      return false;
    }

    return true;
  };
  function createLocation() {
    const isValidLocationDetails = validateLocationDetails({
      name,
      locationType,
      cities,
      entrance_point: entrance_point,
      exit_point: exit_point,
      customerGroups,
    });

    if (isValidLocationDetails) {
      let customerIds = customerGroups.map((data) => data.id);
      const locationDetailsJson = generateSiteDetailsJson({
        name,
        description,
        locationType,
        customerIds:  authState?.userProfile?.view_by_customer_id  ?  [...customerIds,authState?.userProfile?.view_by_customer_id ] :customerIds,

        cities: cities ? cities.map((d) => d?.id) : null,
        zones: zones ? zones.map((d) => d?.id) : null,
        entrance_point: entrance_point,
        exit_point: exit_point,
      });
      dispatch(saveRegion(locationDetailsJson));
    }
  }

  return (
    <Modal
      className="new-wastemgmt-model"
      show={props.visibility}
      onHide={props.onHide}
      dir={localStorage.getItem("language") === "he" ? "rtl" : "ltr"}
    >
      <Modal.Header closeButton>
        <Modal.Title>{translate("Add_Region")}</Modal.Title>
      </Modal.Header>
      <Modal.Body
        dir={localStorage.getItem("language") === "he" ? "rtl" : "ltr"}
      >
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
                  onChange={(e) =>{
                    if (containsForbiddenSymbols(e.target.value)) {
                      toast.error(
                        translate(
                          "Forbidden symbol detected in name. Please remove it"
                        )
                      );
                    }
                    setName(e.target.value)}}
                />
              </Form.Group>
            </Col>
            {CheckIsItAccessible("assignCustomer", "customer") && (
              <Col lg={12} className="my-3">
                <Form.Label>
                  {translate("Assign_Customer(s)")}
                  <span className="require-star">*</span>
                </Form.Label>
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
                  {translate("Region Type")}
                  <span className="require-star">*</span>
                </Form.Label>
                <Form.Select
                  aria-label="Default select example"
                  value={locationType}
                  onChange={(e) => setLocationType(e.target.value)}
                >
                  <option>{translate("Select_Type")}</option>

                  {!!customerGroups.length
                    ? getAllRegionTypeResponse?.results?.map((data, index) => {
                        return (
                          <option key={index} value={data.id}>
                            {data.name}
                          </option>
                        );
                      })
                    : allRegionType?.results?.map((data, index) => {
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

              <CustomMultiSelect
                options={
                  zones.length !== 0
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
                options={
                  cities.length !== 0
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
              <Form.Label>{translate("Entrance Point")}</Form.Label>
              <CustomMultiSelect
                singleSelect
                options={
                  customerGroups.length !== 0
                    ? allLocationByCustomer
                    : Locations
                }
                displayValue={"name"}
                selectedValues={entrance_point}
                onSelect={(data) => handleAssignEntrancePoint(data)}
                onRemove={(data) => handleAssignEntrancePoint(data)}
              />
            </Col>
            <Col lg={12} className="my-3">
              <Form.Label>{translate("Exit Point")}</Form.Label>
              <CustomMultiSelect
                singleSelect
                options={
                  customerGroups.length !== 0
                    ? allLocationByCustomer
                    : Locations
                }
                displayValue={"name"}
                selectedValues={exit_point}
                onSelect={(data) => handleAssignExitPoint(data)}
                onRemove={(data) => handleAssignExitPoint(data)}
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

            {/* <Col lg={12}>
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
            </Col> */}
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
              if (containsForbiddenSymbols(name)) {
                toast.error(
                  translate(
                    "Forbidden symbol detected in name. Please remove it"
                  )
                );
                return;
              }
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

export default AddLocation;
