import { Button, Form, Nav } from "react-bootstrap";
import { CheckIsItAccessible } from "../../Helper";
import { AiOutlineSetting } from "react-icons/ai";
import { RiDeleteBin6Line } from "react-icons/ri";
import CustomPagination from "../../CustomPagination";
import { useTranslation } from "react-i18next";

export const ZoneList = ({
  allZone,
  handleEditZone,
  setMapEditMode,
  handledeleteZone,
  total,
  CurrentPageZone,
  PageSize,
  hanldePageChange,
  selectedZone,
  handleChecked,
  setShowMultipleDeleteModal
}) => {
  const {t:translate} = useTranslation()

  return (
    <>
      <div className="zone-list">
        <ul className="zone-list-data">

          <li>
            <div className="left-items" style={selectedZone.length > 0 ? { width: '100%' } : {}}>
              {allZone && allZone?.results && allZone?.results.length > 0 &&
                <Form.Check aria-label="option 1" checked={allZone?.results?.length ===
                  selectedZone.length} onChange={() => handleChecked()} />}
              <p>{translate("Zone_Name")}1</p>
              {

                selectedZone.length > 0 &&
                <Button
                  className="btn-delete"
                  variant=""
                  onClick={() => setShowMultipleDeleteModal(true)}

                >
                  <RiDeleteBin6Line />

                </Button>}
            </div>
          </li>
          {allZone && allZone?.results &&
            allZone?.results?.map((data, index) => {
              return (
                <li key={index}>
                  <div>
                    <Form.Check
                      className="table-check-box"
                      aria-label="option 1"
                      value="all"
                      checked={

                        selectedZone.find(el => el === data?.id)
                      }
                      onChange={(e) =>
                        handleChecked(
                          data,
                        )
                      }
                    />
                  </div>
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
      </div >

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