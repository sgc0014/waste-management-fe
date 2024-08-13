import React, { useEffect, useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import CustomMultiSelect from "../../../Components/CustomMultiSelect/CustomMultiSelect";


import { Divider, ClickAwayListener } from "@mui/material";

import { Switch, Checkbox } from "@mui/material";
import warningSvg from "../../../assets/images/warningSvg.svg";
import { Edit } from "./Edit";
import { useTranslation } from "react-i18next";

export const View=({ visibility, onHide }) => {
  const [form, setForm] = useState({
    alert_name: "",
  });
  const {t:translate} = useTranslation()

  const [checked, setChecked] = React.useState(true);
  const [showEditDialog, setShowEditDialog] = useState(false);

  const [vehicleContainerSwitch, setVehicleContainerSwitch] = useState(0);

  const [alertStatus, setAlertStatus] = useState([]);
  const [CustomersOptions, setCustomersOptions] = useState([]);
  const [VehicleCustomer, setVehicleCustomer] = useState([]);

  const [customer, setWasteFractions] = useState([]);

  const [disableSave, setDisableSave] = useState(false);

  const dispatch = useDispatch();

  const handleCheckboxChange = (event) => {
    setChecked(event.target.checked);
  };

  /* ========================================= */
  /* Start: handling changes in the form */
  const onHandleChange = (name, value) => {
    setForm({ ...form, [name]: value });
  };
  const handleAssignTypes = (selectedTypeList = []) => {
    setAlertStatus(selectedTypeList);

    const typeIds = selectedTypeList.map(
      (selectedTypeDetails) => selectedTypeDetails.id
    );
    setForm({ ...form, ["container_type"]: typeIds[0] });
  };

  const handleAssignWasteFractions = (selectedWasteFractionsList = []) => {
    setWasteFractions(selectedWasteFractionsList);

    const WasteFractionsIds = selectedWasteFractionsList.map(
      (selectedWasteFractionsDetails) => selectedWasteFractionsDetails.id
    );
    setForm({ ...form, ["waste_fraction"]: WasteFractionsIds[0] });
  };

  /* ========================================= */
  /* End: handling changes in the form */

  const onSubmit = async (e) => {
    e.preventDefault();
    console.log("CREATE_NOTIFICATION_FORM_SUBMITTED");
  };

  const handleSwitch = (e) => {
    if (e.target.checked) {
      setVehicleContainerSwitch(1);
    } else {
      setVehicleContainerSwitch(0);
    }
  };

  const handleClickAway = () => {
    onHide();
  };

  const handleEditDialog = () => {
    setShowEditDialog(true);
  };
  return (
    <div
      role="dialog"
      aria-modal="true"
      className="popblock fade new-wastemgmt-model modal show"
      tabIndex="-1"
    >
      <ClickAwayListener onClickAway={handleClickAway}>
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <div className="modal-title h4">
                {" "}
                <img
                  src={warningSvg}
                  style={{ height: "32px", marginRight: "7px" }}
                />{" "}
                View Alert <span style={{ color: "primary" }}>0989</span>{" "}
              </div>
              <button
                type="button"
                className="btn-close"
                aria-label="Close"
                onClick={onHide}
              ></button>
            </div>
            <div className="modal-body">
              <form className="">
                <div className="row">
                  <div className="row">
                    <div className="col-lg-6" style={{ marginBottom: ".6rem" }}>
                      <div className="mb-3">
                        <label className="my-2">Alert Name</label>
                        <input
                          placeholder="Name here"
                          type="text"
                          name="alert_name"
                          id=""
                          className="form-control"
                          value={form?.alert_name}
                          onChange={(e) =>
                            onHandleChange(e.target.name, e.target.value)
                          }
                        />
                      </div>
                    </div>

                    <div className="col-lg-6" style={{ marginBottom: ".6rem" }}>
                      <div className="mb-3">
                        <label className="my-2">Alert Status</label>
                        <CustomMultiSelect
                          singleSelect
                          options={[
                            { id: "1", name: "ON" },
                            { id: "2", name: "OFF" },
                          ]}
                          displayValue={"name"}
                          placeholder={"Status"}
                          selectedValues={alertStatus}
                          onSelect={(data) => handleAssignTypes(data)}
                          onRemove={(data) => handleAssignTypes(data)}
                        />
                      </div>
                    </div>
                    <div className="col-lg-6" style={{ marginBottom: ".6rem" }}>
                      <div className="mb-3">
                        <label className="my-2">Customer</label>
                        <CustomMultiSelect
                          options={[
                            { id: "1", title: "Customer 1" },
                            { id: "2", title: "Customer 1" },
                            { id: "2", title: "Customer 1" },
                          ]}
                          displayValue={"title"}
                          selectedValues={customer}
                          onSelect={(data) => handleAssignWasteFractions(data)}
                          onRemove={(data) => handleAssignWasteFractions(data)}
                        />
                      </div>
                    </div>
                  </div>
                  <Divider />

                  <div className="row py-3">
                    <div className="col-lg-6" style={{ marginBottom: "1rem" }}>
                      <label className="my-2">City</label>
                      <CustomMultiSelect
                        options={[
                          { id: "1", name: "kathmandu" },
                          { id: "2", name: "butwal" },
                          { id: "3", name: "pokhara" },
                        ]}
                        displayValue="name"
                        selectedValues={VehicleCustomer}
                        onSelect={(data) => setVehicleCustomer(data)}
                        onRemove={(data) => setVehicleCustomer(data)}
                      />
                    </div>

                    <div className="col-lg-6" style={{ marginBottom: "1rem" }}>
                      <label className="my-2">Zone</label>
                      <CustomMultiSelect
                        options={[
                          { id: "1", name: "zone1" },
                          { id: "2", name: "zone2" },
                          { id: "3", name: "zone2" },
                        ]}
                        displayValue="name"
                        selectedValues={VehicleCustomer}
                        onSelect={(data) => setVehicleCustomer(data)}
                        onRemove={(data) => setVehicleCustomer(data)}
                      />
                    </div>
                    <div className="col-lg-6" style={{ marginBottom: "1rem" }}>
                      <label className="my-2">Location</label>
                      <CustomMultiSelect
                        options={[
                          { id: "1", name: "location1" },
                          { id: "2", name: "location2" },
                          { id: "3", name: "location3" },
                        ]}
                        displayValue="name"
                        selectedValues={VehicleCustomer}
                        onSelect={(data) => setVehicleCustomer(data)}
                        onRemove={(data) => setVehicleCustomer(data)}
                      />
                    </div>
                  </div>
                  <Divider />

                  <div className="row py-3">
                    <div className="col-lg-6">
                      <label className="my-2">
                        Vehicles
                        <span className="create-notification-switch px-2">
                          <Switch
                            inputProps={{
                              "aria-label": "vehicle_container_switch",
                            }}
                            onClick={handleSwitch}
                            defaultChecked
                            size="small"
                          />
                        </span>
                        Containers
                      </label>
                      <CustomMultiSelect
                        options={[
                          { id: "1", name: "vehicle1" },
                          { id: "2", name: "vehicle2" },
                          { id: "3", name: "vehicle3" },
                        ]}
                        displayValue="name"
                        placeholder={
                          vehicleContainerSwitch === 1
                            ? "Select Containers"
                            : "Assign to Vehicles"
                        }
                        selectedValues={VehicleCustomer}
                        onSelect={(data) => setVehicleCustomer(data)}
                        onRemove={(data) => setVehicleCustomer(data)}
                      />
                    </div>
                    <div className="col-lg-6">
                      <label className="my-2">Users (to be notified)</label>
                      <CustomMultiSelect
                        options={CustomersOptions}
                        displayValue="name"
                        selectedValues={VehicleCustomer}
                        onSelect={(data) => setVehicleCustomer(data)}
                        onRemove={(data) => setVehicleCustomer(data)}
                      />
                    </div>
                  </div>
                  <Divider />
                  <div className="row py-3">
                    <div className="col-lg-6">
                      <label className="my-2">Rules</label>
                      <CustomMultiSelect
                        singleSelect
                        options={[
                          { id: "1", name: "rule1" },
                          { id: "2", name: "rule2" },
                          { id: "3", name: "rule2" },
                        ]}
                        displayValue="name"
                        selectedValues={VehicleCustomer}
                        onSelect={(data) => setVehicleCustomer(data)}
                        onRemove={(data) => setVehicleCustomer(data)}
                      />
                    </div>

                    <div className="col-lg-6">
                      <label className="my-2">Rule Schedule</label>
                      <Checkbox
                        checked={checked}
                        onChange={handleCheckboxChange}
                        inputProps={{ "aria-label": "controlled" }}
                      />
                      <CustomMultiSelect
                        options={[
                          { id: "1", name: "rule1" },
                          { id: "2", name: "rule2" },
                          { id: "3", name: "rule2" },
                        ]}
                        displayValue="name"
                        selectedValues={VehicleCustomer}
                        onSelect={(data) => setVehicleCustomer(data)}
                        onRemove={(data) => setVehicleCustomer(data)}
                        disabled
                      />
                    </div>
                  </div>
                  <Divider />
                  <div className="row py-3">
                    <div className="col-lg-6" style={{ marginBottom: ".6rem" }}>
                      <div className="mb-3">
                        <label className="my-2">Created by</label>
                        <input
                          placeholder="Supervisor    23/08/2022"
                          type="text"
                          name="alert_name"
                          id=""
                          className="form-control"
                          value={form?.alert_name}
                          onChange={(e) =>
                            onHandleChange(e.target.name, e.target.value)
                          }
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </form>
            </div>
            <div className="modal-footer">
              <div className="model-footer-left">
                <button type="button" onClick={onHide} className="btn-null btn">
                  {translate("Cancel")}
                </button>
              </div>
              <div className="model-footer-right">
                <button
                  type="button"
                  onClick={onSubmit}
                  className="btn-outline btn"
                  disabled={disableSave}
                >
                  {translate("Delete")}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onSubmit();
                    handleEditDialog();
                  }}
                  className="btn-fill btn"
                  disabled={disableSave}
                >
                  {translate("Edit")}
                </button>
              </div>
            </div>
          </div>
        </div>

     
      </ClickAwayListener>
         {/* ==============MODALS============= */}
        {/***
         *
         * Edit Alert Modal
         *
         */}
        {showEditDialog && (
          <Edit
            visibile={showEditDialog}
            hide={() => setShowEditDialog(false)}
          />
        )}
    </div>
  );
};
