import { Button, Col, Form, Modal, Row } from 'react-bootstrap';
import GoogleSearchBox from '../../Components/Map/GoogleSearchBox';
import MapboxPolygon from '../../Components/Map/MapboxPolygon';
import { CheckIsItAccessible, containsForbiddenSymbols,  } from '../../Helper';
import CustomMultiSelect from '../../Components/CustomMultiSelect/CustomMultiSelect';
import activityZone from '../../assets/images/zone-polygon.svg';
import activityZoneDelete from '../../assets/images/zone-delete-polygon.svg';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getAllCustomers } from './../../Redux/Action/userAction';
import { toast } from 'react-toastify';
import { getZoneTypesList, getZoneTypesListByCustomer, saveZone } from '../../Redux/Action/zoneAction';
import {
  getAllVehicles,
  getAllVehicleGroups,
  getAllVehicleByCustomer,
  getAllVehicleGroupByCustomer
} from './../../Redux/Action/fleetAction';
import { setInitialVal } from './../../Redux/Action/zoneAction';
import { getAllCitiesByCustomer } from '@/Redux/Action/cityAction';
import { useTranslation } from 'react-i18next';

export const AddZoneModal = (props) => {
  const dispatch = useDispatch();
  const {t:translate} = useTranslation()

  const { allZoneType, SuccessAddZone,getAllZoneTypeResponse } = useSelector(
    (state) => state.zoneReducer
  );
  const { allCustomer } = useSelector((state) => state.userReducer);
  const { Cities, allCity } = useSelector((state) => state.cityReducer);

  const { Vehicles, allVehicle, allVehicleGroup } = useSelector(
    (state) => state.fleetReducer
  );
  const authState = useSelector((state) => state.authReducer);

  const [zoneName, setZoneName] = useState('');
  const [selectedZoneType, setSelectedZoneType] = useState('');
  const [address, setAddress] = useState('');
  const [cities, setCities] = useState([]);

  const [feature, setFeature] = useState({ lat: -34.397, lng: 150.644 });
  const [markerIcon, setMarkerIcon] = useState('');
  const [polygonFeature, setPolygonFeature] = useState([]);

  const [customersOptions, setCustomersOptions] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState([]);

  const [vehicleOptions, setVehicleOptions] = useState([]);
  const [selectedVehicles, setSelectedVehicle] = useState([]);

  const [vehicleGroupOptions, setVehicleGroupOptions] = useState([]);
  const [selectedVehicleGroups, setSelectedVehicleGroups] = useState([]);

  const resetForm = () => {
    setZoneName('');
    setSelectedZoneType('');
    setAddress('');
    setFeature({});
    setMarkerIcon('');
    setPolygonFeature([]);
    setSelectedCustomer([]);
    setSelectedVehicle([]);
    setSelectedVehicleGroups([]);
  };

  useEffect(() => {
    CheckIsItAccessible('assignCustomer', 'customer') &&
      dispatch(getAllCustomers());
    dispatch(getZoneTypesList());
  }, []);

  useEffect(() => {
    if (allCustomer?.results?.length > 0) {
      setCustomersOptions(
        allCustomer?.results?.map((data) => ({
          id: data.id,
          name: data.customer_name
        }))
      );
    }
  }, [allCustomer]);

  useEffect(() => {
    setVehicleOptions(
      !!selectedCustomer.length ? allVehicle?.results ?? [] : Vehicles
    );
  }, [Vehicles, selectedCustomer, allVehicle]);

  useEffect(() => {
    setVehicleGroupOptions(
      allVehicleGroup?.results?.map(
        (data) =>
          ({
            id: data.id,
            name: data.vehicle_group_name,
          } ?? [])
      )
    );
  }, [allVehicleGroup]);

  useEffect(() => {
    if (selectedCustomer && selectedCustomer.length) {
      const customerIds = selectedCustomer.map((customer) => customer.id);
      dispatch(getAllVehicleByCustomer(customerIds));
      dispatch(getAllVehicleGroupByCustomer(customerIds))
      dispatch(getZoneTypesListByCustomer(customerIds));
    }
  }, [selectedCustomer]);

  useEffect(() => {
    if (SuccessAddZone.status === 201) {
      toast.success('Zone created sucessfully.');
      props.onSave();
      resetForm();
      dispatch(setInitialVal());
    } else if (SuccessAddZone?.data?.detail) {
      toast.error(SuccessAddZone?.data?.detail);
    }
  }, [SuccessAddZone]);

  const validateZoneDetails = (zoneProps) => {
    const {
      address,
      zoneName,
      selectedZoneType,
      polygonFeature,
      selectedCustomer,
    } = zoneProps;
    if (zoneName === "") {
      toast.error("Please enter zone name");
      return false;
    }
    if (selectedZoneType === '') {
      toast.error('Please select zone type');
      return false;
    }
    if (address === '') {
      toast.error('Please enter address');
      return false;
    }
    if (polygonFeature <= 0) {
      toast.error("Please add polygon on map");
      return false;
    }
    if (
      CheckIsItAccessible("assignCustomer", "customer") &&
      selectedCustomer.length === 0
    ) {
      toast.error("Please select customer");
      return false;
    }
    return true;
  };

  const saveZoneDetails = () => {
    let validateStatus = validateZoneDetails({
      address,
      zoneName,
      selectedZoneType,
      polygonFeature,
      selectedCustomer,
    });
    if (containsForbiddenSymbols(zoneName)) {
      toast.error(translate("Forbidden symbol detected. Please remove it"));
      return
    }

    let cordinates_data = {
      polygon_latlng: polygonFeature,
      marker_latlng: feature
    };
let finalCustomer =  selectedCustomer?.map((data) => data.id)
    const usersData = {
      polygons: cordinates_data,
      name: zoneName,
      type: selectedZoneType,
      customer:  authState?.userProfile?.view_by_customer_id  ?  [...finalCustomer,authState?.userProfile?.view_by_customer_id ] :finalCustomer,

      vehicles: selectedVehicles?.map((data) => data.id),
      vehicle_groups: selectedVehicleGroups?.map((data) => data.id),
      link_city: !!cities ? cities.map((el) => el?.id)[0] : null,
    };
    validateStatus && dispatch(saveZone(usersData));
  };

  const handleAssignCities = (selectedTypeList = []) => {
    setCities(selectedTypeList);
  };

  const handleAssignCustomer = (selectedCustomerList = []) => {
    setSelectedCustomer(selectedCustomerList);
    setSelectedVehicle([])
    setSelectedVehicleGroups([])
    setCities([])
    setSelectedZoneType('')
    const customerIds = selectedCustomerList.map((el) => el?.id);

    if (
      customerIds.length > 0 &&
      CheckIsItAccessible('assignCustomer', 'customer')
    ) {
      dispatch(getAllCitiesByCustomer(customerIds));
    }
  };

  return (
    <Modal
      className="new-wastemgmt-model"
      show={props.visibility}
      onHide={props.onHide}
      dir={localStorage.getItem("language") === "he" ? "rtl" : "ltr"}
    >
      <Modal.Header closeButton>
        <Modal.Title>{translate('Add_New_Zone')}</Modal.Title>
      </Modal.Header>
      <Modal.Body
        dir={localStorage.getItem("language") === "he" ? "rtl" : "ltr"}
      >
        <Form>
          <Row>
            <Col lg={6}>
              <Form.Group className="mb-3" controlId="">
                <Form.Label>
                  {translate('Zone_Name')}{' '}
                  <span className="require-star">*</span>{' '}
                </Form.Label>
                <Form.Control
                  type="name"
                  placeholder={translate('Name_Here')}
                  onChange={(e) => {
                    if (containsForbiddenSymbols(e.target.value)) {
                      toast.error(translate("Forbidden symbol detected. Please remove it"));
                    }
                    setZoneName(e.target.value)}}
                />
              </Form.Group>
            </Col>

            <Col lg={6}>
              <Form.Group className=" " controlId="">
                <Form.Label>
                  {translate('Zone_Type')}{' '}
                  <span className="require-star">*</span>{' '}
                </Form.Label>
                <Form.Select
                  aria-label="Default select example"
                  onChange={(e) => setSelectedZoneType(e.target.value)}
                  value={selectedZoneType}
                  placeholder={translate('Select')}
                >
                  <option value="">{translate('Select_Type')}</option>
                  {
                  selectedCustomer && !!selectedCustomer.length ?
                  getAllZoneTypeResponse?.results?.map((data, index) => {
                    return (
                      <option key={index} value={data.id}>
                        {data.name}
                      </option>
                    );
                  }):
                  allZoneType?.results?.map((data, index) => {
                    return (
                      <option key={index} value={data.id}>
                        {data.name}
                      </option>
                    );
                  })}
                </Form.Select>
              </Form.Group>
            </Col>

            <Col lg={12}>
              <Form.Group className="location-select">
                <Form.Label>
                  {translate('Address')} <span className="require-star">*</span>{' '}
                </Form.Label>
                <GoogleSearchBox
                  handleAddressCoords={(data) => {
                    setAddress(data.address);
                    setFeature({ lat: data.lat, lng: data.lng });
                    setMarkerIcon(data.icon);
                  }}
                  address={address}
                  setAddress={setAddress}
                />
              </Form.Group>
              <p className="location-sub-text">
                {translate(
                  'Drag_the_map_marker_to_point_location._Address_field_given_above_can_be_used_to_search_location.'
                )}
              </p>
            </Col>

            <Col lg={9}>
              <div className="button-polygon">
                <Button
                  variant=""
                  className="btn-dark"
                  onClick={(e) => {
                    document
                      .querySelector(
                        '.new-zone-map .mapboxgl-ctrl-group button.mapbox-gl-draw_polygon'
                      )
                      .click();
                  }}
                >
                  <img src={activityZone} alt="" /> {translate('Polygon_Tool')}{' '}
                  ({translate('P')})
                </Button>
                <Button
                  variant=""
                  className="btn-dark"
                  onClick={(e) => {
                    document
                      .querySelector(
                        '.new-zone-map .mapboxgl-ctrl-group button.mapbox-gl-draw_trash'
                      )
                      .click();
                  }}
                >
                  <img src={activityZoneDelete} alt="" />{' '}
                  {translate('Delete_Polygon')}
                </Button>
              </div>
            </Col>

            <Col lg={12}>
              <div className="new-zone-map mb-3">
                <MapboxPolygon
                  onChange={setPolygonFeature}
                  handleAddressChange={setAddress}
                  coords={feature}
                  MarkerIcon={markerIcon}
                />
              </div>
            </Col>
            <Row>
              <Col lg={12}>
                {CheckIsItAccessible('assignCustomer', 'customer') && (
                  <Form.Group
                    className="mb-6 zone-type-created add-location-field"
                    controlId=""
                  >
                    <Form.Label>
                      {translate("Assign_Customer(s)_to_Zone(s)")}
                      <span className="require-star">*</span>
                    </Form.Label>
                    <CustomMultiSelect
                      options={customersOptions}
                      displayValue="name"
                      selectedValues={selectedCustomer}
                      onSelect={handleAssignCustomer}
                      onRemove={handleAssignCustomer}
                    />
                  </Form.Group>
                )}
                <Col lg={12} className="my-3">
                  <Form.Label>{translate('Link City')}</Form.Label>
                  <CustomMultiSelect
                    singleSelect
                    options={
                      selectedCustomer.length === 0 ? Cities : allCity?.results
                    }
                    displayValue={"name"}
                    selectedValues={cities}
                    onSelect={(data) => handleAssignCities(data)}
                    onRemove={(data) => handleAssignCities(data)}
                  />
                </Col>
                <Form.Group
                  className="mb-3 zone-type-created add-location-field"
                  controlId=""
                >
                  <Form.Label>{translate('Add_Vehicles_to_Zone')}</Form.Label>
                  <CustomMultiSelect
                    options={vehicleOptions}
                    displayValue="vehicle_name"
                    selectedValues={selectedVehicles}
                    onSelect={setSelectedVehicle}
                    onRemove={setSelectedVehicle}
                    placeholder={translate('Select')}
                  />
                </Form.Group>
                <Form.Group
                  className="mb-3 zone-type-created add-location-field"
                  controlId=""
                >
                  <Form.Label>
                    {translate('Add_Vehicle_Group(s)_to_Zone')}
                  </Form.Label>
                  <CustomMultiSelect
                    options={vehicleGroupOptions}
                    displayValue="name"
                    selectedValues={selectedVehicleGroups}
                    onSelect={setSelectedVehicleGroups}
                    onRemove={setSelectedVehicleGroups}
                    placeholder={translate('Select')}
                  />
                </Form.Group>
              </Col>
            </Row>
          </Row>
        </Form>
      </Modal.Body>
      <Modal.Footer
        className="modelfooter"
        dir={localStorage.getItem("language") === "he" ? "rtl" : "ltr"}
      >
        <div className="model-footer-left"></div>

        <div className="model-footer-right">
          <Button className="btn-null" variant="" onClick={props.onCancel}>
            {translate('Cancel')}
          </Button>
          <Button className="btn-fill" variant="" onClick={saveZoneDetails}>
            {translate('Save')}
          </Button>
        </div>
      </Modal.Footer>
    </Modal>
  );
};
