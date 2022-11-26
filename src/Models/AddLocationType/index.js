// import React from "react";
import React, { useState, useMemo, useEffect } from "react";
import {
  Col,
  Row,
  Form,
  Container,
  Button,
  Nav,
  Modal,
  Table,
  // Pagination,
  Dropdown,
} from "react-bootstrap";
import FloatingLabel from "react-bootstrap/FloatingLabel";
// const index = () => {
//   return <div>index</div>;
// };

function AddLocationTypeN(props) {
  const [showDeleteModalLTN, setshowDeleteModalLTN] = useState(false);
  const handleDeleteModalCloseLTN = () => setshowDeleteModalLTN(false);
  if (props.locationType === "addtype") {
    setshowDeleteModalLTN(true);
  }
  return (
    <>
      <div>
        <Col lg={12}>
          <Modal
            className="new-wastemgmt-model"
            show={showDeleteModalLTN}
            onHide={handleDeleteModalCloseLTN}
          >
            <Modal.Header closeButton>
              <Modal.Title>Add First LocationType New</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Form>
                <Row>
                  <Col lg={6}>
                    <Form.Group className="mb-3" controlId="">
                      <Form.Label>
                        Location Type Name{" "}
                        <span className="require-star">*</span>{" "}
                      </Form.Label>
                      <Form.Control
                        type="text"
                        name="nameLocationType"
                        placeholder="Name Here"
                        // onChange={(e) => setnameLocationType(e.target.value)}
                        // value={nameLocationType}
                      />
                      <Form.Control.Feedback type="invalid">
                        {/* {errors.nameLocationType} */}
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                  <Col lg={6}>
                    <Form.Group className=" " controlId="">
                      <Form.Label>
                        Location Type Attribute{" "}
                        <span className="require-star">*</span>{" "}
                      </Form.Label>
                      <Form.Select
                        aria-label="Default select example"
                        // onChange={(e) => setlocationTypeAttribute(e.target.value)}
                      >
                        <option>Select Attribute </option>
                        <option value="Starting Point">
                              Starting Point
                            </option>
                            <option value="Ending Point">Ending Point</option>
                            <option value="Dumping Station">
                              Dumping Station
                            </option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col lg={12}>
                    <Form.Group className="mb-3" controlId="">
                      <Form.Label>
                        Description <span className="require-star">*</span>{" "}
                      </Form.Label>
                      <FloatingLabel controlId="floatingTextarea2">
                        <Form.Control
                          as="textarea"
                          placeholder="Short Description Here (50 words)"
                          style={{ height: "150px" }}
                          // onChange={(e) =>
                          //   setdescriptionLoationType(e.target.value)
                          // }
                        />
                      </FloatingLabel>
                    </Form.Group>
                  </Col>
                </Row>
              </Form>
            </Modal.Body>
            <Modal.Footer>
              <div className="model-footer-left">
                <Button
                  className="btn-null"
                  variant=""
                  onClick={handleDeleteModalCloseLTN}
                >
                  Cancel
                </Button>
              </div>
              <div className="model-footer-right">
                <Button className="btn-outline" variant="">
                  Save & Add Another
                </Button>
                <Button
                  className="btn-fill"
                  variant=""
                  // onClick={createLocationTypes}
                >
                  {/* Same as */}
                  Save Place
                </Button>
              </div>
            </Modal.Footer>
          </Modal>
        </Col>
      </div>
    </>
  );
}

export default AddLocationTypeN;
