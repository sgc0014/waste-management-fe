import { Button, Form } from "react-bootstrap";

export default function ViewGroupModal(props){
    return (
      <div className="location-add-group-model">
        <div className="modal-header-add-group">
          <div className="modal-title">
            <h4>Add to Group</h4>
          </div>
          <div className="add-group-model-body">
            <Form.Group className="mb-3">
              <Form.Label>Location Groups</Form.Label>
              <Form.Select
                aria-label="Default select example"
                onChange={(e) => props?.setLocationGroup(e.target.value)}
              >
                <option value="">Select Group</option>
                {props?.allLocationGroup?.results?.map((data, key) => (
                  <option key={key} value={data.id}>
                    {data.name}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
          </div>
          <div className="add-group-model-footer">
            <Button
              variant=""
              className="add-group-cancel"
              onClick={props?.handleGroupModalClose}
            >
              Cancel
            </Button>
            <Button
              variant=""
              className="add-group-add"
              onClick={props?.handleSaveLocationGroup}
            >
              Add
            </Button>
          </div>
        </div>
      </div>
    );
}; 