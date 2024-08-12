import CustomMultiSelect from "@/Components/CustomMultiSelect/CustomMultiSelect.js";
import "@/Css/LocationTable.css";
import { CheckIsItAccessible, containsForbiddenSymbols } from "@/Helper.js";
import { getAllCitiesByCustomer, getCityLinked } from "@/Redux/Action/cityAction.js";
import { getLocationByCustomer } from "@/Redux/Action/locationAction";
import {
  allRegionByCustomer,
  getRegionLinked,
  getRegionList,
} from "@/Redux/Action/regionAction";
import {
  getSingleSite,
  getSiteTypesList,
  getSiteTypesListByCustomer,
  updateSingleSite,
} from "@/Redux/Action/siteAction.js";
import { SUCCESS_ADD_SITE } from "@/Redux/Action/types.js";
import { allZoneByCustomer, getLinkedZone } from "@/Redux/Action/zoneAction.js";
import { validateSiteDetails } from "@/helpers/Validation.js";
import useCityList from "@/hooks/useCityPlaces";
import useRegionPlaces from "@/hooks/useRegionPlaces";
import useZonePlaces from "@/hooks/useZonePlaces";
import "bootstrap/dist/css/bootstrap.min.css";
import { isEmpty } from "lodash";
import { useEffect, useMemo, useState } from "react";
import { Button, Col, Form, Modal, Row } from "react-bootstrap";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function AddLocation(props) {
  const { siteDetails } = props;
  console.log("siteDetails", siteDetails);
  const dispatch = useDispatch();
  const {t:translate} = useTranslation()

  const { allSiteType, SuccessAddSite, getAllSiteTypeResponse, singleSite } =
    useSelector((state) => state.siteReducer);
  const { allRegion, Region } = useSelector((state) => state.regionReducer);
  const { allCustomerNamesList } = useSelector((state) => state.userReducer);
  const { Zones, allZone, } = useSelector((state) => state.zoneReducer);
  const { Cities, allCity, } = useSelector((state) => state.cityReducer);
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
  const [region, setRegion] = useState([]);
  const [entrance_point, setEntrance_point] = useState([]);
  const [exit_point, setExit_point] = useState([]);

  const { linkedCity } = useSelector((state) => state.cityReducer);
  useEffect(() => {
    if (!!zones.length || !!region.length) {
      dispatch(
        getCityLinked({
          zoneIds: zones ? zones.map((d) => d?.id) : [],
          siteIds: [],
          regionIds: region ? region.map((d) => d?.id) : [],
          customerIds: customerGroups ? customerGroups.map((d) => d?.id) : [],
        })
      );
    }
  }, [dispatch, zones, region, customerGroups]);

  const { linkedZone } = useSelector((state) => state.zoneReducer);
  useEffect(() => {
    if (!!region.length || !!cities.length) {
      dispatch(
        getLinkedZone({
          cityIds: cities ? cities.map((d) => d?.id) : [],
          regionIds: region ? region.map((d) => d?.id) : [],
          siteIds: [],
          customerIds: customerGroups ? customerGroups.map((d) => d?.id) : [],
        })
      );
    }
  }, [dispatch, cities, region, customerGroups]);
  const { linkedRegion } = useSelector((state) => state.regionReducer);

  useEffect(() => {
    if (!!zones.length || !!cities.length) {
      dispatch(
        getRegionLinked({
          cityIds: cities ? cities.map((d) => d?.id) : [],
          siteIds: [],
          zoneId: zones ? zones.map((d) => d?.id) : [],
          customerIds: customerGroups ? customerGroups.map((d) => d?.id) : [],
        })
      );
    }
  }, [dispatch, cities, zones, customerGroups]);


  const resetForm = () => {
    setName("");
    setLocationType("");
    setDescription("");
    setCities([]);
    setZones([]);
    setCustomerGroups([]);
    setEntrance_point([]);
    setExit_point([]);
    setRegion([]);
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
      if (
        customerIds.length > 0
      ) {
        dispatch(getSiteTypesListByCustomer(customerIds));
        dispatch(allZoneByCustomer(customerIds));
        // dispatch(allRegionByCustomer(customerIds));
        dispatch(getAllCitiesByCustomer(customerIds));
        dispatch(allRegionByCustomer(customerIds));
        dispatch(getLocationByCustomer(customerIds));
      }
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
    setZones([]);
    setCities([]);
    setLocationType([]);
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
  console.log('selectedZoneList',region)

  const handleAssignRegion = (selectedZoneList = []) => {
    setRegion(selectedZoneList);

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
      customer: customerIds,
      link_city: cities,
      link_zone: zones,
      link_region: region,
      entrance_point: entrance_point[0]?.id ?? null,
      exit_point: exit_point[0]?.id ?? null,
    };
  };
  function createLocation() {
    const isValidLocationDetails = validateSiteDetails({
      name,
      locationType,
      cities,
      zones,
      region,

      customerGroups,
    });

    if (isValidLocationDetails) {
      let customerIds = customerGroups.map((data) => data.id);
      console.log('link region==>',region)
      const locationDetailsJson = generateSiteDetailsJson({
        name,
        description,
        locationType,
        customerIds:  authState?.userProfile?.view_by_customer_id  ?  [...customerIds,authState?.userProfile?.view_by_customer_id ] :customerIds,

        cities: cities ? cities.map((d) => d?.id) : null,
        zones: zones ? zones.map((d) => d?.id) : null,
        region: region && !!region.length ? region[0]?.id: null,
        entrance_point: entrance_point,
        exit_point: exit_point,
      });
      console.log('link region==> 1',locationDetailsJson)

      dispatch(updateSingleSite(siteDetails?.id, locationDetailsJson));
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
        <Modal.Title>{translate("Edit_Site")}</Modal.Title>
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
                  onChange={(e) => {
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
                  {translate("Site_Type")}
                  <span className="require-star">*</span>
                </Form.Label>
                <Form.Select
                  aria-label="Default select example"
                  value={locationType}
                  onChange={(e) => setLocationType(e.target.value)}
                >
                  <option>{translate("Select_Type")}</option>

                  {!!customerGroups.length
                    ? getAllSiteTypeResponse?.results?.map((data, index) => {
                        return (
                          <option key={index} value={data.id}>
                            {data.name}
                          </option>
                        );
                      })
                    : allSiteType?.results?.map((data, index) => {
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
                options={
                    zones.length !== 0 ||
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
                options={
                  cities.length !== 0 ||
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
            {console.log("allRegion", allRegion)}
            <Col lg={12} className="my-3">
              <Form.Label>{translate("Link Region")}</Form.Label>
              <CustomMultiSelect
                singleSelect
                options={
                  cities.length !== 0 ||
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
          {CheckIsItAccessible("delete", "site") && (
            <Button
              className="btn-outline"
              variant=""
              onClick={() => props.onDelete(singleSite)}
            >
              {translate("Delete")}
            </Button>
          )}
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
