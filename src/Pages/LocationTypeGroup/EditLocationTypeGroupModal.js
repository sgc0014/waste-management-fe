import { useState } from 'react';
import { Modal } from 'react-bootstrap';
import { Form } from 'react-bootstrap';
import { Row } from 'react-bootstrap';
import { Col } from 'react-bootstrap';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import CustomMultiSelect from '../../Components/CustomMultiSelect/CustomMultiSelect';
import { Button } from 'react-bootstrap';
import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { CheckIsItAccessible } from '../../Helper';
import { getAllCustomerNamesList, getAllCustomers } from "../../Redux/Action/userAction.js";
import { getAllLocationWithLimitedData, getLocationByCustomer, updateSingleLocationGroup } from "../../Redux/Action/locationAction.js";
import { useDispatch } from 'react-redux';
import moment from 'moment';
import { toast } from 'react-toastify';
import { deleteLocationGroup } from './../../Redux/Action/locationAction';
import { UPDATE_SINGLE_LOCATION_GROUP } from '../../Redux/Action/types';
import { useTranslation } from 'react-i18next';

function EditLocationTypeGroupModal(props) {
  const dispatch = useDispatch();
  const {t:translate} = useTranslation()

  const { locationTypeGroupDetails = {} } = props;

  const [locationTypeGroupName, setLocationTypeGroupName] = useState("");
  const [locationTypeGroupDescription, setLocationTypeGroupDescription] = useState("");
  const [selectedLocationList, setSelectedLocationList] = useState([]);
  const [selectedCustomerList, setSelectedCustomerList] = useState([]);
  const [createdBy, setCreatedBy] = useState([]);


  // const [locationList, setLocationList] = useState([]);
  const {
    successUpdatedSingleLocationGroup,
    allLocationByCustomer,
    successSelectedDeleteLocationGroup,
  } = useSelector((state) => state.locationReducer);
  const [customerList, setCustomerList] = useState([]);
  const { allCustomer, allCustomerNamesList } = useSelector(
    (state) => state.userReducer
  );

  useEffect(() => {
    // Locations.length === 0 && dispatch(getAllLocationWithLimitedData());
    CheckIsItAccessible("assignCustomer", "customer") && dispatch(getAllCustomerNamesList());
    setLocationTypeGroupName(locationTypeGroupDetails.name);
    setLocationTypeGroupDescription(locationTypeGroupDetails.description);
    setSelectedLocationList(locationTypeGroupDetails.location);
    setSelectedCustomerList(locationTypeGroupDetails.customer);
    setCreatedBy(`${locationTypeGroupDetails.created_by?.username} ${moment(locationTypeGroupDetails?.created_at).format("DD-MM-YYYY")}`);
  }, [])

  // useEffect(() => {
  //   Locations.length> 0 && setLocationList(Locations);
  // }, [Locations]);

  useEffect(() => {
    setCustomerList(allCustomer?.results?.map((data) => ({ id: data.id, name: data.customer_name })));
  }, [allCustomer]);

  useEffect(() => {
    if (successUpdatedSingleLocationGroup === 200) {
      toast.success("Location_Group_Updated_Sucessfully.");
      dispatch({ type: UPDATE_SINGLE_LOCATION_GROUP, payload: {} })
      props.onSave();
    } else if (successUpdatedSingleLocationGroup === 405
      || successUpdatedSingleLocationGroup === 500) {
      toast.error("Server Error!");
    }
  }, [successUpdatedSingleLocationGroup])

  const validateLocationTypeGroupDetails = () => {

    if (!locationTypeGroupName) {
      toast.error("Please_Enter_Name");
      return false;
    } else if (!selectedLocationList.length) {
      toast.error("Please_Select_Location.");
      return false;
    } else if (!selectedLocationList.length) {
      toast.error("Please_Select_Location.");
      return false;
    }
    return true;
  }

  const editLocationTypeGroupDetails = () => {
    if (validateLocationTypeGroupDetails()) {
      const selectedLocationIds = selectedLocationList?.map(data => data.id);
      const selectedCustomerIds = selectedCustomerList?.map(data => data.id);

      const updateData = {
        name: locationTypeGroupName,
        description: locationTypeGroupDescription,
        location: selectedLocationIds,
        customer: selectedCustomerIds,
      };
      dispatch(updateSingleLocationGroup(locationTypeGroupDetails?.id, updateData));
    }
  }

  const handleAssignCustomer = (selectedCustomerList = []) => {
    const customerIds = selectedCustomerList.map((customer) => customer.id);
    dispatch(getLocationByCustomer(customerIds.join(",")));
    setSelectedCustomerList(selectedCustomerList);
  };

  return (
    <Modal
      show={props.visibility}
      className="new-wastemgmt-model"
      onHide={props.onHide}
    >
      <Modal.Header closeButton>
        <Modal.Title>{translate("Edit_New_Location_Group")}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Row>
            <Col lg={6}>
              <Form.Group className="zone-type-name" controlId="">
                <Form.Label>
                  {translate("Location_Group_Name")}{" "}
                  <span className="require-star">*</span>{" "}
                </Form.Label>
                <Form.Control
                  type="name"
                  placeholder={translate("Name_Here")}
                  value={locationTypeGroupName}
                  onChange={(e) => setLocationTypeGroupName(e.target.value)}
                />
              </Form.Group>
            </Col>

            <Col lg={12}>
              <Form.Group className="mb-3" controlId="">
                <Form.Label>{translate("Description")} </Form.Label>
                <FloatingLabel controlId="floatingTextarea2">
                  <Form.Control
                    as="textarea"
                    placeholder="Short_Description_Here_(50_words)"
                    style={{ height: "100px" }}
                    value={locationTypeGroupDescription}
                    onChange={(e) =>
                      setLocationTypeGroupDescription(e.target.value)
                    }
                  />
                </FloatingLabel>
              </Form.Group>
            </Col>
            {CheckIsItAccessible("assignCustomer", "customer") && (
              <Col lg={12}>
                <Form.Label>{translate("Assign_Customer(s)")}</Form.Label>
                <CustomMultiSelect
                  options={allCustomerNamesList}
                  displayValue="customer_name"
                  selectedValues={selectedCustomerList}
                  onSelect={(data) => handleAssignCustomer(data)}
                  onRemove={(data) => handleAssignCustomer(data)}
                />
              </Col>
            )}
            <br />
            <Col lg={12} className="hide-option-preview">
              <Form.Group
                className="mb-3 zone-type-created add-location-field"
                controlId=""
              >
                <Form.Label>
                  {translate("Add_Location(s)")}
                  <span className="require-star">*</span>{" "}
                </Form.Label>
                <CustomMultiSelect
                  options={allLocationByCustomer}
                  displayValue="name"
                  selectedValues={selectedLocationList}
                  onSelect={(data) => setSelectedLocationList(data)}
                  onRemove={(data) => setSelectedLocationList(data)}
                />
              </Form.Group>
            </Col>

            <Col lg={6} style={{ marginTop: "15px" }}>
              <Form.Group className="mb-3 zone-type-created" controlId="">
                <Form.Label>{translate("Created_by")}</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Admin 24-08-2022"
                  value={createdBy}
                  disabled
                />
              </Form.Group>
            </Col>
          </Row>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <div className="model-footer-left">
          <Button className="btn-null" variant="" onClick={props.onCancel}>
            {translate("Cancel")}
          </Button>
        </div>
        <div className="model-footer-right">
          {CheckIsItAccessible("delete", "locationgroup") && (
            <Button
              className="btn-outline"
              variant=""
              onClick={() => props.onDelete(locationTypeGroupDetails, "EDIT")}
            >
              {translate("Delete")}
            </Button>
          )}
          <Button
            className="btn-fill"
            variant=""
            onClick={editLocationTypeGroupDetails}
          >
            {translate("Save")}
          </Button>
        </div>
      </Modal.Footer>
    </Modal>
  );
}

export default EditLocationTypeGroupModal;