import React from "react";
import { Col, Row, Form, Container, Button, Table } from "react-bootstrap";
import { MdOutlineAdd } from "react-icons/md";
import { BiSearch } from "react-icons/bi";
import Header from "../../Components/Header";
import LayoutContainer from "../../Containers/LayoutContainer";
import { useTranslation } from "react-i18next";

const Places = () => {
  const {t:translate} = useTranslation()

  return (
    <LayoutContainer>
      <div className="dashboard-view">
        <Container fluid>
          <Row>
            <Col lg={12}>
              <Header />
            </Col>
            <Col lg={12}>
              <div className="dashboard-table-box">
                <div className="table-top">
                  <div className="table-top-left">
                    <Form.Group
                      className="search-box"
                      controlId="formBasicEmail"
                    >
                      <BiSearch />
                      <Form.Control type="search" placeholder={translate("Search")} />
                    </Form.Group>
                  </div>
                  <div className="table-top-right">
                    <Button variant="" className="btn btn-opacity">
                      {" "}
                      {/* <HiFilter /> Filter */} Filter
                    </Button>
                    <Button variant="" className="btn btn-fill">
                      <MdOutlineAdd /> Add_Zone
                    </Button>
                  </div>
                </div>

                <div className="dashboard-table">
                  <p>Zone Table</p>
                  <Table responsive>
                    <thead>
                      <tr>
                        <th>
                          {" "}
                          <Form.Check
                            className="table-check-box"
                            aria-label="option 1"
                          />
                        </th>
                        <th>Name</th>
                        <th>Description(optional)</th>
                        <th>Added Date</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <Form.Check
                            className="table-check-box"
                            aria-label="option 1"
                          />
                        </td>
                        <td>Zone A</td>
                        <td>
                        <p className="description-data">
                          A description of the area can go here and of the
                          trucks that work there…
                          </p>
                        </td>
                        <td>22 July 2021</td>
                        <td>
                          <Form.Select aria-label="Default select example">
                            <option value="1">Action</option>
                          </Form.Select>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <Form.Check
                            className="table-check-box"
                            aria-label="option 1"
                          />
                        </td>
                        <td>Zone A</td>
                        <td>
                          A description of the area can go here and of the
                          trucks that work there…
                        </td>
                        <td>22 July 2021</td>
                        <td>
                          <Form.Select aria-label="Default select example">
                            <option value="1">Action</option>
                          </Form.Select>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <Form.Check
                            className="table-check-box"
                            aria-label="option 1"
                          />
                        </td>
                        <td>Zone A</td>
                        <td>
                          A description of the area can go here and of the
                          trucks that work there…
                        </td>
                        <td>22 July 2021</td>
                        <td>
                          <Form.Select aria-label="Default select example">
                            <option value="1">Action</option>
                          </Form.Select>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <Form.Check
                            className="table-check-box"
                            aria-label="option 1"
                          />
                        </td>
                        <td>Zone A</td>
                        <td>
                          A description of the area can go here and of the
                          trucks that work there…
                        </td>
                        <td>22 July 2021</td>
                        <td>
                          <Form.Select aria-label="Default select example">
                            <option value="1">Action</option>
                          </Form.Select>
                        </td>
                      </tr>
                    </tbody>
                  </Table>
                </div>
              </div>
            </Col>
          </Row>
          <Row>{/* <DataTable /> */}</Row>
        </Container>
      </div>
    </LayoutContainer>
  );
};

export default Places;
