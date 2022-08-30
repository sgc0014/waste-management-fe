import React, { useState, useMemo, useEffect } from 'react';
import { Button } from 'react-bootstrap';

const AddType = (props) => {
  return (
    <>
      <Col lg={12}>
        <Modal
          className="new-wastemgmt-model"
          show={showDeleteModalLT}
          onHide={handleDeleteModalCloseLT}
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
                    {/* <small id="emailHelp" className="text-danger form-text">
                      {emailError}
                    </small> */}

                    {/* <Form.Control.Feedback type="invalid">
                      {errors.nameLocationType}
                    </Form.Control.Feedback> */}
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
                      value={descriptionLocationType}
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
              <Button className="btn-null" variant="" onClick={cancel}>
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
