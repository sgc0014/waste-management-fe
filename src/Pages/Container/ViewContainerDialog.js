import React, { useEffect, useState } from "react";
import GoogleCustomMap from "../../Components/Map/GoogleCustomMap";
export const ViewContainerDialog = (props) => {
  const [coords, setCoords] = useState({});
  const [address, setAddress] = useState("");
  const [geofenceRadius, setGeofenceRadius] = useState(500);
  return (
    <div
      role="dialog"
      aria-modal="true"
      className="popblock fade new-wastemgmt-model modal show"
      tabindex="-1"
    >
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <div className="modal-title h4">View Container</div>
            <button
              type="button"
              className="btn-close"
              aria-label="Close"
              onClick={props?.onHide}
            ></button>
          </div>
          <div className="modal-body">
            <form className="">
              <div className="row">
                <div className="col-lg-6">
                  <div className="mb-3">
                    <label className="form-label" for="">
                      Container ID<span className="require-star">*</span>
                    </label>
                    <input
                      placeholder=""
                      type="name"
                      readonly=""
                      id=""
                      className="form-control"
                      value="B135"
                    />
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="mb-3">
                    <label className="form-label" for="">
                      Type <span className="require-star">*</span>{" "}
                    </label>
                    <input
                      placeholder=""
                      type="name"
                      readonly=""
                      id=""
                      className="form-control"
                      value="Surface - 660 L"
                    />
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="mb-3">
                    <label className="form-label" for="">
                      Sensor ID<span className="require-star">*</span>
                    </label>
                    <input
                      placeholder=""
                      type="name"
                      readonly=""
                      id=""
                      className="form-control"
                      value="4545-4564-5646"
                    />
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="mb-3">
                    <label className="form-label" for="">
                      Waste Fraction<span className="require-star">*</span>{" "}
                    </label>
                    <input
                      placeholder=""
                      type="name"
                      readonly=""
                      id=""
                      className="form-control"
                      value="Household"
                    />
                  </div>
                </div>
                <div className="col-lg-12 d-flex">
                  <div className="col-lg-6 pe-2 ">
                    <div className="mb-3 ">
                      <label className="form-label" for="">
                        Container Map <span className="require-star">*</span>{" "}
                      </label>
                      <div className="map-view">
                        <div className="map-control">
                          <GoogleCustomMap
                            type="location"
                            coords={coords}
                            address={address}
                            geofenceRadius={geofenceRadius}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6 ps-3">
                    <div className="mb-3 ">
                      <label className="form-label" for="">
                        City<span className="require-star">*</span>{" "}
                      </label>
                      <input
                        placeholder=""
                        type="name"
                        readonly=""
                        id=""
                        className="form-control"
                        value="City"
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label" for="">
                        Zone<span className="require-star">*</span>{" "}
                      </label>
                      <input
                        placeholder=""
                        type="name"
                        readonly=""
                        id=""
                        className="form-control"
                        value="Zone"
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label" for="">
                        Location
                        <span className="require-star">*</span>{" "}
                      </label>
                      <input
                        placeholder=""
                        type="name"
                        readonly=""
                        id=""
                        className="form-control"
                        value="Location"
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label" for="">
                        Address
                        <span className="require-star">*</span>{" "}
                      </label>
                      <input
                        placeholder=""
                        type="name"
                        readonly=""
                        id=""
                        className="form-control"
                        value="Adress 43,56768"
                      />
                    </div>
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="mb-3">
                    <label className="form-label" for="">
                      Linked Vehicle(S)
                    </label>
                    <input
                      placeholder=""
                      type="name"
                      readonly=""
                      id=""
                      className="form-control"
                      value="45GFHFFG,DSFSGRG, FSFSFSE"
                    />
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="mb-3">
                    <label className="form-label" for="">
                      Linked Customer(S)
                    </label>
                    <input
                      placeholder=""
                      type="name"
                      readonly=""
                      id=""
                      className="form-control"
                      value="Customer A"
                    />
                  </div>
                </div>
                <div className="row">
                  <div className="col-lg-12">
                    <div className="working-schedule-text mt-3">
                      <p>COLLECTION LOG</p>
                    </div>
                    <div className="mb-3 row">
                      <div className="col-lg-6">
                        <div className="mb-3">
                          <label className="form-label" for="">
                            Last Collection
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
                          <p className="mt-4">0ne Day and 34 minutes ago</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-lg-6">
                  <div className="mb-3">
                    <label className="form-label" for="">
                      By Vehicle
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
                  <div className="mb-3">
                    <label className="form-label" for="">
                      By Driver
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
                </div>
                <div className="col-lg-6">
                  <div className="mb-3">
                    <label className="form-label" for="">
                      Status
                    </label>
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
                </div>
                <div className="col-lg-6">
                  <div className="mb-3">
                    <label className="form-label" for="">
                      Operational Status
                    </label>
                    <input
                      placeholder=""
                      type="name"
                      readonly=""
                      id=""
                      className="form-control"
                      value="Available"
                    />
                  </div>
                </div>
                <div className="col-lg-12">
                  <div className="working-schedule-text mt-3">
                    <p>workplan</p>
                  </div>
                  <div className="mb-3 row">
                    <div className="col-lg-6">
                      <div className="mb-3">
                        <label className="form-label" for="">
                          Workplan
                        </label>
                        <input
                          placeholder=""
                          type="name"
                          readonly=""
                          id=""
                          className="form-control"
                          value="Workplan B135 plan A"
                        />
                      </div>
                    </div>
                    <div className="col-lg-6">
                      <div className="working-schedule-text pt-3">
                        <a href="#">
                          <img src="src/assets/images/Vector (1).png" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="mb-3">
                    <label className="form-label" for="">
                      Container Collection Days
                    </label>
                    <div className="col-lg-12">
                      <ul className="weekblock">
                        <li className="week-item active">
                          <span className="week-link">s</span>
                        </li>
                        <li className="week-item active">
                          <span className="week-link">M</span>
                        </li>
                        <li className="week-item active">
                          <span className="week-link">T</span>
                        </li>
                        <li className="week-item active">
                          <span className="week-link">W</span>
                        </li>
                        <li className="week-item active">
                          <span className="week-link">T</span>
                        </li>
                        <li className="week-item active">
                          <span className="week-link">F</span>
                        </li>
                        <li className="week-item active">
                          <span className="week-link">S</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </div>
          <div className="modal-footer">
            <div className="model-footer-left">
              <button
                type="button"
                onClick={props?.onHide}
                className="btn-null btn"
              >
                Cancel
              </button>
            </div>
            <div className="model-footer-right">
              <button type="button" className="btn-outline btn">
                Delete
              </button>
              <button type="button" className="btn-fill btn">
                Edit
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
