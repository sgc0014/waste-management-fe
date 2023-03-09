export const EditContainerGroupDialog=(props)=>{
    return (
      <div
        role="dialog"
        aria-modal="true"
        class="popblock fade new-wastemgmt-model modal show"
        tabindex="-1"
      >
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <div class="modal-title h4">Edit Container Group</div>
              <button
                type="button"
                class="btn-close"
                aria-label="Close"
                onClick={props?.onHide}
              ></button>
            </div>
            <div class="modal-body">
              <form class="">
                <div class="row">
                  <div class="col-lg-6">
                    <div class="zone-type-name">
                      <label class="form-label" for="">
                        Container Group Name <span class="require-star">*</span>{" "}
                      </label>
                      <input
                        placeholder="Name Here"
                        type="name"
                        id=""
                        class="form-control"
                        value="Name Here"
                      />
                    </div>
                  </div>
                  <div class="col-lg-12">
                    <label class="form-label">Assign Customer(s)</label>
                    <div class="CustomMultiSelect_custom_select_box__Dw+CY">
                      <div class="CustomMultiSelect_selected_item_list__PLbn2"></div>
                      <input
                        placeholder="Select"
                        type="text"
                        class="CustomMultiSelect_custom_select_input__N-hNZ form-control"
                        value=""
                      />
                    </div>
                  </div>
                  <div class="col-lg-12">
                    <div class="mb-3">
                      <label class="form-label" for="">
                        Description{" "}
                      </label>
                      <div class="form-floating">
                        <textarea
                          placeholder="Short Description Here (50 words)"
                          id="floatingTextarea2"
                          class="form-control"
                        >
                          gnfgnf
                        </textarea>
                        <label for="floatingTextarea2"></label>
                      </div>
                    </div>
                  </div>

                  <br />

                  <div class="col-lg-12">
                    <div class=" ">
                      <label class="form-label">
                        Select Workplan <span class="require-star">*</span>
                      </label>
                      <select
                        aria-label="Default select example"
                        class="form-select"
                      >
                        <option>Select Workplan</option>
                        <option value="389"> 123 </option>
                      </select>
                    </div>
                  </div>
                </div>
              </form>
            </div>
            <div class="modal-footer">
              <div class="model-footer-left">
                <button
                  type="button"
                  class="btn-null btn"
                  onClick={props?.onHide}
                >
                  Cancel
                </button>
              </div>
              <div class="model-footer-right">
                <button type="button" class="btn-fill btn">
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
}