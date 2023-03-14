import { useState } from "react";

export const EditContainerTypeDialog = (props) => {
  const [form, setForm] = useState({});
  const onHandleChange = (name, value) => {
    setForm({ ...form, [name]: value });
  };
  const onHandleSubmit = (e) => {
    e.preventDefault();
    console.log("From--->", form);
  };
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
            <div className="modal-title h4">Edit Container Type </div>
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
                      Container Type Name*{" "}
                      <span className="require-star">*</span>{" "}
                    </label>
                    <input
                      name="name"
                      placeholder="Name Here"
                      type="text"
                      id=""
                      className="form-control"
                      value={form?.name}
                      onChange={(e) =>
                        onHandleChange(e?.target?.name, e?.target?.value)
                      }
                    />
                  </div>
                </div>

                <div className="row">
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <label className="form-label" for="">
                        Container Position{" "}
                        <span className="require-star">*</span>{" "}
                      </label>
                      <input
                        name="position"
                        placeholder="Name Here"
                        type="text"
                        id=""
                        className="form-control"
                        value={form?.position}
                        onChange={(e) =>
                          onHandleChange(e?.target?.name, e?.target?.value)
                        }
                      />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <label className="form-label" for="">
                        Container Capacity
                        <span className="require-star">*</span>{" "}
                      </label>
                      <input
                        name="capacity"
                        placeholder="Name Here"
                        type="text"
                        id=""
                        className="form-control"
                        value={form?.capacity}
                        onChange={(e) =>
                          onHandleChange(e?.target?.name, e?.target?.value)
                        }
                      />
                    </div>
                  </div>
                </div>
                <div className="col-lg-12">
                  <div className="mb-3">
                    <label className="form-label" for="">
                      Description<span className="require-star">*</span>{" "}
                    </label>
                    <div className="form-floating">
                      <textarea
                        placeholder="Short Description Here (50 words)"
                        id="floatingTextarea2"
                        className="form-control"
                        name="description"
                        value={form?.description}
                        onChange={(e) =>
                          onHandleChange(e?.target?.name, e?.target?.value)
                        }
                      ></textarea>
                      <label for="floatingTextarea2"></label>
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
                className="btn-null btn"
                onClick={props?.onHide}
              >
                Cancel
              </button>
            </div>
            <div className="model-footer-right">
              <button
                type="button"
                className="btn-fill btn"
                onClick={onHandleSubmit}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
