export const AddContainerTypeDialog = (props) => {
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
            <div className="modal-title h4">Add New Container Type </div>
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
                      name="nameLocationType"
                      placeholder="Name Here"
                      type="text"
                      id=""
                      className="form-control"
                      value="Name Here"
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
                        name="nameLocationType"
                        placeholder="Name Here"
                        type="text"
                        id=""
                        className="form-control"
                        value="Name Here"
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
                        name="nameLocationType"
                        placeholder="Name Here"
                        type="text"
                        id=""
                        className="form-control"
                        value="Name Here"
                      />
                    </div>
                  </div>
                </div>
                <div className="col-lg-12">
                  <div className="mb-3">
                    <label className="form-label" for="">
                      Description{" "}
                    </label>
                    <div className="form-floating">
                      <textarea
                        placeholder="Short Description Here (50 words)"
                        id="floatingTextarea2"
                        className="form-control"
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
              <button type="button" className="btn-null btn"></button>
            </div>
            <div className="model-footer-right">
              <button type="button" className="btn-outline btn">
                Save & Add Another
              </button>
              <button type="button" className="btn-fill btn">
                Save
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
