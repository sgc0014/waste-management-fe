import { Button, Col, Form, Modal, Row } from 'react-bootstrap';
import MapboxPolygon from '../../Components/Map/MapboxPolygon';
import { Wrapper } from '@googlemaps/react-wrapper';
import { CheckIsItAccessible, containsForbiddenSymbols,  } from '../../Helper';
import CustomMultiSelect from '../../Components/CustomMultiSelect/CustomMultiSelect';
import zoneIcon from '../../assets/images/activity_zone.svg';
import deleteIcon from '../../assets/images/delete.svg';

import { useDispatch, useSelector } from 'react-redux';
import { getAllCitiesByCustomer } from '@/Redux/Action/cityAction';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';

export const EditZone = ({
  EditZoneName,
  setEditZoneName,
  MapEditMode,
  setEditZoneType,
  allZoneType,
  EditZoneType,
  handleEditMode,
  handleEditZoneClose,
  UpdatedZone,
  saveModelHandleShow,
  ModelShow,
  saveModelHandleClose,
  handleUpdateZone,
  handleEditPolygonCoordinates,
  EditFeature,
  MarkerIcon,
  EditZonePolygons,
  CustomersOptions,
  EditCustomers,
  setEditCustomers,
  MultipleVehicle,
  EditSelectedVehicle,
  setEditSelectedVehicle,
  editSelectedVehicleGroups,
  seteditSelectedVehicleGroups,
  VehicleGroupOptions,
  EditCities,
  setEditCities
}) => {
  const dispatch = useDispatch();
  const {t:translate} = useTranslation()

  const { Cities, allCity } = useSelector((state) => state.cityReducer);
  const { getAllZoneTypeResponse } = useSelector((state) => state.zoneReducer);

  const handleAssignCustomer = (selectedCustomerList = []) => {
    setEditCustomers(selectedCustomerList);
    setEditSelectedVehicle([])
    seteditSelectedVehicleGroups([])
    setEditCities([])
    const customerIds = selectedCustomerList.map((el) => el?.id);
    seteditSelectedVehicleGroups([])
    setEditSelectedVehicle([])
    setEditCities([])
    setEditZoneType('')
    if (
      customerIds.length > 0 &&
      CheckIsItAccessible('assignCustomer', 'customer')
    ) {
      dispatch(getAllCitiesByCustomer(customerIds));
    }
  };

  const handleAssignCities = (selectedTypeList = []) => {
    setEditCities(selectedTypeList);
  };

  return (
    <div className="zone-map">
      <div className="zone-map-top">
        <div className="zone-map-left">
          <Form.Group controlId="" className="selected-zone">
            <img src={zoneIcon} alt="" />
            <Form.Control
              type="text"
              placeholder="Zone A"
              value={EditZoneName}
              onChange={(e) => {
                if (containsForbiddenSymbols(e.target.value)) {
                  toast.error(translate("Forbidden symbol detected. Please remove it"));
                }
                setEditZoneName(e.target.value)}}
              readOnly={!MapEditMode}
            />
          </Form.Group>
          <Form.Select
            aria-label="Default select example"
            onChange={(e) => setEditZoneType(e.target.value)}
            disabled={!MapEditMode}
            value={EditZoneType}
          >
            <option>{translate('Select_Zone_Type')}</option>
            {
                  EditCustomers && !!EditCustomers.length ?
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
        </div>
        <div className="zone-map-right">
          {CheckIsItAccessible('change', 'zone') && (
            <Button variant="" className="btn-null" onClick={handleEditMode}>
              {translate('Edit_Mode')}
            </Button>
          )}
          <div className="zone-map-save-cancel">
            {UpdatedZone ? (
              <Button variant="" className="zone-btn-saved">
                {translate('Saved')}
              </Button>
            ) : (
              <>
                <Button
                  variant=""
                  className="zone-btn-cancel"
                  onClick={handleEditZoneClose}
                >
                  {translate('Cancel')}
                </Button>
                {CheckIsItAccessible('change', 'zone') && (
                  <Button
                    variant=""
                    className="zone-btn-save"
                    onClick={()=> {
                        if (containsForbiddenSymbols(EditZoneName)) {
                          toast.error(translate("Forbidden symbol detected. Please remove it"));
                          return
                        }
                      saveModelHandleShow()}}
                    disabled={!MapEditMode}
                  >
                    {translate('Save')}
                  </Button>
                )}
              </>
            )}
            <Modal
              dir={localStorage.getItem('language') === 'he' ? 'rtl' : 'ltr'}
              show={ModelShow}
              onHide={saveModelHandleClose}
            >
              <Modal.Header closeButton>
                <Modal.Title className="save-zone">
                  {translate('Save_Zone?')}
                </Modal.Title>
              </Modal.Header>
              <Modal.Body
                dir={localStorage.getItem('language') === 'he' ? 'rtl' : 'ltr'}
              >
                {translate('Save_zone_before_leaving?')}
              </Modal.Body>
              <Modal.Footer
                dir={localStorage.getItem('language') === 'he' ? 'rtl' : 'ltr'}
              >
                <div className="model-footer-left"></div>
                <div className="model-footer-right">
                  <Button
                    className="btn-null"
                    variant=""
                    onClick={saveModelHandleClose}
                  >
                    {translate('Cancel')}
                  </Button>

                  <Button
                    className="zone-btn-save"
                    variant=""
                    onClick={handleUpdateZone}
                  >
                    {translate('Save')}
                  </Button>
                </div>
              </Modal.Footer>
            </Modal>
          </div>
        </div>
      </div>

      <div className="mt-3 map-view">
        <div className="map-control-view">
          <button
            onClick={(e) => {
              document
                .querySelector(
                  '.zone-map .mapboxgl-ctrl-group button.mapbox-gl-draw_polygon'
                )
                .click();
            }}
            className={!MapEditMode ? 'anchorDisabled' : ''}
          >
            <img src={zoneIcon} alt="" />
          </button>
          <button
            onClick={(e) => {
              document
                .querySelector(
                  '.zone-map .mapboxgl-ctrl-group button.mapbox-gl-draw_trash'
                )
                .click();
            }}
            className={!MapEditMode ? 'anchorDisabled' : ''}
          >
            <img src={deleteIcon} alt="" />
          </button>
        </div>
        <MapboxPolygon
          onChange={handleEditPolygonCoordinates}
          coords={EditFeature}
          MarkerIcon={MarkerIcon}
          editMode={MapEditMode}
          coordinates={EditZonePolygons}
          edit
        />
        <Wrapper
          apiKey={'Q390QS9ASUCs73oK0R_IwiOoAjQMk-U4mW396Np_XH4'}
        ></Wrapper>
      </div>
      <Row>
        {CheckIsItAccessible('assignCustomer', 'customer') && (
          <Form.Group
            className="mb-6 zone-type-created add-location-field vehicle-label"
            controlId=""
          >
            <Form.Label>
              {translate('Assign_Customer(s)_to_Zone(s)')}{' '}
              <span className="require-star">*</span>
            </Form.Label>
            <CustomMultiSelect
              options={CustomersOptions}
              displayValue="customer_name"
              selectedValues={EditCustomers}
              onSelect={handleAssignCustomer}
              onRemove={handleAssignCustomer}
              disable={!MapEditMode}
            />
          </Form.Group>
        )}
        <Col lg={12} className="my-3">
          <Form.Label>{translate('Link City')}</Form.Label>
          <CustomMultiSelect
            singleSelect
            options={EditCustomers.length === 0 ? Cities : allCity?.results}
            displayValue={'name'}
            selectedValues={EditCities}
            onSelect={(data) => handleAssignCities(data)}
            onRemove={(data) => handleAssignCities(data)}
          />
        </Col>
        <Col lg={12}>
          <Form.Group
            className="my-3 zone-type-created add-location-field vehicle-label"
            controlId=""
          >
            <Form.Label>{translate('Add_Vehicles_to_Zone')}</Form.Label>
            <CustomMultiSelect
              options={MultipleVehicle}
              displayValue="vehicle_name"
              selectedValues={EditSelectedVehicle}
              onSelect={(data) => setEditSelectedVehicle(data)}
              onRemove={(data) => setEditSelectedVehicle(data)}
              disable={!MapEditMode}
            />
          </Form.Group>
          <Form.Group
            className="mb-3 zone-type-created add-location-field vehicle-label"
            controlId=""
          >
            <Form.Label>{translate('Add_Vehicle_Group(s)_to_Zone')}</Form.Label>
            <CustomMultiSelect
              options={VehicleGroupOptions}
              displayValue="name"
              selectedValues={editSelectedVehicleGroups}
              onSelect={(data) => seteditSelectedVehicleGroups(data)}
              onRemove={(data) => seteditSelectedVehicleGroups(data)}
              disable={!MapEditMode}
            />
          </Form.Group>
        </Col>
      </Row>
    </div>
  );
};
