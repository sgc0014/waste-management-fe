import React from "react";
import {
  Col,
  Row,
  Form,
  Container,
  Stack,
  Button,
  Nav,
  Navbar,
  NavLink,
  Modal,
} from "react-bootstrap";
import Map from "../../Components/Map/index_last";
import MapboxMap from "../../Components/Map/MapboxMap";
import { DisplayMapFC } from "../../Components/Map/DisplayMapFC";
import { IoNotificationsSharp } from "react-icons/io5";
import { MdOutlineAdd } from "react-icons/md";
import { RiBarChartLine } from "react-icons/ri";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import { BiSearch } from "react-icons/bi";
import { AiOutlineSetting } from "react-icons/ai";
import { RiDeleteBin6Line } from "react-icons/ri";
import { Wrapper } from "@googlemaps/react-wrapper";
import Header from "../../Components/Header";

const AddZone = (props) => {
  const { show, handleClose, handleShow } = props;
  const demo = {
    gmap2:
      '<iframe src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d65364585.55409236!2d83.7740099433532!3d-0.6795618449940207!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1660046979989!5m2!1sen!2sin" width="300" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>',
    gmap: '<iframe src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d125155.04303516205!2d77.63299624541332!3d11.400639083320366!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1660045610978!5m2!1sen!2sin" width="470" height="400" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>',
  };
  function Iframe(props) {
    return (
      <div
        dangerouslySetInnerHTML={{ __html: props.iframe ? props.iframe : "" }}
      />
    );
  }

  return (
    <div className="dashboard-view">
      <Container fluid>
        <Row>
          <Col lg={12}>
            <Header />
          </Col>
        </Row>
        <Row className="mt-3">
          <Col lg={4}>
            <div className="zone-list-wrp">
              <Form.Group className="search-box" controlId="">
                <BiSearch />
                <Form.Control type="search" placeholder="Search" />
              </Form.Group>
              <Button className="zone-btn"> Add Zone +</Button>
              <ul className="zone-list-data">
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
          </Col>
          <Col lg={8}>
            <div className="zone-map">
              <div className="zone-map-top">
                <Button type="button" className="view-zones-btn btn">
                  Zones A
                </Button>
                <Button type="button" className="view-control-btn btn">
                  Edit
                </Button>
                <Button type="button" className="view-control-btn btn">
                  Delete
                </Button>
              </div>

              <div className="mt-3">
                {/* map */}
                {/* <div id="map"></div> */}

                <MapboxMap />
                {/* <DisplayMapFC /> */}

                {/* <Iframe iframe={demo["gmap"]} allow="autoplay" /> */}
                {/* <Map /> */}
                <Wrapper
                  apiKey={"Q390QS9ASUCs73oK0R_IwiOoAjQMk-U4mW396Np_XH4"}
                ></Wrapper>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default AddZone;
