import { Col, Dropdown, Form, Row, Table } from "react-bootstrap";
import { CheckIsItAccessible } from "../../Helper";
import CustomPagination from "../../CustomPagination";
import moment from "moment";

export const ZoneGroupList = ({
  handleAllChange,
  allZoneGroups,
  handleSingleChecked,
  CheckboxList,
  handleZoneGroupEdit,
  handleLocationTypeGroupDelete,
  currentPage,
  total,
  PageSize,
  hanldePageChange,
}) => {
  return (
    <div className="dashboard-table location-type">
      <Table responsive>
        <thead>
          <tr>
            <th>
              {" "}
              <Form.Check
                className="table-check-box"
                aria-label="option 1"
                onChange={(e) => handleAllChange(e)}
              />
            </th>
            <th>ZONE Type Name</th>
            <th>DESCRIPTION</th>
            <th>Grouped zones</th>
            <th>CREATED BY</th>
            <th>CREATED AT</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {allZoneGroups?.results?.map((data, index) => {
            return (
              <>
                <tr>
                  <td>
                    {data.disable_action === false && (
                      <Form.Check
                        className="table-check-box"
                        aria-label="option 1"
                        onChange={(e) => handleSingleChecked(e, data.id)}
                        checked={CheckboxList[data.id]}
                      />
                    )}
                  </td>
                  <td>{data.name}</td>
                  <td>
                    <p className="description-data">{data.description}</p>
                  </td>
                  <td>
                    {data.zones.length > 0 ? (
                      <span className="table-badge">
                        {data?.zones?.map((zonesdata) => (
                          <>
                            {zonesdata.name}
                            <br />
                          </>
                        ))}
                      </span>
                    ) : (
                      ""
                    )}

                    {/* <span className="table-badge">Zone 1</span> */}
                  </td>
                  <td>{data?.created_by?.username}</td>
                  <td>
                    <p className="date-data">
                      {moment(data.updated_at).format("DD-MM-YYYY hh:mm:ss")}
                    </p>
                  </td>
                  <td>
                    <Dropdown className="action-dropdown">
                      <Dropdown.Toggle variant="" id="dropdown-basic">
                        Action
                      </Dropdown.Toggle>
                      <Dropdown.Menu>
                        {CheckIsItAccessible("view", "zonegroup") && (
                          <Dropdown.Item
                            href="#"
                            onClick={() => {
                              handleZoneGroupEdit("view", data.id);
                            }}
                          >
                            View
                          </Dropdown.Item>
                        )}
                        {data.disable_action === false &&
                          CheckIsItAccessible("change", "zonegroup") && (
                            <Dropdown.Item
                              href="#"
                              onClick={() => {
                                handleZoneGroupEdit("edit", data.id);
                              }}
                            >
                              Edit
                            </Dropdown.Item>
                          )}
                        {data.disable_action === false &&
                          CheckIsItAccessible("delete", "zonegroup") && (
                            <Dropdown.Item
                              href="#"
                              onClick={() => {
                                handleLocationTypeGroupDelete(data.id);
                              }}
                            >
                              Delete
                            </Dropdown.Item>
                          )}
                      </Dropdown.Menu>
                    </Dropdown>
                  </td>
                </tr>
              </>
            );
          })}
        </tbody>
      </Table>
      <Row>
        <Col lg={12}>
          <CustomPagination
            className="pagination-bar"
            currentPage={currentPage}
            totalCount={total}
            pageSize={PageSize}
            onPageChange={(page) => hanldePageChange(page)}
          />
        </Col>
      </Row>
    </div>
  );
};
