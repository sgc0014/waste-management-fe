import { Nav } from "react-bootstrap";
import { CheckIsItAccessible } from "../../Helper";
import { AiOutlineSetting } from "react-icons/ai";
import { RiDeleteBin6Line } from "react-icons/ri";
import CustomPagination from "../../CustomPagination";
import { translate } from "../../helpers/common";

export const ZoneList = ({
  allZone,
  handleEditZone,
  setMapEditMode,
  handledeleteZone,
  total,
  CurrentPageZone,
  PageSize,
  hanldePageChange,
}) => {
  return (
    <>
      <div className="zone-list">
        <ul className="zone-list-data">
          <li>
            <div className="left-items">
              {/* <Form.Check aria-label="option 1" /> */}
              <p>{translate("Zone_Name")}</p>
            </div>
          </li>
          {allZone?.results?.length > 0 &&
            allZone?.results?.map((data, index) => {
              return (
                <li key={index}>
                  <div
                    className="left-items"
                    onClick={() => {
                      if (CheckIsItAccessible("view", "zone")) {
                        handleEditZone(data.id);
                        setMapEditMode(false);
                      }
                    }}
                    style={{ cursor: "pointer" }}
                  >
                    {/* <Form.Check aria-label="option 1" /> */}
                    <p>{data.name}</p>
                    <p>
                      {data.no_of_vehicles} {translate("Vehicles")}
                    </p>
                  </div>
                  <div className="right-items">
                    {data.disable_action === false &&
                      CheckIsItAccessible("change", "zone") && (
                        <Nav.Link
                          onClick={() => {
                            handleEditZone(data.id);
                            setMapEditMode(true);
                          }}
                        >
                          <AiOutlineSetting />
                        </Nav.Link>
                      )}
                    {data.disable_action === false &&
                      CheckIsItAccessible("delete", "zone") && (
                        <Nav.Link
                          onClick={() => {
                            handledeleteZone(data.id);
                          }}
                        >
                          <RiDeleteBin6Line />
                        </Nav.Link>
                      )}
                  </div>
                </li>
              );
            })}
        </ul>
      </div>

      <div className="zone-pagination">
        <div className="pagination-left">
          <p className="total-zone">
            {total} {translate("Zones")}
          </p>
        </div>
        <div className="pagination-right">
          <CustomPagination
            className="pagination-bar"
            currentPage={CurrentPageZone}
            totalCount={total}
            pageSize={PageSize}
            onPageChange={(page) => hanldePageChange(page)}
          />
        </div>
      </div>
    </>
  );
};