import { Form } from "react-bootstrap";
import { CurrencyInput } from "../../Components/Currency";
import { CheckIsItAccessible } from "../../Helper";
import { translate } from "../../helpers/common";
import CustomMultiSelect from "@/Components/CustomMultiSelect/CustomMultiSelect";

export const ViewContainerGroupDialog = (props) => {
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
            <div className="modal-title h4">
              {translate("View_Container_Group")}
            </div>
            <button
              type="button"
              className="btn-close"
              aria-label="Close"
              onClick={props?.onHide}
            ></button>
          </div>
          <div className="modal-body" dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}>
            <form className="">
              <div className="row">
                <div className="col-lg-6">
                  <div className="mb-3">
                    <label className="form-label">
                      {translate("Container Group Name")}{" "}
                      <span className="require-star">*</span>{" "}
                    </label>
                    <input
                      placeholder={translate("Name Here")}
                      type="name"
                      id=""
                      className="form-control"
                      value={props?.singleContainerGroup?.name}
                      readOnly={true}
                    />
                  </div>
                </div>
                <div className="col-lg-6"></div>
                <div className="col-lg-6">
                  <div className="mb-3">
                    <label className="form-label">
                      {translate("Collection Cost")}
                      <span className="require-star"></span>
                    </label>
                    <div className="d-flex">
                      <div className="col-lg-6">
                        <input
                          placeholder=""
                          type="number"
                          name="collection_cost"
                          className="form-control"
                          value={props?.singleContainerGroup?.collection_cost}
                          readonly=""
                        />
                      </div>
                      <div className="col-lg-1"></div>
                      <div className="col-lg-5">
                        <CurrencyInput
                          currency={props?.singleContainerGroup?.currency}
                          disabled={true}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-3">
                  <div className="mb-3">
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
                      value={props?.singleContainerGroup?.full_alarm}
                      readOnly={true}
                    />
                  </div>
                </div>
                <div className="col-lg-3">
                  <div className="mb-3">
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
                        readOnly=""
                        value={props?.singleContainerGroup?.empty_alarm}
                      />
                      <span className="">%</span>
                    </div>
                  </div>
                </div>
                {CheckIsItAccessible("assignCustomer", "customer") && (
                  <div className="col-lg-12">
                    <label className="form-label">
                      {translate("Assign_Customer(s)")}
                    </label>
                    <div className="model-customer-box">
                      <ul>
                        {props?.singleContainerGroup?.customer?.map(
                          (row, key) => (
                            <li key={key}>
                              <span className="customer-list mb-1">
                                {row.customer_name}
                              </span>
                            </li>
                          )
                        )}
                      </ul>
                    </div>
                  </div>
                )}
                <div className="col-lg-12 mt-3 ">
                  <Form.Group
                    className="mb-3 zone-type-created add-location-field"
                    controlId=""
                  >
                    <Form.Label>{translate("GROUPPED CONTAINERS")}</Form.Label>{" "}
                    <CustomMultiSelect
                      onlyShowSelected={true}
                      options={[]}
                      displayValue="container_id"
                      selectedValues={props?.singleContainerGroup?.containers}
                      onSelect={(data) => { }}
                      onRemove={(data) => { }}
                      disable={false}
                    />
                  </Form.Group>
                </div>
                <div className="col-lg-12 ">
                  <label className="form-label">
                    {translate("Assign Container(s)")}
                  </label>
                  <div className="model-customer-box">
                    <ul>
                      {props?.singleContainerGroup?.containers?.map(
                        (row, key) => (
                          <li key={key}>
                            <span className="customer-list mb-1">
                              {row.container_id}
                            </span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                </div>
                <div className="col-lg-12">
                  <div className="mb-3">
                    <label className="form-label">
                      {translate("Description")}{" "}
                    </label>
                    <div className="form-floating">
                      <textarea
                        placeholder="Short Description Here(50 words)"
                        type="text"
                        name="description"
                        id=""
                        rows="5"
                        className="form-control"
                        readOnly={true}
                        value={props?.singleContainerGroup?.description}
                      />

                      <label htmlFor="floatingTextarea2"></label>
                    </div>
                  </div>
                </div>
                {/* <div className="col-lg-12">
                  <div className="mb-3">
                    <label className="form-label">
                      {translate("Description")}{" "}
                    </label>
                    <div className="form-floating">
                      <textarea
                        placeholder={translate(
                          "Short_Description_Here_(50_words)"
                        )}
                        id="floatingTextarea2"
                        className="form-control"
                        value={props?.singleContainerGroup?.description}
                        readOnly={true}
                      ></textarea>
                      <label htmlFor="floatingTextarea2"></label>
                    </div>
                  </div>
                </div> */}

                <br />
                <div className="hide-option-preview col-lg-12">
                  <div className="mb-3 zone-type-created add-location-field">
                    <label className="form-label">
                      {translate("Select_Workplan")}
                      <span className="require-star">*</span>{" "}
                    </label>
                    <div className="CustomMultiSelect_custom_select_box__Dw+CY">
                      <input
                        placeholder={translate("Select Workplan")}
                        type="text"
                        id=""
                        className=" form-control"
                        value={props?.singleContainerGroup?.work_plan?.title}
                        readOnly={true}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </div>
          <div className="modal-footer " dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}>
            <div className="model-footer-left">
              <button
                type="button"
                className="btn-null btn"
                onClick={props?.onHide}
              >
                {translate("Cancel")}
              </button>
            </div>
            <div className="model-footer-right">
              <button
                type="button"
                className="btn-fill btn"
                onClick={() => {
                  props?.onHide();
                  props?.setEditContainerGroupDialogShow(true);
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
