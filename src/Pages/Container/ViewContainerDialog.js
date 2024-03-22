import React, { useEffect, useState } from "react";
import GoogleCustomMap from "../../Components/Map/GoogleCustomMap";
import Vector from "../../assets/images/Vector.png";
import { getLanguageBasedAlignmentTable, translate } from "../../helpers/common";
import {
  Add_CONTAINER,
  DELETE_SINGLE_CONTAINER_SUCCESS,
  REMOVE_CONTAINER,
} from "../../Redux/Action/types";
import { DeleteSingleContainer } from "../../API/Container/Container";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { CheckIsItAccessible } from "../../Helper";
import { CurrencyInput } from "../../Components/Currency";
import { Box, Checkbox, Divider, FormControlLabel, Typography } from "@mui/material";
import CustomMultiSelect from "@/Components/CustomMultiSelect/CustomMultiSelect";
export const ViewContainerDialog = (props) => {
  const dispatch = useDispatch();
  const data = props?.data;
  const coords = {
    lat: data?.latitude,
    lng: data?.longitude,
  };
  const { allContainers } = useSelector((state) => state.containerReducer);
  const address = data?.address;
  const geofenceRadius = data?.geofence_radius;
  const vehicle = [];
  data?.vehicles?.forEach((element) => {
    vehicle.push(element?.vehicle_name);
  });
  const customer = [];
  data?.customer?.forEach((element) => {
    customer.push(element?.customer_name);
  });

  const handleDelete = () => {
    let id = props?.data?.id;
    const deletedData = allContainers?.find((item) => item?.id === id);
    dispatch({ type: REMOVE_CONTAINER, payload: id });
    DeleteSingleContainer(id)
      .then((response) => {
        dispatch({
          type: DELETE_SINGLE_CONTAINER_SUCCESS,
          payload: response?.data?.results,
        });
        toast.success("Container delete successfully!!");
        props?.onHide();
      })
      .catch((error) => {
        dispatch({
          type: Add_CONTAINER,
          payload: deletedData,
        });
        toast.error("Something went wrong. Please try again!!");
      });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="popblock fade new-wastemgmt-model modal show"
      tabIndex="-1"
    >
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <div className="modal-title h4">{translate("View_Container")}</div>
            <button
              type="button"
              className="btn-close"
              aria-label="Close"
              style={localStorage.getItem('language') === "he" ? { margin: '0' } : {}}

              onClick={props?.onHide}
            ></button>
          </div>
          <div className="modal-body" dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}>
            <form className="">
              <div className="row">
                <div className="col-lg-6">
                  <div className="mb-3"  style={getLanguageBasedAlignmentTable()} >
                    <label className="form-label">
                      {translate("Container Name")}
                      <span className="require-star"></span>
                    </label>
                    <input
                      placeholder=""
                      type="text"
                      name="container_name"
                      id=""
                      className="form-control"
                      value={data?.container_name}
                    />
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="mb-3"  style={getLanguageBasedAlignmentTable()}>
                    <label className="form-label">
                      {translate("Type")}{" "}
                      <span className="require-star">*</span>{" "}
                    </label>
                    <input
                      placeholder=""
                      type="name"
                      readonly=""
                      id=""
                      className="form-control"
                      value={data?.container_type?.name}
                    />
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="mb-3"  style={getLanguageBasedAlignmentTable()}>
                    <label className="form-label">
                      {translate("Waste_Fraction")}
                      <span className="require-star">*</span>{" "}
                    </label>
                    <input
                      placeholder=""
                      type="name"
                      readonly=""
                      id=""
                      className="form-control"
                      value={data?.waste_fraction?.title}
                    />
                  </div>
                </div>
                <div className="col-lg-6"></div>

                <div className="col-lg-6">
                  <div className="mb-3"  style={getLanguageBasedAlignmentTable()}>
                    <label className="form-label">
                      {translate("Container_ID")}
                      <span className="require-star">*</span>
                    </label>
                    <input
                      placeholder=""
                      type="name"
                      readonly=""
                      id=""
                      className="form-control"
                      value={data?.container_id}
                    />
                  </div>
                </div>

                <div className="col-lg-6">
                  <div className="mb-3"  style={getLanguageBasedAlignmentTable()}>
                    <label className="form-label">
                      {translate("Sensor_ID")}
                      <span className="require-star">*</span>
                    </label>
                    <input
                      placeholder=""
                      type="name"
                      readonly=""
                      id=""
                      className="form-control"
                      value={data?.sensor_id}
                    />
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="mb-3"  style={getLanguageBasedAlignmentTable()}>
                    <label className="form-label">{translate("Code ID")}</label>
                    <input
                      placeholder=""
                      type="text"
                      name="code_id"
                      id=""
                      className="form-control"
                      value={data?.code_id}
                    />
                  </div>
                </div>

                <div className="col-lg-6">
                  <div className="mb-3"  style={getLanguageBasedAlignmentTable()}>
                    <label className="form-label">{translate("Sim_ID")}</label>
                    <input
                      placeholder=""
                      name="sim_id"
                      type="name"
                      id=""
                      className="form-control"
                      value={data?.sim_id}
                    />
                  </div>
                </div>

                <div className="col-lg-6">
                  <div className="mb-3"  style={getLanguageBasedAlignmentTable()}>
                    <label className="form-label">
                      {translate("Collection_Cost")}
                      <span className="require-star"></span>
                    </label>
                    <div className="d-flex">
                      <div className="col-lg-6">
                        <input
                          placeholder=""
                          type="number"
                          name="collection_cost"
                          className="form-control"
                          value={data?.collection_cost}
                          readonly=""
                        />
                      </div>
                      <div className="col-lg-1"></div>
                      <div className="col-lg-5">
                        <CurrencyInput
                          currency={data?.currency}
                          disabled={true}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-3">
                  <div className="mb-3"  style={getLanguageBasedAlignmentTable()}>
                    <label className="form-label">
                      {translate("Full Alarm")}
                      <span className="require-star">*</span>
                    </label>
                    <input
                      placeholder=""
                      name="full_alarm"
                      type="number"
                      min="1"
                      max="100"
                      className="form-control"
                      value={data?.full_alarm}
                    />
                  </div>
                </div>
                <div className="col-lg-3">
                  <div className="mb-3"  style={getLanguageBasedAlignmentTable()}>
                    <label className="form-label">
                      {translate("Empty Alarm")}
                      <span className="require-star">*</span>
                    </label>
                    <div className="input-container">
                      <input
                        placeholder=""
                        name="empty_alarm"
                        type="number"
                        min="1"
                        max="100"
                        className="form-control"
                        value={data?.empty_alarm}
                        readonly=""


                      />
                      <span className="">%</span>
                    </div>
                  </div>
                </div>

                <div className="col-lg-12">
                  <div className="mb-3"  style={getLanguageBasedAlignmentTable()}>
                    <label className="form-label gps" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      {translate("Container Geolocation")}
                      <Box>
                        <FormControlLabel
                          label={<Typography fontSize={'14px'} fontWeight={'500'}>{translate("Sensor GPS")}</Typography>}

                          control={
                            <Checkbox
                              color="primary"
                              size="small"
                              name="sensor_gps"
                              checked={data.sensor_gps}
                              readonly=""

                              onChange={(e) => {

                              }}
                              inputProps={{ 'aria-label': 'controlled' }}
                            />
                          }
                        />
                      </Box>
                    </label>
                    <div className="row">
                      <div className="col-lg-6">
                        <div className="mb-3"  style={getLanguageBasedAlignmentTable()}>
                          <input
                            placeholder={translate("Container Lat")}
                            name="latitude"
                            type="name"
                            readOnly=""
                            id=""
                            className="form-control"
                            value={data?.latitude}
                          />
                        </div>
                      </div>
                      <div className="col-lg-6">
                        <div className="mb-3"  style={getLanguageBasedAlignmentTable()}>
                          <input
                            placeholder={translate("Container Lng")}
                            name="longitude"
                            type="name"
                            id=""
                            readOnly=""
                            className="form-control"
                            value={data?.longitude}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-12 ps-3">
                  <div className="mb-3"  style={getLanguageBasedAlignmentTable()}>
                    <label className="form-label">
                      {translate("Container_Map_Address")}
                      <span className="require-star">*</span>{" "}
                    </label>
                    <input
                      placeholder=""
                      type="name"
                      readonly=""
                      id=""
                      className="form-control"
                      value={data?.address}
                    />
                  </div>
                </div>
                <div className="col-lg-12">
                  <div className="col-lg-12 pe-2 ">
                    <div className="mb-3 ">
                      <div className="map-view">
                        <div className="map-control">
                          <GoogleCustomMap
                            type="location"
                            coords={coords}
                            address={address}
                            geofenceRadius={geofenceRadius}
                            containerMarker={true}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  {CheckIsItAccessible("assignCustomer", "customer") && (
                    <div className="col-lg-12">
                      <label className="form-label">
                        {translate("Customer(s)")}
                      </label>
                      <div className="model-customer-box">
                        <ul>
                          {data.customer?.map((row, key) => (
                            <li key={key}>
                              <span className="customer-list mb-1">
                                {row.customer_name}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                  <div className="col-lg-12 mt-9">
                    <Divider />
                  </div>

                  <div className="col-lg-12 mb-3">
                    <div className="working-schedule-text mt-3">
                      <p>{translate("WORKING_AREA")}</p>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-lg-6 ps-3">
                      <div className="mb-3 ">
                        <label className="form-label">
                          {translate("City")}
                          <span className="require-star">*</span>{" "}
                        </label>
                        <input
                          placeholder=""
                          type="name"
                          readonly=""
                          id=""
                          className="form-control"
                          value={!!data?.city.length ? data?.city[0]?.name : ''}

                        />
                      </div>
                    </div>
                    <div className="col-lg-6 ps-3">
                      <div className="mb-3"  style={getLanguageBasedAlignmentTable()}>
                        <label className="form-label">
                          {translate("Zone")}
                          <span className="require-star">*</span>{" "}
                        </label>
                        <input
                          placeholder=""
                          type="name"
                          readonly=""
                          id=""
                          className="form-control"
                          value={!!data?.zone.length ? data?.zone[0]?.name : ''}

                        />
                      </div>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-lg-6">
                      <div className="mb-3"  style={getLanguageBasedAlignmentTable()}>
                        <label className="form-label">
                          {translate("Link Region")}
                        </label>
                        <input
                          placeholder=""
                          type="name"
                          readonly=""
                          id=""
                          className="form-control"
                          value={!!data?.region.length ? data?.region[0]?.name : ''}
                        />
                      </div>
                    </div>
                    <div className="col-lg-3">
                      <div className="mb-3"  style={getLanguageBasedAlignmentTable()}>
                        <label className="form-label">
                          {translate("Link Site")}
                        </label>
                        <input
                          placeholder=""
                          type="name"
                          readonly=""
                          id=""
                          className="form-control"
                          value={!!data?.site.length ? data?.site[0]?.name : ''}

                        />
                      </div>
                    </div>
                    <div className="col-lg-3">
                      <div className="mb-3"  style={getLanguageBasedAlignmentTable()}>
                        <label className="form-label">
                          {translate("Location")}
                          <span className="require-star">*</span>{" "}
                        </label>
                        <input
                          placeholder=""
                          type="name"
                          readonly=""
                          id=""
                          className="form-control"
                          value={data?.location?.name}
                        />
                      </div>
                    </div>
                  </div>

                </div>
                {/* <div className="col-lg-6">
                  <div className="mb-3"  style={getLanguageBasedAlignmentTable()}>
                    <label className="form-label">
                      {translate("Linked_Vehicle(S)")}
                    </label>
                    <input
                      placeholder=""
                      type="name"
                      readonly=""
                      id=""
                      className="form-control"
                      value={vehicle?.toString()}
                    />
                  </div>
                </div> */}
                {/* {CheckIsItAccessible("assignCustomer", "customer") && (
                  <div className="col-lg-6">
                    <div className="mb-3"  style={getLanguageBasedAlignmentTable()}>
                      <label className="form-label">
                        {translate("Linked_Customer(S)")}
                      </label>
                      <input
                        placeholder=""
                        type="name"
                        readonly=""
                        id=""
                        className="form-control"
                        value={customer?.toString()}
                      />
                    </div>
                  </div>
                )} */}
                {/* <div className="row">
                  <div className="col-lg-12">
                    <div className="working-schedule-text mt-3">
                      <p>{translate("COLLECTION_LOG")}</p>
                    </div>
                    <div className="mb-3 row">
                      <div className="col-lg-6">
                        <div className="mb-3"  style={getLanguageBasedAlignmentTable()}>
                          <label className="form-label">
                            {translate("Last_Collection")}
                          </label>
                          <input
                            placeholder=""
                            type="name"
                            readonly=""
                            id=""
                            className="form-control"
                            value="23/01/2023 12:00pm"
                          />
                        </div>
                      </div>
                      <div className="col-lg-6">
                        <div className="working-schedule-text pt-3">
                          <p className="mt-4">
                            {translate("One_Day_and_34_minutes_ago")}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div> */}
                {/* <div className="col-lg-6">
                  <div className="mb-3"  style={getLanguageBasedAlignmentTable()}>
                    <label className="form-label">
                      {translate("By_Vehicle")}
                    </label>
                    <input
                      placeholder=""
                      type="name"
                      readonly=""
                      id=""
                      className="form-control"
                      value="4564646"
                    />
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="mb-3"  style={getLanguageBasedAlignmentTable()}>
                    <label className="form-label">
                      {translate("By_Driver")}
                    </label>
                    <input
                      placeholder=""
                      type="name"
                      readonly=""
                      id=""
                      className="form-control"
                      value="Mark Cuban"
                    />
                  </div>
                </div> */}
                {/* <div className="col-lg-6">
                  <div className="mb-3"  style={getLanguageBasedAlignmentTable()}>
                    <label className="form-label">{translate("Status")}</label>
                    <div className="viwe progress">
                      <div
                        className="progress-bar bg-success "
                        role="progressbar"
                        aria-valuenow="100"
                        aria-valuemin="0"
                        aria-valuemax="100"
                      ></div>
                    </div>
                  </div>
                </div> */}
                {/* <div className="col-lg-6">
                  <div className="mb-3"  style={getLanguageBasedAlignmentTable()}>
                    <label className="form-label">
                      {translate("Operational_Status")}
                    </label>
                    <input
                      placeholder=""
                      type="name"
                      readonly=""
                      id=""
                      className="form-control"
                      value={data?.operational_status?.title}
                    />
                  </div>
                </div> */}
                {/* <div className="col-lg-12">
                  <div className="working-schedule-text mt-3">
                    <p>{translate("workplan")}</p>
                  </div>
                  <div className="mb-3 row">
                    <div className="col-lg-6">
                      <div className="mb-3"  style={getLanguageBasedAlignmentTable()}>
                        <label className="form-label">
                          {translate("Work_Plan")}
                        </label>
                        <input
                          placeholder=""
                          type="name"
                          readonly=""
                          id=""
                          className="form-control"
                          value={data?.work_plan?.title}
                        />
                      </div>
                    </div>
                    <div className="col-lg-6">
                      <div className="working-schedule-text pt-4 mt-3">
                        <a href="#">
                          <img src={Vector} style={{ height: "21px" }} />
                        </a>
                      </div>
                    </div>
                  </div>
                </div> */}
                {/* <div className="col-lg-6">
                  <div className="mb-3"  style={getLanguageBasedAlignmentTable()}>
                    <label className="form-label">
                      {translate("Container_Collection_Days")}
                    </label>
                    <div className="col-lg-12">
                      <ul className="weekblock">
                        <li
                          className={`week-item ${data?.collection_day?.includes("sunday") && "active"
                            }`}
                        >
                          <span className="week-link">{translate("S")}</span>
                        </li>
                        <li
                          className={`week-item ${data?.collection_day?.includes("monday") && "active"
                            }`}
                        >
                          <span className="week-link">{translate("M")}</span>
                        </li>
                        <li
                          className={`week-item ${data?.collection_day?.includes("tuesday") &&
                            "active"
                            }`}
                        >
                          <span className="week-link">{translate("T")}</span>
                        </li>
                        <li
                          className={`week-item ${data?.collection_day?.includes("thursday") &&
                            "active"
                            }`}
                        >
                          <span className="week-link">{translate("W")}</span>
                        </li>
                        <li
                          className={`week-item ${data?.collection_day?.includes("thursday") &&
                            "active"
                            }`}
                        >
                          <span className="week-link">{translate("T")}</span>
                        </li>
                        <li
                          className={`week-item ${data?.collection_day?.includes("friday") && "active"
                            }`}
                        >
                          <span className="week-link">{translate("F")}</span>
                        </li>
                        <li
                          className={`week-item ${data?.collection_day?.includes("saturday") &&
                            "active"
                            }`}
                        >
                          <span className="week-link">{translate("S")}</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div> */}
                <div className="col-lg-12">
                  <div className="mb-3"  style={getLanguageBasedAlignmentTable()}>
                    <label className="form-label">
                      {translate("Description")}
                      {/* <span className="require-star">*</span> */}
                    </label>
                    <textarea
                      placeholder={translate("Short Description Here(50 words)")}

                      type="text"
                      name="description"
                      id=""
                      rows="5"
                      readonly=""
                      className="form-control"
                      value={data?.description}
                    />
                  </div>
                </div>
              </div>
            </form>
          </div>
          <div className="modal-footer"
            style={localStorage.getItem('language') === "he" ? { flexDirection: 'row-reverse' } : {}}

            dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}>
            <div className="model-footer-left">
              <button
                type="button"
                onClick={props?.onHide}
                className="btn-null btn"
              >
                {translate("Cancel")}
              </button>
            </div>
            <div className="model-footer-right">
              {/* <button
                type="button"
                className="btn-outline btn"
                onClick={handleDelete}
              >
                {translate("Delete")}
              </button> */}
              <button
                type="button"
                className="btn-fill btn"
                onClick={() => {
                  props?.openEditContainer();
                  props?.onHide();
                }}
              >
                {translate("Edit")}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
