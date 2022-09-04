import React, { useState, useMemo, useEffect } from 'react';
import {
  Col,
  Row,
  Form,
  Button,
  Nav,
  Modal,
} from 'react-bootstrap';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import { toast } from 'react-toastify';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { saveLocationType, getLocationTypesList, setInitialVal  } from '../../Redux/Action/locationAction.js';
import { displayPartsToString } from 'typescript';

const AddType = (props) => {
  const {show, handleClose, handleAddLocation } = props;
  const { successAddLocationType } = useSelector((state) => state.locationReducer)
  const dispatch = useDispatch();
  const [nameLocationType, setnameLocationType] = useState('');
  const [locationTypeAttribute, setlocationTypeAttribute] = useState('');
  const [descriptionLocationType, setdescriptionLoationType] = useState('');
  const [buttonType, setbuttonType] = useState('');
  const [errors, setErrors] = useState({});
  
  // ======================Start Add Location Type Handle==================================
  const locationtypeData = {
    name: nameLocationType,
    attribute: locationTypeAttribute,
    description: descriptionLocationType,
  };

  const createLocationTypes = (type) => {
    setbuttonType(type);
    if (nameLocationType === '') {
      toast.error('Please Enter Name.');
    }
    if (descriptionLocationType === '') {
      toast.error('Please Enter Description.');
    }
    if (locationTypeAttribute === '') {
      toast.error('Please Enter Attribute.');
    }

    if (
      nameLocationType === '' ||
      descriptionLocationType === '' ||
      locationTypeAttribute === ''
    ) {
      // toast.error("Enter All Require Value.");
      setErrors({ ...errors, nameLocationType: 'Enter Name' });
    } else {
      dispatch(saveLocationType(locationtypeData));
    }
  }

  useEffect(() => {
    if(successAddLocationType?.id)
    {
      toast.success('Location Type Added Successfully.');
      if (buttonType === 'save&add') {
        setnameLocationType('');
        setlocationTypeAttribute('');
        setdescriptionLoationType('');
      } else {
        handleClose();
        dispatch(getLocationTypesList());
        handleAddLocation();
      }
      dispatch(setInitialVal());
    }
  },[successAddLocationType]);

  return (
    <>
      <Col lg={12}>
        <Modal
          className="new-wastemgmt-model"
          show={show}
          onHide={handleClose}
        >
          <Modal.Header closeButton>
            <Modal.Title>Add First LocationType</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Row>
                <Col lg={6}>
                  <Form.Group className="mb-3" controlId="">
                    <Form.Label>
                      Location Type Name <span className="require-star">*</span>{' '}
                    </Form.Label>
                    <Form.Control
                      type="text"
                      name="nameLocationType"
                      placeholder="Name Here"
                      onChange={(e) => setnameLocationType(e.target.value)}
                      value={nameLocationType}
                    />
                  </Form.Group>
                </Col>
                <Col lg={6}>
                  <Form.Group className=" " controlId="">
                    <Form.Label>
                      Location Type Attribute{' '}
                      <span className="require-star">*</span>{' '}
                    </Form.Label>
                    <Form.Select
                      aria-label="Default select example"
                      onChange={(e) => setlocationTypeAttribute(e.target.value)}
                      value={locationTypeAttribute}
                    >
                      <option>Select Attribute </option>
                      <option value="STARTING POINT">STARTING POINT</option>
                      <option value="ENDING POINT">ENDING POINT</option>
                      <option value="DUMPING STATION">DUMPING STATION</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col lg={12}>
                  <Form.Group className="mb-3" controlId="">
                    <Form.Label>
                      Description <span className="require-star">*</span>{' '}
                    </Form.Label>
                    <FloatingLabel controlId="floatingTextarea2">
                      <Form.Control
                        as="textarea"
                        placeholder="Short Description Here (50 words)"
                        style={{ height: '150px' }}
                        onChange={(e) =>
                          setdescriptionLoationType(e.target.value)
                        }
                        value={descriptionLocationType}
                      />
                    </FloatingLabel>
                  </Form.Group>
                </Col>
              </Row>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <div className="model-footer-left">
              <Button className="btn-null" variant="" onClick={handleClose}>
                Cancel
              </Button>
            </div>
            <div className="model-footer-right">
              <Button
                className="btn-outline"
                variant=""
                onClick={() => createLocationTypes('save&add')}
              >
                Save & Add Another
              </Button>
              <Button
                className="btn-fill"
                variant=""
                onClick={() => createLocationTypes('save')}
                // onClick={createLocationTypes}
              >
                {/* Same as */}
                Save Place
              </Button>
            </div>
          </Modal.Footer>
        </Modal>
      </Col>

      <Button variant="" className="btn btn-opacity" onClick={props.onClick}>
        <img src={props.icon} alt="" /> {props.name}
      </Button>
    </>
  );
};

export default AddType;
