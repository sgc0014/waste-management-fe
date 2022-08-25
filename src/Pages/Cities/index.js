import React from "react";
import {
  Col,
  Row,
  Form,
  Container,
  Button,
  Nav,
  Modal,
  Table,
  Badge,
  Dropdown,
  Pagination,
} from "react-bootstrap";

import Header from "../../Components/Header";
import { MdOutlineAdd } from "react-icons/md";
import { BiSearch } from "react-icons/bi";
import { AiOutlineSetting } from "react-icons/ai";
import { RiDeleteBin6Line } from "react-icons/ri";
import { FiChevronRight } from "react-icons/fi";
import { MdChevronLeft } from "react-icons/md";
import locationIcon from '../../assets/images/location-icon.svg'


import "../../Css/Cities.css";

function Cities(props) {
  const { show, handleClose, handleShow } = props;

  return (
    <>
      <div className="dashboard-view">

        <Container fluid>
          <Row>
            <Col lg={12}>
              <Header />
            </Col>
            <Col lg={12}>
              <Modal
                className="new-wastemgmt-model"
                show={show}
                onHide={handleClose}
              >
                <Modal.Header closeButton>
                  <Modal.Title>New Vehicle</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Form>
                    <Row>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Vehicle Name<span className="require-star">*</span>
                          </Form.Label>
                          <Form.Control type="name" placeholder="" />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Type <span className="require-star">*</span>
                          </Form.Label>
                          <Form.Select>
                            <option>Default select</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            License Plate
                            <span className="require-star">*</span>
                          </Form.Label>
                          <Form.Control type="name" placeholder="" />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Serial Number<span className="require-star">*</span>
                          </Form.Label>
                          <Form.Control type="name" placeholder="" />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Link City <span className="require-star">*</span>
                          </Form.Label>
                          <Form.Select>
                            <option>Default select</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>Link Customer</Form.Label>
                          <Form.Control type="name" placeholder="" />
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Status <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Select>
                            <option>Default select</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col lg={6}>
                        <Form.Group className="mb-3" controlId="">
                          <Form.Label>
                            Link Bin Type{" "}
                            <span className="require-star">*</span>{" "}
                          </Form.Label>
                          <Form.Select>
                            <option>Default select</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <div className="custom-input-box">
                        <Row>
                          <Col lg={6}>
                            <Form.Group className="mb-3" controlId="">
                              <Form.Label>
                                Link Depots
                                <span className="require-star">*</span>{" "}
                              </Form.Label>
                              <Form.Select>
                                <option>Default select</option>
                              </Form.Select>
                            </Form.Group>
                          </Col>
                          <Col lg={6}>
                            <Form.Group className="mb-3" controlId="">
                              <Form.Label>
                                Link Waste Stations{" "}
                                <span className="require-star">*</span>{" "}
                              </Form.Label>
                              <Form.Select>
                                <option>Default select</option>
                              </Form.Select>
                            </Form.Group>
                          </Col>
                        </Row>
                      </div>
                      <p class="model-fields-title">Driver Information</p>
                      <Col lg={6}>
                        <Form.Group className="my-4" controlId="">
                          <Form.Label>
                            Select Driver
                            <span className="require-star">*</span>
                          </Form.Label>
                          <Form.Select className="custom-select">
                            <option>Default select</option>
                          </Form.Select>
                          <Form.Text className="text-muted">
                            <Nav.Link>
                              <MdOutlineAdd /> add new diver
                            </Nav.Link>
                          </Form.Text>
                        </Form.Group>
                      </Col>
                      <Row className="mb-3">
                        <Col lg={4}>
                          <div className="working-schedule-text">
                            <p>Schedule - Working Days/ Hours</p>
                          </div>
                        </Col>
                        <Col lg={8}>
                          <Form.Group className="mb-3 
                          " controlId="">
                            <Form.Select>
                              <option>Default select</option>
                            </Form.Select>
                          </Form.Group>
                        </Col>
                      </Row>
                      <Row>
                        <Col lg={12}>
                          <div className="schedule-sheet">
                            <Row>
                              <Col lg={3}>
                                <h5 className="schedule-sheet-title">
                                  Working Day
                                </h5>
                              </Col>
                              <Col lg={9}>
                                <h5 className="schedule-sheet-title">
                                  Working Hours
                                </h5>
                              </Col>
                            </Row>
                            <Row className="align-items-center my-3">
                              <Col lg={3}>
                                <div className="working-days-list">
                                  <Form.Check
                                    aria-label="option 1"
                                    label="Sunday"
                                  />
                                </div>
                              </Col>
                              <Col lg={9}>
                                <div className="working-time-slot">
                                  <Form.Group controlId="">
                                    <Form.Label>From</Form.Label>

                                    <Form.Control type="time" placeholder="" />
                                  </Form.Group>
                                  <Form.Group>
                                    <Form.Label>To</Form.Label>

                                    <Form.Control type="time" placeholder=" " />
                                  </Form.Group>

                                  <Nav.Link className="working-days-split-link">
                                    Split Services <FiChevronRight />
                                  </Nav.Link>
                                </div>
                              </Col>
                            </Row>
                            <Row className="align-items-center my-3">
                              <Col lg={3}>
                                <div className="working-days-list">
                                  <Form.Check
                                    aria-label="option 1"
                                    label="Monday"
                                  />
                                </div>
                              </Col>
                              <Col lg={9}>
                                <div className="working-time-slot">
                                  <Form.Group controlId="">
                                    <Form.Label>from</Form.Label>

                                    <Form.Control type="time" placeholder="" />
                                  </Form.Group>
                                  <Form.Group>
                                    <Form.Label>to</Form.Label>

                                    <Form.Control type="time" placeholder=" " />
                                  </Form.Group>
                                  <Form.Group>
                                    <Form.Label>and</Form.Label>

                                    <Form.Control type="time" placeholder=" " />
                                  </Form.Group>
                                  <Form.Group>
                                    <Form.Label>to</Form.Label>

                                    <Form.Control type="time" placeholder=" " />
                                  </Form.Group>
                                  <Nav.Link className="working-days-split-link">
                                    <MdChevronLeft /> continuous service
                                  </Nav.Link>
                                </div>
                              </Col>
                            </Row>
                            <Row className="align-items-center my-3">
                              <Col lg={3}>
                                <div className="working-days-list">
                                  <Form.Check
                                    aria-label="option 1"
                                    label="Tuesday"
                                  />
                                </div>
                              </Col>
                              <Col lg={9}>
                                <div className="working-time-slot">
                                  <Form.Group controlId="">
                                    <Form.Label>From</Form.Label>

                                    <Form.Control type="time" placeholder="" />
                                  </Form.Group>
                                  <Form.Group>
                                    <Form.Label>To</Form.Label>

                                    <Form.Control type="time" placeholder=" " />
                                  </Form.Group>

                                  <Nav.Link className="working-days-split-link">
                                    Split Services <FiChevronRight />
                                  </Nav.Link>
                                </div>
                              </Col>
                            </Row>
                            <Row className="align-items-center my-3">
                              <Col lg={3}>
                                <div className="working-days-list">
                                  <Form.Check
                                    aria-label="option 1"
                                    label="Wednesday"
                                  />
                                </div>
                              </Col>
                              <Col lg={9}>
                                <div className="working-time-slot">
                                  <Form.Group controlId="">
                                    <Form.Label>From</Form.Label>

                                    <Form.Control type="time" placeholder="" />
                                  </Form.Group>
                                  <Form.Group>
                                    <Form.Label>To</Form.Label>

                                    <Form.Control type="time" placeholder=" " />
                                  </Form.Group>

                                  <Nav.Link className="working-days-split-link">
                                    Split Services <FiChevronRight />
                                  </Nav.Link>
                                </div>
                              </Col>
                            </Row>
                            <Row className="align-items-center my-3">
                              <Col lg={3}>
                                <div className="working-days-list">
                                  <Form.Check
                                    aria-label="option 1"
                                    label="Sunday"
                                  />
                                </div>
                              </Col>
                              <Col lg={9}>
                                <div className="working-time-slot">
                                  <Form.Group controlId="">
                                    <Form.Label>From</Form.Label>

                                    <Form.Control type="time" placeholder="" />
                                  </Form.Group>
                                  <Form.Group>
                                    <Form.Label>To</Form.Label>

                                    <Form.Control type="time" placeholder=" " />
                                  </Form.Group>

                                  <Nav.Link className="working-days-split-link">
                                    Split Services <FiChevronRight />
                                  </Nav.Link>
                                </div>
                              </Col>
                            </Row>
                            <Row className="align-items-center my-3">
                              <Col lg={3}>
                                <div className="working-days-list">
                                  <Form.Check
                                    aria-label="option 1"
                                    label="Thursday"
                                  />
                                </div>
                              </Col>
                              <Col lg={9}>
                                <div className="working-time-slot">
                                  <Form.Group controlId="">
                                    <Form.Label>From</Form.Label>

                                    <Form.Control type="time" placeholder="" />
                                  </Form.Group>
                                  <Form.Group>
                                    <Form.Label>To</Form.Label>

                                    <Form.Control type="time" placeholder=" " />
                                  </Form.Group>

                                  <Nav.Link className="working-days-split-link">
                                    Split Services <FiChevronRight />
                                  </Nav.Link>
                                </div>
                              </Col>
                            </Row>
                            <Row className="align-items-center my-3">
                              <Col lg={3}>
                                <div className="working-days-list">
                                  <Form.Check
                                    aria-label="option 1"
                                    label="Friday"
                                  />
                                </div>
                              </Col>
                              <Col lg={9}>
                                <div className="working-time-slot">
                                  <Form.Group controlId="">
                                    <Form.Label>From</Form.Label>

                                    <Form.Control type="time" placeholder="" />
                                  </Form.Group>
                                  <Form.Group>
                                    <Form.Label>To</Form.Label>

                                    <Form.Control type="time" placeholder=" " />
                                  </Form.Group>

                                  <Nav.Link className="working-days-split-link">
                                    Split Services <FiChevronRight />
                                  </Nav.Link>
                                </div>
                              </Col>
                            </Row>
                            <Row className="align-items-center my-3">
                              <Col lg={3}>
                                <div className="working-days-list">
                                  <Form.Check
                                    aria-label="option 1"
                                    label="Saturday"
                                  />
                                </div>
                              </Col>
                              <Col lg={9}>
                                <div className="working-time-slot">
                                  <Form.Group controlId="">
                                    <Form.Label>From</Form.Label>

                                    <Form.Control type="time" placeholder="" />
                                  </Form.Group>
                                  <Form.Group>
                                    <Form.Label>To</Form.Label>

                                    <Form.Control type="time" placeholder=" " />
                                  </Form.Group>

                                  <Nav.Link className="working-days-split-link">
                                    Split Services <FiChevronRight />
                                  </Nav.Link>
                                </div>
                              </Col>
                            </Row>
                            <Row className="align-items-center my-3">
                              <Col lg={3}>
                                <div className="working-days-list">
                                  <Form.Check
                                    aria-label="option 1"
                                    label="Select All"
                                  />
                                </div>
                              </Col>
                            </Row>
                            <Row>
                              <Col lg={5}>
                                <div className="working-schedule-selected">
                                  <h6>Your Selection:</h6>
                                  <p>Sat to Sun: 09:00 - 17:00</p>
                                  <p>Mon: 09:00-12:00 and 15:00 - 17:00</p>

                                  <Button className="btn save-dark" variant="">
                                    Save
                                  </Button>
                                </div>
                              </Col>
                            </Row>
                          </div>
                        </Col>
                      </Row>
                    </Row>
                  </Form>
                </Modal.Body>
                <Modal.Footer>
                  <div className="model-footer-left">
                    <Button
                      className="btn-null"
                      variant=""
                      onClick={handleClose}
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
                      onClick={handleClose}
                    >
                      Save Place
                    </Button>
                  </div>
                </Modal.Footer>
              </Modal>
            </Col>
          </Row>

          <Row className="mt-3">
            <Col lg={3}>
              <div className="zone-list-wrp cities-list-wrp">
                <div className="zone-top">
                  <Form.Group className="search-box" controlId="">
                    <BiSearch />
                    <Form.Control type="search" placeholder="Search" />
                  </Form.Group>
                  <Button className="zone-btn" onClick={handleShow}>+ Add Zone</Button>

                </div>
                <div className="zone-list">
                  <ul className="zone-list-data">
                    <li>
                      <div className="left-items">
                        <Form.Check aria-label="option 1" />
                        <p>CITY Name</p>
                      </div>

                    </li>
                    <li>
                      <div className="left-items">
                        <Form.Check aria-label="option 1" />
                        <p>Zone A</p>
                      </div>
                      <div className="right-items">
                        <Nav.Link>
                          <AiOutlineSetting />
                        </Nav.Link>
                        <Nav.Link>
                          <RiDeleteBin6Line />
                        </Nav.Link>
                      </div>
                    </li>
                    <li>
                      <div className="left-items">
                        <Form.Check aria-label="option 1" />
                        <p>Zone A</p>
                      </div>
                      <div className="right-items">
                        <Nav.Link>
                          <AiOutlineSetting />
                        </Nav.Link>
                        <Nav.Link>
                          <RiDeleteBin6Line />
                        </Nav.Link>
                      </div>
                    </li>
                    <li>
                      <div className="left-items">
                        <Form.Check aria-label="option 1" />
                        <p>Zone A</p>
                      </div>
                      <div className="right-items">
                        <Nav.Link>
                          <AiOutlineSetting />
                        </Nav.Link>
                        <Nav.Link>
                          <RiDeleteBin6Line />
                        </Nav.Link>
                      </div>
                    </li>
                    <li>
                      <div className="left-items">
                        <Form.Check aria-label="option 1" />
                        <p>Zone A</p>
                      </div>
                      <div className="right-items">
                        <Nav.Link>
                          <AiOutlineSetting />
                        </Nav.Link>
                        <Nav.Link>
                          <RiDeleteBin6Line />
                        </Nav.Link>
                      </div>
                    </li>
                    <li>
                      <div className="left-items">
                        <Form.Check aria-label="option 1" />
                        <p>Zone A</p>
                      </div>
                      <div className="right-items">
                        <Nav.Link>
                          <AiOutlineSetting />
                        </Nav.Link>
                        <Nav.Link>
                          <RiDeleteBin6Line />
                        </Nav.Link>
                      </div>
                    </li>
                    <li>
                      <div className="left-items">
                        <Form.Check aria-label="option 1" />
                        <p>Zone A</p>
                      </div>
                      <div className="right-items">
                        <Nav.Link>
                          <AiOutlineSetting />
                        </Nav.Link>
                        <Nav.Link>
                          <RiDeleteBin6Line />
                        </Nav.Link>
                      </div>
                    </li>
                    <li>
                      <div className="left-items">
                        <Form.Check aria-label="option 1" />
                        <p>Zone A</p>
                      </div>
                      <div className="right-items">
                        <Nav.Link>
                          <AiOutlineSetting />
                        </Nav.Link>
                        <Nav.Link>
                          <RiDeleteBin6Line />
                        </Nav.Link>
                      </div>
                    </li>
                  </ul>
                </div>
                <div className="zone-pagination">
                  <div className="pagination-left">
                    <p className="total-zone"></p>
                  </div>
                  <div className="pagination-right">
                    <Pagination>
                      <Pagination.Item>Previous</Pagination.Item>
                      <Pagination.Item>{1}</Pagination.Item>
                      <Pagination.Item active>{2}</Pagination.Item>
                      <Pagination.Item>{3}</Pagination.Item>
                      <Pagination.Item>Next</Pagination.Item>
                    </Pagination>
                  </div>
                </div>
              </div>
            </Col>
            <Col lg={9}>
              <Row>
                <Col lg={12}>
                  <div className="city-details-box">
                    <div className="city-details-wrp">
                      <div className="city-image">
                        <img src="https://i.postimg.cc/Kv5PrRpC/Rectangle-1.png" alt="" />
                      </div>
                      <div className="city-details-text">
                        <div className="city-location">
                          <div className="city-location-left">
                            <h3>London</h3>
                            <p><img src={locationIcon} alt="" /> London, UK</p>
                          </div>
                          <div className="city-location-right">
                            <Button className="city-location-btn-delete" variant="">Delete</Button>
                          </div>
                        </div>
                        <div className=""></div>
                      </div>
                    </div>
                  </div>
                </Col>
              </Row>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
}

export default Cities;







// import React from "react";
// import {
//   Col,
//   Row,
//   Form,
//   Container,
//   Button,
//   Nav,
//   Modal,
//   Table,
// } from "react-bootstrap";

// import FloatingLabel from "react-bootstrap/FloatingLabel";

// import { BiSearch } from "react-icons/bi";
// import { HiFilter } from "react-icons/hi";
// import { MdOutlineAdd } from "react-icons/md";

// import Header from "../../Components/Header";

// import "../../Css/Bins.css";

// function Cities(props) {
//   const { show, handleClose, handleShow } = props;

//   return (
//     <>
//       <div className="dashboard-view">
//         <Container fluid>
//           <Row>
//             <Col lg={12}>
//               <Header />
//             </Col>
//             <Col lg={12}>
//               <Modal
//                 className="new-wastemgmt-model"
//                 show={show}
//                 onHide={handleClose}
//               >
//                 <Modal.Header closeButton>
//                   <Modal.Title>New Bin Type</Modal.Title>
//                 </Modal.Header>
//                 <Modal.Body>
//                   <Form>
//                     <Row>
//                       <Col lg={6}>
//                         <Form.Group className="mb-3" controlId="">
//                           <Form.Label>
//                             Bin Type Name
//                             <span className="require-star">*</span>
//                           </Form.Label>
//                           <Form.Control type="name" placeholder="" />
//                         </Form.Group>
//                       </Col>
//                       <Col lg={6}>
//                         <Form.Group className="mb-3" controlId="">
//                           <Form.Label>
//                             Emplacement <span className="require-star">*</span>
//                           </Form.Label>
//                           <Form.Select>
//                             <option>Default select</option>
//                           </Form.Select>
//                         </Form.Group>
//                       </Col>

//                       <Col lg={6}>
//                         <Form.Group className="mb-3" controlId="">
//                           <Form.Label>
//                             Vehicle Coupling
//                             <span className="require-star">*</span>
//                           </Form.Label>
//                           <Form.Select>
//                             <option>Default select</option>
//                           </Form.Select>
//                         </Form.Group>
//                       </Col>
//                       <Col lg={6}>
//                         <Form.Group className="mb-3" controlId="">
//                           <Form.Label>
//                             Volume (L) <span className="require-star">*</span>
//                           </Form.Label>
//                           <Form.Control type="name" placeholder="" />
//                         </Form.Group>
//                       </Col>
//                       <Col lg={6}>
//                         <Form.Group className="mb-3" controlId="">
//                           <Form.Label>
//                             Waste Type <span className="require-star">*</span>
//                           </Form.Label>
//                           <Form.Select>
//                             <option>Default select</option>
//                           </Form.Select>
//                         </Form.Group>
//                       </Col>
//                       <Col lg={6}>
//                         <Form.Group className="mb-3" controlId="">
//                           <Form.Label>Waste Disposal Method</Form.Label>
//                           <Form.Select>
//                             <option>Default select</option>
//                           </Form.Select>
//                         </Form.Group>
//                       </Col>
//                     </Row>
//                   </Form>
//                 </Modal.Body>
//                 <Modal.Footer>
//                   <div className="model-footer-left">
//                     <Button
//                       className="btn-null"
//                       variant=""
//                       onClick={handleClose}
//                     >
//                       Cancel
//                     </Button>
//                   </div>
//                   <div className="model-footer-right">
//                     <Button className="btn-outline" variant="">
//                       Save & Add Another
//                     </Button>
//                     <Button
//                       className="btn-fill"
//                       variant=""
//                       onClick={handleClose}
//                     >
//                       Save Place
//                     </Button>
//                   </div>
//                 </Modal.Footer>
//               </Modal>
//             </Col>
//           </Row>

//           <Row className="mt-3">
//             <Col lg={12}></Col>
//           </Row>
//         </Container>
//       </div>
//     </>
//   );
// }

// export default Cities;
