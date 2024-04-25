import { Col, Form, Row } from "react-bootstrap";
import React from "react";
import SingleCalendarRangePicker from "@/Components/SingleCalendarRangePicker";
import { setAllFilter } from "@/Redux/Action/mapAction";
import { useDispatch, useSelector } from "react-redux";
import moment from "moment";
import { ClickAwayListener } from "@mui/material";

export const Filter = ({ onHide }) => {
  const dispatch = useDispatch();
  const {
    selectedDate: { dateFrom, dateTo },
  } = useSelector((state) => state.mapReducer);
  const applyFilter = () => {
    onHide();
  };

  function formatCheckInOutDate(date) {
    return moment(date).format("YYYY-MM-DD");
  }
  const handleClickAway = () => {
    onHide();
  };
  return (
    <ClickAwayListener onClickAway={handleClickAway}>
      <div className="filter-model filter-model-detail  mt-3">
        <div className="filter-header">
          <h3>Filter Options</h3>
        </div>
        <div className="filter-body">
          <Row>
            <Col lg={12} className="" style={{ marginBottom: "1.5rem" }}>
              <Form.Label>Created By</Form.Label>
              <Form.Select
                aria-label="Default select example"
                defaultValue={"Select"}
              >
                <option value="">Select Created By</option>
                <option value="">Select Created By</option>
                <option value="">Select Created By</option>
                <option value="">Select Created By</option>
                <option value="">Select Created By</option>
              </Form.Select>
            </Col>

            <Col lg={12} className="" style={{ marginBottom: "1.5rem" }}>
              <Form.Select
                aria-label="Default select example"
                defaultValue={"Select Customer "}
              >
                <option value="">Select </option>
                <option value="">Select </option>
                <option value="">Select </option>
                <option value="">Select </option>
                <option value="">Select </option>
              </Form.Select>
            </Col>

            <Col lg={12} className="" style={{ marginBottom: "1.5rem" }}>
              <Form.Label>City, Zone, Location</Form.Label>
              <Form.Select
                aria-label="Default select example"
                defaultValue={"Select Customer"}
              >
                <option value="">Select Customer</option>
                <option value="">Select Customer</option>
                <option value="">Select Customer</option>
                <option value="">Select Customer</option>
                <option value="">Select Customer</option>
              </Form.Select>
            </Col>

            <Col lg={12} className="" style={{ marginBottom: "1.5rem" }}>
              <Form.Select
                aria-label="Default select example"
                defaultValue={"Select Severity"}
              >
                <option value="">Select Severity</option>
                <option value="">Select Severity</option>
                <option value="">Select Severity</option>
                <option value="">Select Severity</option>
                <option value="">Select Severity</option>
                <option value="">Select Severity</option>
              </Form.Select>
            </Col>

            <Col
              lg={12}
              className="d-flex align-items-center"
              style={{ marginBottom: "1.5rem" }}
            >
              <SingleCalendarRangePicker
                dateFrom={dateFrom}
                dateTo={dateTo}
                label="Choose Period"
                onChange={(newValue) => {
                  if (newValue[0] && !newValue[1]) {
                    dispatch(
                      setAllFilter({
                        selectedDate: {
                          name: "2023",
                          dateFrom: formatCheckInOutDate(newValue[0]),
                          dateTo: formatCheckInOutDate(newValue[0]),
                        },
                      })
                    );
                  } else {
                    dispatch(
                      setAllFilter({
                        selectedDate: {
                          name: "2023",
                          dateFrom: formatCheckInOutDate(newValue[0]),
                          dateTo: formatCheckInOutDate(newValue[1]),
                        },
                      })
                    );
                  }
                }}
              />
            </Col>
          </Row>
        </div>
        <div className="filter-footer modal-footer">
          <div className="model-footer-left"></div>
          <div className="model-footer-right">
            <button type="button" className="btn-null btn">
              Reset
            </button>
            <button
              type="button"
              className="btn-fill btn"
              onClick={applyFilter}
            >
              Apply
            </button>
          </div>
        </div>
      </div>
    </ClickAwayListener>
  );
};
