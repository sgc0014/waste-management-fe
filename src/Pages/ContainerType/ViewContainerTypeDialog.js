import { Form } from "react-bootstrap";
import { CurrencyInput } from "../../Components/Currency";
import { translate } from "../../helpers/common";

export const ViewContainerTypeDialog = (props) => {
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
              {translate("View_Container_Type")}{" "}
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
                      {translate("Container Type Name")}{" "}
                      <span className="require-star">*</span>{" "}
                    </label>
                    <input
                      name="name"
                      type="text"
                      id=""
                      className="form-control"
                      value={props?.singleContainerType?.name}
                      readOnly
                    />
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="mb-3">
                    <label className="form-label">
                      {translate("Container Position")}{" "}
                      <span className="require-star">*</span>{" "}
                    </label>
                    <input
                      name="nameLocationType"
                      type="text"
                      id=""
                      className="form-control"
                      value={props?.singleContainerType?.position?.title}
                      readOnly
                    />
                  </div>
                </div>

                <div className="row">
                  {/* <div className="col-lg-6">
                      <div className="mb-3">
                        <label className="form-label" >
                          Container Capacity
                        </label>
                        <input
                          name="nameLocationType"
                          
                          type="text"
                          id=""
                          className="form-control"
                          value={props?.singleContainerType?.capacity}
                          readOnly
                        />
                      </div>
                    </div> */}
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <Form.Label>{translate("Container Shape")}</Form.Label>
                      <input
                        name="nameLocationType"
                        type="text"
                        id=""
                        className="form-control"
                        value={
                          props?.singleContainerType?.container_shape?.title
                        }
                        readOnly
                      />
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <Form.Label>{translate("Manufacture")}</Form.Label>
                      <input
                        name="nameLocationType"
                        type="text"
                        id=""
                        className="form-control"
                        value={
                          props?.singleContainerType?.container_manufacturer
                            ?.title
                        }
                        readOnly
                      />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <label className="form-label">
                        {translate("Container Height(Meter)")}
                        <span className="require-star">*</span>{" "}
                      </label>
                      <input
                        name="nameLocationType"
                        type="text"
                        id=""
                        className="form-control"
                        value={props?.singleContainerType?.container_height}
                        readOnly
                      />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <label className="form-label">
                        {translate("Collection Cost")}
                        <span className="require-star"></span>
                      </label>
                      <div className="d-flex">
                        <div className="col-lg-6">
                          <input
                            type="number"
                            name="collection_cost"
                            className="form-control"
                            value={props?.singleContainerType?.collection_cost}
                            readonly=""
                          />
                        </div>
                        <div className="col-lg-1"></div>
                        <div className="col-lg-5">
                          <CurrencyInput
                            currency={props?.singleContainerType?.currency}
                            disabled={true}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <label className="form-label">
                        {translate("Container Volume(Liter)")}
                      </label>
                      <input
                        name="nameLocationType"
                        type="text"
                        id=""
                        className="form-control"
                        value={props?.singleContainerType?.container_volume}
                        readOnly
                      />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <label className="form-label">
                        {translate("Container Weight(Kilograms)")}
                      </label>
                      <input
                        name="nameLocationType"
                        type="text"
                        id=""
                        className="form-control"
                        value={props?.singleContainerType?.container_weight}
                        readOnly
                      />
                    </div>
                  </div>
                </div>
                <div className="col-lg-12">
                  <div className="mb-3">
                    <label className="form-label">
                      {translate("Description")}{" "}
                    </label>
                    <div className="form-floating">
                      <textarea
                        id="floatingTextarea2"
                        className="form-control"
                        value={props?.singleContainerType?.description}
                        readOnly
                      ></textarea>
                      <label htmlFor="floatingTextarea2"></label>
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </div>
          <div className="modal-footer" dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}>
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
                  props?.openEdit();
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
