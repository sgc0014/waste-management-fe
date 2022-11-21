import React from "react";
import { Row, Col, Container, Form, Button, Nav } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import Logo from "../../assets/images/logo.png";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../Css/Login.css";

function Register() {
  const navigate = useNavigate();
  // const [password, setPassword] = useState("");
  // const [email, setEmail] = useState("");
  // const [passwordError, setpasswordError] = useState("");
  // const [emailError, setemailError] = useState("");

  // const handleValidation = (event) => {
  //   let formIsValid = true;

  //   if (!email.match(/^\w+@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$/)) {
  //     formIsValid = false;
  //     setemailError("Email Not Valid");
  //     return false;
  //   } else {
  //     setemailError("");
  //     formIsValid = true;
  //   }

  //   if (!password.match(/^[a-zA-Z]{8,22}$/)) {
  //     formIsValid = false;
  //     setpasswordError(
  //       "Only Letters and length must best min 8 Chracters and Max 22 Chracters"
  //     );
  //     return false;
  //   } else {
  //     setpasswordError("");
  //     formIsValid = true;
  //   }

  //   return formIsValid;
  // };

  // const loginSubmit = (e) => {
  //   e.preventDefault();
  //   handleValidation();
  // };

  return (
    <>
      <div className="signup-page">
        <Container>
          <Row className="justify-content-center">
            <Col lg={6}>
              <div className="text-center">
                <img src={Logo} alt="Logo" style={{ width: "50%" }} />
                <h1 className="page-title">Sign Up</h1>
              </div>
              <Form>
                <Row>
                  <Col lg={12}>
                    <Form.Group className="mb-3" controlId="">
                      <Form.Label>
                        Email
                        <span className="require-star">*</span>{" "}
                      </Form.Label>
                      <Form.Control type="name" placeholder="" />
                    </Form.Group>
                  </Col>
                  <Col lg={6}>
                    <Form.Group className="mb-3" controlId="">
                      <Form.Label>
                        First Name <span className="require-star">*</span>{" "}
                      </Form.Label>
                      <Form.Control type="name" placeholder="" />
                    </Form.Group>
                  </Col>
                  <Col lg={6}>
                    <Form.Group className="mb-3" controlId="">
                      <Form.Label>
                        Last Name <span className="require-star">*</span>{" "}
                      </Form.Label>
                      <Form.Control type="name" placeholder="" />
                    </Form.Group>
                  </Col>
                  <Col lg={6}>
                    <Form.Group className="mb-3" controlId="">
                      <Form.Label>
                        Password <span className="require-star">*</span>{" "}
                      </Form.Label>
                      <Form.Control type="password" placeholder="" />
                    </Form.Group>
                  </Col>
                  <Col lg={6}>
                    <Form.Group className="mb-3" controlId="">
                      <Form.Label>
                        Confirm Password <span className="require-star">*</span>{" "}
                      </Form.Label>
                      <Form.Control type="password" placeholder="" />
                    </Form.Group>
                  </Col>
                  <Col lg={12}>
                    <Button
                      type="submit"
                      className="btn btn-fill btn-signup"
                      variant=""
                      onClick={() => navigate("/location")}
                    >
                      Sign Up
                    </Button>
                    <div className="forgot-password mt-3">
                      <p>
                        Already have an account{" "}
                        <Nav.Link onClick={() => navigate("/")}>
                          login here
                        </Nav.Link>
                      </p>
                    </div>
                  </Col>
                </Row>
              </Form>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
}
export default Register;
