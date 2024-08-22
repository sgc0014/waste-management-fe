import { Header } from "@/Components";
import { CheckAccordion } from "@/Components/FormAccordion";
import { LayoutContainer } from "@/Containers";
import "@/Css/LocationTable.css";
import { containsForbiddenSymbols } from "@/Helper.js";
import {
  getSingleCollectionPolicy,
  saveSingleCollectionPolicy,
} from "@/Redux/Action/collectionPolicyAction";
import { KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";
import {
  Box,
  Card,
  Checkbox,
  Collapse,
  FormControl,
  FormControlLabel,
  FormGroup,
  Grid,
  MenuItem,
  Button as MuiButton,
  Radio,
  Select,
  Stack,
  styled,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";

import "bootstrap/dist/css/bootstrap.min.css";
import { useFormik } from "formik";
import { useEffect, useState } from "react";
import { Button, Col, Container, Form, Modal, Row } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import * as Yup from "yup";

function AddLocation(props) {
  const { t: translate } = useTranslation();
  const dispatch = useDispatch();
  let params = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { singleCollectionPolicy } = useSelector(
    (state) => state.collectionPolicyReducer
  );

  const validationSchema = Yup.object().shape({
    name: Yup.string()
      .required(translate("Name is required"))
      .matches(/^[a-zA-Z0-9 ]*$/, translate("Forbidden symbol detected")),
  });

  const formik = useFormik({
    initialValues: {
      name: "",
      distanceType: "meter",
      distance: "",
      time: "",
      timeType: "SECOND",
      collectionType: "PLANNED",
      fillLevel: "full",
      decreaseChange: 70,
      thresholdType: "NET",
      fromHours: "07",
      fromMinutes: "00",
      toHours: "07",
      toMinutes: "00",
      activeWeek: "",
      reportType: "collected",
    },
    validationSchema,
    onSubmit: (values) => {
      console.log(values);
      const finalData = {
        fill_level_collection_type: values.collectionType,
        fill_level_threshold_type: values.thresholdType,
        fill_level_value: values.decreaseChange,
        fill_level_unit: "%",
        fill_level_side: "DECREASE",
        vehicle_distance: values.distance,
        vehicle_distance_unit: values.distanceType,
        vehicle_duration: values.time,
        vehicle_duration_unit: values.timeType,
        driver_report: values.reportType,
        working_duration: convertToWorkingDuration(values),
      };

      dispatch(
        saveSingleCollectionPolicy(
          finalData,
          params?.id ? params?.id : null,
          () => {
            params?.id
              ? toast.success(translate("Policy updated successfully"))
              : toast.success(translate("Policy saved successfully"));
            navigate("/collection-policy/");
          }
        )
      );
    },
  });

  useEffect(() => {
    if (params?.id) {
      dispatch(getSingleCollectionPolicy(params?.id));
    } else {
      formik.resetForm();
    }
  }, [params?.id]);
  useEffect(() => {
    if (singleCollectionPolicy) {
      formik.setValues({
        collectionType: singleCollectionPolicy.fill_level_collection_type,
        thresholdType: singleCollectionPolicy.fill_level_threshold_type,
        decreaseChange: singleCollectionPolicy.fill_level_value,
        fill_level_unit: "%",
        fill_level_side: "DECREASE",
        distance: singleCollectionPolicy.vehicle_distance,
        distanceType: singleCollectionPolicy.vehicle_distance_unit,
        time: singleCollectionPolicy.vehicle_duration,
        timeType: singleCollectionPolicy.vehicle_duration_unit,
        reportType: singleCollectionPolicy.driver_report,
        ...convertFromWorkingDuration({
          working_duration: singleCollectionPolicy.working_duration,
        }),
      });
    }
  }, [singleCollectionPolicy]);

  function convertToWorkingDuration({
    fromHours,
    fromMinutes,
    toHours,
    toMinutes,
    activeWeek,
  }) {
    // Create a new Date object
    const date = new Date();

    // Set the start time
    date.setHours(parseInt(fromHours, 10));
    date.setMinutes(parseInt(fromMinutes, 10));
    const startTime = date.toISOString();

    // Set the end time
    date.setHours(parseInt(toHours, 10));
    date.setMinutes(parseInt(toMinutes, 10));
    const endTime = date.toISOString();

    // Convert the day of the week to uppercase
    const dayOfWeek = activeWeek.toUpperCase();

    // Return the working_duration object
    return {
      start_time: startTime,
      end_time: endTime,
      day_of_week: dayOfWeek,
    };
  }
  function convertFromWorkingDuration({ working_duration }) {
    const { start_time, end_time, day_of_week } = working_duration;

    // Parse the start time
    const startDate = new Date(start_time);
    const fromHours = String(startDate.getHours()).padStart(2, "0");
    const fromMinutes = String(startDate.getMinutes()).padStart(2, "0");

    // Parse the end time
    const endDate = new Date(end_time);
    const toHours = String(endDate.getHours()).padStart(2, "0");
    const toMinutes = String(endDate.getMinutes()).padStart(2, "0");

    // Convert the day of the week to proper case
    const activeWeek =
      day_of_week.charAt(0) + day_of_week.slice(1).toLowerCase();

    // Return the desired format
    return {
      fromHours,
      fromMinutes,
      toHours,
      toMinutes,
      activeWeek,
    };
  }

  const weekDays = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
  ];
  console.log(formik.errors);

  return (
    <LayoutContainer>
      <div className="dashboard-view">
        <Container fluid>
          <Row>
            <Col lg={12}>
              <Header />
            </Col>
          </Row>
          <Card elevation={1}>
            <Box mt={"15px"} p={"19px 26px 25px 39px"}>
              <Typography
                variant="h3"
                fontSize={"18px"}
                sx={{ marginBottom: "20px" }}
              >
                {params?.id
                  ? location.pathname.includes("view/")
                    ? translate("View Collection Policy")
                    : translate("Edit Collection Policy")
                  : translate("Add New Collection Policy")}
              </Typography>
              <hr style={{ color: "rgb(191 191 191)" }} />

              <Form onSubmit={formik.handleSubmit}>
                <Row>
                  <Col lg={12}>
                    <Form.Group className="mb-3">
                      <Form.Label>
                        {translate("Name")}
                        <span className="require-star">*</span>
                      </Form.Label>
                      <Form.Control
                        type="name"
                        placeholder={translate("Name_Here")}
                        value={formik.values.name}
                        onChange={(e) =>
                          formik.setFieldValue("name", e.target.value)
                        }
                        onBlur={formik.handleBlur}
                        isInvalid={formik.touched.name && !!formik.errors.name}
                      />
                      {formik.touched.name && !!formik.errors.name && (
                        <Typography
                          fontWeight={500}
                          sx={{ color: (theme) => theme.palette.error.main }}
                          fontSize={"small"}
                        >
                          {translate(formik.errors.name)}
                        </Typography>
                      )}
                    </Form.Group>
                  </Col>

                  <Col lg={12} style={{ marginTop: "26px" }}>
                    <Typography
                      fontWeight={500}
                      sx={{ color: (theme) => theme.palette.grey3.main }}
                      fontSize={"small"}
                    >
                      {translate("SET QUALIFIED SELECTION")}
                    </Typography>
                  </Col>
                  <Col lg={12}>
                    <hr style={{ color: "rgb(191 191 191)" }} />
                  </Col>
                  <Col lg={12}>
                    <CheckAccordion
                      isEdit={params?.id}
                      title={"Fill Level Decrease"}
                      ExpandView={
                        <>
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "start",
                              justifyContent: "space-between",
                              gap: 2,
                              p: 2,
                            }}
                          >
                            <Box
                              sx={{ display: "flex", flexDirection: "column" }}
                            >
                              <FormControlLabel
                                control={
                                  <Radio
                                    sx={{
                                      "&, &.Mui-checked": {
                                        color: "black",
                                      },
                                    }}
                                    size={"small"}
                                    name="collectionType"
                                    onBlur={formik.handleBlur}
                                    checked={
                                      formik.values.collectionType === "PLANNED"
                                    }
                                    onChange={(e) =>
                                      formik.setFieldValue(
                                        "collectionType",
                                        "PLANNED"
                                      )
                                    }
                                  />
                                }
                                label={
                                  <Box>
                                    <Typography
                                      sx={{
                                        color: (theme) =>
                                          theme.palette.black1.light,
                                      }}
                                      fontWeight={400}
                                    >
                                      {translate("Planned")}
                                    </Typography>
                                  </Box>
                                }
                              />
                              <FormControl
                                size="small"
                                sx={{
                                  m: 0,
                                  width: "120px",
                                  background: "#fff",
                                }}
                              >
                                <Select
                                  name="fillLevel"
                                  value={formik.values.fillLevel}
                                  onChange={formik.handleChange}
                                  onBlur={formik.handleBlur}
                                  MenuProps={{
                                    style: { zIndex: 35001 },
                                  }}
                                  inputProps={{
                                    style: { padding: "8px" },
                                  }}
                                  size="small"
                                >
                                  <MenuItem value={"full"}>Full</MenuItem>
                                  <MenuItem value={"empty"}>Empty</MenuItem>
                                </Select>
                              </FormControl>
                            </Box>
                            <FormControlLabel
                              control={
                                <Radio
                                  sx={{
                                    "&, &.Mui-checked": {
                                      color: "black",
                                    },
                                  }}
                                  size={"small"}
                                  checked={
                                    formik.values.collectionType ===
                                    "NOT_PLANNED"
                                  }
                                  onChange={(e) =>
                                    formik.setFieldValue(
                                      "collectionType",
                                      "NOT_PLANNED"
                                    )
                                  }
                                />
                              }
                              label={
                                <Box>
                                  <Typography
                                    sx={{
                                      color: (theme) =>
                                        theme.palette.black1.light,
                                    }}
                                    fontWeight={400}
                                  >
                                    {translate("Not Planned")}
                                  </Typography>
                                </Box>
                              }
                            />

                            <Box
                              sx={{
                                display: "flex",
                                flexDirection: "column",
                                padding: "8px",
                              }}
                            >
                              <Typography variant="body1">
                                Decrease Change
                              </Typography>
                              <Box
                                sx={{
                                  display: "flex",
                                  padding: "6px",
                                  gap: "7px",
                                }}
                              >
                                <TextField
                                  size="small"
                                  type="number"
                                  name="decreaseChange"
                                  value={formik.values.decreaseChange}
                                  onChange={formik.handleChange}
                                  onBlur={formik.handleBlur}
                                  inputProps={{
                                    style: {
                                      height: "24px",
                                      width: "47px",
                                      backgroundColor: "#fff",
                                      padding: "8px",
                                    },
                                  }}
                                />

                                <ToggleButtonGroup
                                  value={formik.values.thresholdType}
                                  onChange={(e) =>
                                    formik.setFieldValue(
                                      "thresholdType",
                                      e.target.value
                                    )
                                  }
                                  exclusive
                                  aria-label="change type"
                                  color="primary"
                                >
                                  <ToggleButton
                                    sx={{ height: "40px" }}
                                    value="%"
                                    aria-label="percentage"
                                    color="primary"
                                  >
                                    (%)
                                  </ToggleButton>
                                  <ToggleButton
                                    sx={{ height: "40px" }}
                                    value="NET"
                                    aria-label="net"
                                    color="primary"
                                  >
                                    Net
                                  </ToggleButton>
                                </ToggleButtonGroup>
                              </Box>
                            </Box>
                          </Box>
                          <Box
                            display={"flex"}
                            justifyContent={"end"}
                            width={"100%"}
                          >
                            <MuiButton
                              variant="contained"
                              color="primary"
                              sx={{
                                mt: 2,
                                minWidth: "170px",
                              }}
                            >
                              + Add New Rule
                            </MuiButton>
                          </Box>
                        </>
                      }
                    />
                  </Col>
                  <Col lg={12}>
                    <hr style={{ color: "rgb(191 191 191)" }} />
                  </Col>
                  <Col lg={12}>
                    <CheckAccordion
                      isEdit={params?.id}
                      title={"Vehicle Distance from Container"}
                      ExpandView={
                        <Box
                          borderRadius={"7px"}
                          padding={"20px"}
                          sx={{ background: "#F5F8FA" }}
                          display={"flex"}
                          alignItems={"center"}
                          gap={"15px"}
                        >
                          <TextField
                            name="distance"
                            value={formik.values.distance}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            size="small"
                            inputProps={{
                              style: {
                                height: "21px",
                                width: "69px",
                                backgroundColor: "#fff",
                                padding: "8px",
                              },
                            }}
                          />
                          <FormControl
                            size="small"
                            sx={{ m: 0, width: "93px", background: "#fff" }}
                          >
                            <Select
                              name="distanceType"
                              value={formik.values.distanceType}
                              onChange={formik.handleChange}
                              onBlur={formik.handleBlur}
                              MenuProps={{
                                style: { zIndex: 35001 },
                              }}
                              inputProps={{
                                style: { padding: "8px" },
                              }}
                            >
                              <MenuItem value={"METER"}>Meter</MenuItem>
                              <MenuItem value={"KILOMETER"}>KM</MenuItem>
                            </Select>
                          </FormControl>
                        </Box>
                      }
                    />
                  </Col>
                  <Col lg={12}>
                    <hr style={{ color: "rgb(191 191 191)" }} />
                  </Col>
                  <Col lg={12}>
                    <CheckAccordion
                      isEdit={params?.id}
                      title={"Vehicle Stop Time next to Container"}
                      ExpandView={
                        <Box
                          borderRadius={"7px"}
                          padding={"20px"}
                          sx={{ background: "#F5F8FA" }}
                          display={"flex"}
                          alignItems={"center"}
                          gap={"15px"}
                        >
                          <TextField
                            size="small"
                            name="time"
                            value={formik.values.time}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            inputProps={{
                              style: {
                                height: "21px",
                                width: "69px",
                                backgroundColor: "#fff",
                                padding: "8px",
                              },
                            }}
                          />
                          <FormControl
                            size="small"
                            sx={{ m: 0, width: "93px", background: "#fff" }}
                          >
                            <Select
                              name="timeType"
                              value={formik.values.timeType}
                              onChange={formik.handleChange}
                              onBlur={formik.handleBlur}
                              MenuProps={{
                                style: { zIndex: 35001 },
                              }}
                              inputProps={{
                                style: { padding: "8px" },
                              }}
                            >
                              <MenuItem value={"SECOND"}>Sec</MenuItem>
                              <MenuItem value={"MINUTE"}>Min</MenuItem>
                            </Select>
                          </FormControl>
                        </Box>
                      }
                    />
                  </Col>
                  <Col lg={12}>
                    <hr style={{ color: "rgb(191 191 191)" }} />
                  </Col>
                  <Col lg={12}>
                    <CheckAccordion
                      isEdit={params?.id}
                      title={"Driver Report"}
                      ExpandView={
                        <Box
                          borderRadius={"7px"}
                          padding={"20px"}
                          sx={{ background: "#F5F8FA" }}
                        >
                          <FormGroup sx={{ flexDirection: "row" }}>
                            <FormControlLabel
                              control={
                                <Radio
                                  sx={{
                                    "&, &.Mui-checked": {
                                      color: "black",
                                    },
                                  }}
                                  size={"small"}
                                  checked={
                                    formik.values.reportType === "COLLECTED"
                                  }
                                  onChange={(e) =>
                                    formik.setFieldValue(
                                      "reportType",
                                      "COLLECTED"
                                    )
                                  }
                                />
                              }
                              label={
                                <Box>
                                  <Typography
                                    sx={{ color: "black", padding: "1px" }}
                                    fontSize={"13px"}
                                  >
                                    {translate("Collected")}
                                  </Typography>
                                </Box>
                              }
                            />
                            <FormControlLabel
                              control={
                                <Radio
                                  sx={{
                                    "&, &.Mui-checked": {
                                      color: "black",
                                    },
                                  }}
                                  size={"small"}
                                  checked={
                                    formik.values.reportType ===
                                    " NOT_COLLECTED"
                                  }
                                  onChange={(e) =>
                                    formik.setFieldValue(
                                      "reportType",
                                      " NOT_COLLECTED"
                                    )
                                  }
                                />
                              }
                              label={
                                <Box>
                                  <Typography
                                    sx={{ color: "black", padding: "1px" }}
                                    fontSize={"13px"}
                                  >
                                    {translate("Not Collected")}
                                  </Typography>
                                </Box>
                              }
                            />
                            <FormControlLabel
                              control={
                                <Radio
                                  sx={{
                                    "&, &.Mui-checked": {
                                      color: "black",
                                    },
                                  }}
                                  size={"small"}
                                  checked={formik.values.reportType === "ANY"}
                                  onChange={(e) =>
                                    formik.setFieldValue("reportType", "ANY")
                                  }
                                />
                              }
                              label={
                                <Box>
                                  <Typography
                                    sx={{
                                      color: "black2.main",
                                      padding: "1px",
                                    }}
                                    fontSize={"13px"}
                                  >
                                    {translate("Any Reason")}
                                  </Typography>
                                </Box>
                              }
                            />
                          </FormGroup>
                        </Box>
                      }
                    />
                  </Col>
                  <Col lg={12}>
                    <hr style={{ color: "rgb(191 191 191)" }} />
                  </Col>
                  <Col lg={12}>
                    <CheckAccordion
                      isEdit={params?.id}
                      title={"Days & Working Hours"}
                      ExpandView={
                        <>
                          {weekDays.map((day, index) => (
                            <Box
                              borderRadius={"7px"}
                              padding={"20px"}
                              sx={{ background: "#F5F8FA" }}
                              mb={"10px"}
                            >
                              <WorkingHoursSelector
                                key={day}
                                day={day}
                                activeWeek={formik.values.activeWeek}
                                setActiveWeek={(value) =>
                                  formik.setFieldValue("activeWeek", value)
                                }
                                fromHours={formik.values.fromHours}
                                setFromHours={(value) =>
                                  formik.setFieldValue("fromHours", value)
                                }
                                fromMinutes={formik.values.fromMinutes}
                                setFromMinutes={(value) =>
                                  formik.setFieldValue("fromMinutes", value)
                                }
                                toHours={formik.values.toHours}
                                setToHours={(value) =>
                                  formik.setFieldValue("toHours", value)
                                }
                                toMinutes={formik.values.toMinutes}
                                setToMinutes={(value) =>
                                  formik.setFieldValue("toMinutes", value)
                                }
                              />
                            </Box>
                          ))}
                        </>
                      }
                    />
                  </Col>
                  <Col lg={12}>
                    <hr style={{ color: "rgb(191 191 191)" }} />
                  </Col>
                </Row>
                <Box
                  mt={"15px"}
                  display={"flex"}
                  justifyContent={"space-between"}
                  alignItems={"center"}
                >
                  <Button
                    className="btn-null"
                    variant=""
                    onClick={() => {
                      navigate("/collection-policy/");
                    }}
                  >
                    {translate("Cancel")}
                  </Button>
                  {!location.pathname.includes("view/") && (
                    <Button className="btn-fill" variant="" type="submit">
                      {translate("Set")}
                    </Button>
                  )}
                </Box>
              </Form>
            </Box>
          </Card>
        </Container>
      </div>
    </LayoutContainer>
  );
}

const WorkingHoursSelector = ({
  fromHours,
  setFromHours,
  fromMinutes,
  setFromMinutes,
  toHours,
  setToHours,
  toMinutes,
  setToMinutes,
  activeWeek,
  setActiveWeek,
  day,
}) => {
  const { t: translate } = useTranslation();

  return (
    <Grid container alignItems="center" spacing={1}>
      <Grid xs={3} item>
        <FormControlLabel
          sx={{
            flexDirection: "row",
            marginRight: 0,
            marginLeft: "0",
            justifyContent: "space-between",
          }}
          control={
            <BpCheckbox
              checked={day === activeWeek}
              onClick={() => setActiveWeek(day)}
            />
          }
          label={<Typography fontWeight={400}>{translate(day)}</Typography>}
        />
      </Grid>

      <Grid xs={9} container alignItems="center" item>
        <Grid xs={4} item>
          <Typography fontSize={"14px"} variant="body1">
            Set Working Hours
          </Typography>
        </Grid>
        <Grid xs={4} container item alignItems="center" spacing={1}>
          <Grid xs={12} item>
            <Typography variant="body2">FROM</Typography>
          </Grid>
          <Grid xs={4} item>
            <TextField
              select
              value={fromHours}
              onChange={(e) => setFromHours(e.target.value)}
              variant="outlined"
              size="small"
              style={{ width: "70px" }}
              SelectProps={{
                native: true,
              }}
            >
              {[...Array(24)].map((_, i) => (
                <option key={i} value={i.toString().padStart(2, "0")}>
                  {i.toString().padStart(2, "0")}
                </option>
              ))}
            </TextField>
          </Grid>
          <Grid xs={2} item>
            <Typography sx={{ marginLeft: "4px" }} variant="body1">
              :
            </Typography>
          </Grid>
          <Grid xs={4} item>
            <TextField
              select
              value={fromMinutes}
              onChange={(e) => setFromMinutes(e.target.value)}
              variant="outlined"
              size="small"
              style={{ width: "70px" }}
              SelectProps={{
                native: true,
              }}
            >
              {["00", "15", "30", "45"].map((minute) => (
                <option key={minute} value={minute}>
                  {minute}
                </option>
              ))}
            </TextField>
          </Grid>
        </Grid>

        <Grid xs={4} container item alignItems="center" spacing={1}>
          <Grid xs={12} item>
            <Typography variant="body2">TO</Typography>
          </Grid>
          <Grid xs={4} item>
            <TextField
              select
              value={toHours}
              onChange={(e) => setToHours(e.target.value)}
              variant="outlined"
              size="small"
              style={{ width: "70px" }}
              SelectProps={{
                native: true,
              }}
            >
              {[...Array(24)].map((_, i) => (
                <option key={i} value={i.toString().padStart(2, "0")}>
                  {i.toString().padStart(2, "0")}
                </option>
              ))}
            </TextField>
          </Grid>
          <Grid xs={2} item>
            <Typography sx={{ marginLeft: "4px" }} variant="body1">
              :
            </Typography>
          </Grid>
          <Grid xs={4} item>
            <TextField
              select
              value={toMinutes}
              onChange={(e) => setToMinutes(e.target.value)}
              variant="outlined"
              size="small"
              style={{ width: "70px" }}
              SelectProps={{
                native: true,
              }}
            >
              {["00", "15", "30", "45"].map((minute) => (
                <option key={minute} value={minute}>
                  {minute}
                </option>
              ))}
            </TextField>
          </Grid>
        </Grid>
      </Grid>
    </Grid>
  );
};



const BpIcon = styled("span")(({ theme }) => ({
  borderRadius: 3,
  width: 16,
  height: 16,
  boxShadow:
    theme.palette.mode === "dark"
      ? "0 0 0 1px rgb(16 22 26 / 40%)"
      : "inset 0 0 0 1px rgba(16,22,26,.2), inset 0 -1px 0 rgba(16,22,26,.1)",
  backgroundColor: theme.palette.mode === "dark" ? "#394b59" : "#f5f8fa",
  backgroundImage:
    theme.palette.mode === "dark"
      ? "linear-gradient(180deg,hsla(0,0%,100%,.05),hsla(0,0%,100%,0))"
      : "linear-gradient(180deg,hsla(0,0%,100%,.8),hsla(0,0%,100%,0))",
  ".Mui-focusVisible &": {
    outline: "2px auto #7239EA",
    outlineOffset: 2,
  },
  "input:hover ~ &": {
    backgroundColor: theme.palette.mode === "dark" ? "#30404d" : "#ebf1f5",
  },
  "input:disabled ~ &": {
    boxShadow: "none",
    background:
      theme.palette.mode === "dark"
        ? "rgba(57,75,89,.5)"
        : "rgba(206,217,224,.5)",
  },
}));

const BpCheckedIcon = styled(BpIcon)({
  backgroundColor: "#7239EA",
  backgroundImage:
    "linear-gradient(180deg,hsla(0,0%,100%,.1),hsla(0,0%,100%,0))",
  "&::before": {
    display: "block",
    width: 16,
    height: 16,
    backgroundImage:
      "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath" +
      " fill-rule='evenodd' clip-rule='evenodd' d='M12 5c-.28 0-.53.11-.71.29L7 9.59l-2.29-2.3a1.003 " +
      "1.003 0 00-1.42 1.42l3 3c.18.18.43.29.71.29s.53-.11.71-.29l5-5A1.003 1.003 0 0012 5z' fill='%23fff'/%3E%3C/svg%3E\")",
    content: '""',
  },
  "input:hover ~ &": {
    backgroundColor: "#7239EA",
  },
});

// Inspired by blueprintjs
function BpCheckbox(props) {
  return (
    <Checkbox
      sx={{
        "&:hover": { bgcolor: "transparent" },
      }}
      disableRipple
      color="default"
      checkedIcon={<BpCheckedIcon />}
      icon={<BpIcon />}
      inputProps={{ "aria-label": "Checkbox demo" }}
      {...props}
    />
  );
}
export default AddLocation;
