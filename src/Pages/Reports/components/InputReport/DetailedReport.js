import {
  Table,
  TableBody,
  TableContainer,
  TablePagination,
} from "@mui/material";
import { uniq } from "lodash";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  filterReport,
  setAllFilter,
} from "../../../../Redux/Action/filterAction";
import { translate } from "../../../../helpers/common";
import { EnhancedTableHead, EnhancedTableToolbar, TreeTable } from ".";
import { conditionForVisibility } from "@/Helper";

function DetailedReport({ tabValue, setTabValue, filterParamsData }) {
  const [order, setOrder] = React.useState("desc");
  const [orderBy, setOrderBy] = React.useState("EVENT_START");
  const [selected, setSelected] = React.useState([]);
  const [page, setPage] = React.useState(1);
  const [totalPage, setTotalPage] = React.useState(1);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  const {
    inputReportsData: { detailed: reportsData },
    dashboardType,
    inputReportsData_summary_hideHeaders,
    inputReportsData_main_hideHeaders,
    inputReportsData_detailed_hideHeaders,
    selectedCity,
    selectedZone,
    selectedRegion,
    selectedSite
  } = useSelector((state) => state.filterReducer);

  const rows = reportsData?.data ?? [];
  console.log("DETAIL REPORTS ROW==>>", reportsData, rows);
  const [headCells, setHeadCells] = React.useState([]);

  useEffect(() => {
    if (headCells) {
      console.log("test==>", headCells);
      let filteredCells = headCells
        .filter((el) => !el?.visible)
        .map((d) => d?.id);

      let queryParams = {
        inputReportsData_detailed_hideHeaders: filteredCells,
        inputReportsData_summary_hideHeaders,
        inputReportsData_main_hideHeaders,
      };
      dispatch(
        setAllFilter({
          inputReportsData_detailed_hideHeaders: filteredCells,
          inputReportsData_summary_hideHeaders,
          inputReportsData_main_hideHeaders,
        })
      );

      if (!!filteredCells.length) {
        const queryString = Object.keys(queryParams)
          .filter((key) => queryParams[key] !== undefined)
          .map((key) => key + "=" + queryParams[key].join(":"))
          .join("&");
        let currentURL =
          window &&
          window.location.protocol +
            "//" +
            window.location.host +
            window.location.pathname +
            `${window.location.search + "&" + queryString}`;
        window.history.pushState({ path: currentURL }, "", currentURL);
      }
    }
  }, [headCells, reportsData?.data]);

  useEffect(() => {
    setHeadCells([
      {
        id: "LIFT_ID",
        numeric: false,
        disablePadding: false,
        sortable: false,
        label: translate("LIFT_ID"),
        visible: inputReportsData_detailed_hideHeaders?.includes("LIFT_ID")
          ? false
          : (rows && !!rows.length
              ? Object.keys(rows[0]).includes("LIFT_ID")
              : true) ?? true,

        sortKey: "LIFT_ID",
      },
      {
        id: "SERIAL",
        numeric: true,
        disablePadding: false,
        sortable: false,
        label: translate("CONTAINER_SERIAL"),
        visible: inputReportsData_detailed_hideHeaders?.includes("SERIAL")
          ? false
          : true,
        sortKey: "SERIAL",
      },
      {
        id: "CITY",
        numeric: false,
        disablePadding: false,
        sortable: true,
        
        label: translate("City"),
        visible:   (rows && !!rows.length
          ? conditionForVisibility(
              "city",
              selectedCity,
              selectedZone,
              selectedRegion,
              selectedSite
            )
            ? inputReportsData_main_hideHeaders.includes("CITY")
              ? false
              : Object.keys(rows[0]).includes("CITY")
            : false
          : conditionForVisibility(
              "city",
              selectedCity,
              selectedZone,
              selectedRegion,
              selectedSite
            )) ?? true,

        sortKey: "CITY",
      },
      {
        id: "ZONE",
        numeric: false,
        disablePadding: false,
        sortable: true,
        
        label: translate("ZONE"),
        visible: (rows && !!rows.length
          ? conditionForVisibility(
              "zone",
              selectedCity,
              selectedZone,
              selectedRegion,
              selectedSite
            )
            ? inputReportsData_main_hideHeaders.includes("ZONE")
              ? false
              : Object.keys(rows[0]).includes("ZONE")
            : false
          : conditionForVisibility(
              "zone",
              selectedCity,
              selectedZone,
              selectedRegion,
              selectedSite
            )) ?? true,

        sortKey: "ZONE",
      },
      {
        id: "REGION",
        numeric: false,
        disablePadding: false,
        sortable: true,
        
        label: translate("REGION"),
        visible: (rows && !!rows.length
          ? conditionForVisibility(
              "region",
              selectedCity,
              selectedZone,
              selectedRegion,
              selectedSite
            )
            ? inputReportsData_summary_hideHeaders.includes("REGION")
              ? false
              : Object.keys(rows[0]).includes("REGION")
            : false
          : conditionForVisibility(
              "region",
              selectedCity,
              selectedZone,
              selectedRegion,
              selectedSite
            )) ?? true,

        sortKey: "REGION",
      },
      {
        id: "SITE",
        numeric: false,
        disablePadding: false,
        sortable: true,
        
        label: translate("SITE"),
        visible: (rows && !!rows.length
          ? conditionForVisibility(
              "site",
              selectedCity,
              selectedZone,
              selectedRegion,
              selectedSite
            )
            ? inputReportsData_summary_hideHeaders.includes("SITE")
              ? false
              : Object.keys(rows[0]).includes("SITE")
            : false
          : conditionForVisibility(
              "site",
              selectedCity,
              selectedZone,
              selectedRegion,
              selectedSite
            )) ?? true,

        sortKey: "SITE",
      },
      {
        id: "PLATE_ID",
        numeric: true,
        disablePadding: false,
        sortable: false,
        label: translate("PLATE_ID"),
        visible: inputReportsData_detailed_hideHeaders?.includes(
          "PLATE_ID"
        )
          ? false
          : (rows && !!rows.length
              ? Object.keys(rows[0]).includes("PLATE_ID")
              : true) ?? true,

        sortKey: "PLATE_ID",
      },
      {
        id: "EVENT_START",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("EVENT_START"),
        visible: inputReportsData_detailed_hideHeaders?.includes("EVENT_START")
          ? false
          : (rows && !!rows.length
              ? Object.keys(rows[0]).includes("EVENT_START")
              : true) ?? true,

        sortKey: "EVENT_START",
      },
      {
        id: "EVENT_END",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("EVENT_END"),
        visible: inputReportsData_detailed_hideHeaders?.includes("EVENT_END")
          ? false
          : (rows && !!rows.length
              ? Object.keys(rows[0]).includes("EVENT_END")
              : true) ?? true,

        sortKey: "EVENT_END",
      },

      {
        id: "ADDRESS",
        numeric: true,
        disablePadding: false,
        sortable: false,
        label: translate("ADDRESS"),
        visible: inputReportsData_detailed_hideHeaders?.includes("ADDRESS")
          ? false
          : (rows && !!rows.length
              ? Object.keys(rows[0]).includes("ADDRESS")
              : true) ?? true,

        sortKey: "ADDRESS",
      },
      {
        id: "GPS_LOCATION",
        numeric: true,
        disablePadding: false,
        sortable: false,
        label: translate("GPS_LOCATION"),
        visible: inputReportsData_detailed_hideHeaders?.includes("GPS_LOCATION")
          ? false
          : (rows && !!rows.length
              ? Object.keys(rows[0]).includes("GPS_LOCATION")
              : true) ?? true,

        sortKey: "GPS_LOCATION",
      },

      {
        id: dashboardType === "input3" ? "TOTAL_BINS" : "TOTAL_BINS",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: inputReportsData_detailed_hideHeaders?.includes("TOTAL_BINS")
          ? false
          : dashboardType === "input3"
          ? translate("Containers")
          : translate("TOTAL_BINS"),
        visible:
          (rows && !!rows.length
            ? Object.keys(rows[0]).includes("TOTAL_BINS")
            : true) ?? true,

        sortKey: "TOTAL_BINS",
      },
      {
        id: "SERIAL_URL",
        numeric: true,
        disablePadding: false,
        sortable: false,
        label: translate("Serial URL"),
        visible: inputReportsData_detailed_hideHeaders?.includes("SERIAL_URL")
          ? false
          : dashboardType === "input3"
          ? (rows && !!rows.length
              ? Object.keys(rows[0]).includes("SERIAL_URL")
              : true) ?? true
          : false,
        sortKey: "SERIAL_URL",
      },
      {
        id: "BEGIN_URL",
        numeric: true,
        disablePadding: false,
        sortable: false,
        label: translate("BEGIN_URL"),
        visible: inputReportsData_detailed_hideHeaders?.includes("BEGIN_URL")
          ? false
          : (rows && !!rows.length
              ? dashboardType !== "input3" &&
                Object.keys(rows[0]).includes("BEGIN_URL")
              : true) ?? true,
        sortKey: "BEGIN_URL",
      },
      {
        id: "MIDDLE_URL",
        numeric: true,
        disablePadding: false,
        sortable: false,
        label: translate("MIDDLE_URL"),
        visible: inputReportsData_detailed_hideHeaders?.includes("MIDDLE_URL")
          ? false
          : dashboardType === "input3"
          ? false
          : (rows && !!rows.length
              ? Object.keys(rows[0]).includes("MIDDLE_URL")
              : true) ?? true,

        sortKey: "MIDDLE_URL",
      },
      {
        id: "END_URL",
        numeric: true,
        disablePadding: false,
        sortable: false,
        label: translate("END_URL"),
        visible: inputReportsData_detailed_hideHeaders?.includes("END_URL")
          ? false
          : dashboardType === "input3"
          ? false
          : (rows && !!rows.length
              ? Object.keys(rows[0]).includes("END_URL")
              : true) ?? true,

        sortKey: "END_URL",
      },
      {
        id: "BIN_POSITION_0",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("BIN_POSITION_0"),
        visible: inputReportsData_detailed_hideHeaders?.includes(
          "BIN_POSITION_0"
        )
          ? false
          : dashboardType === "input3"
          ? false
          : true,

        sortKey: "BIN_POSITION_0",
      },
      {
        id: "BIN_POSITION_1",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("BIN_POSITION_1"),
        visible: inputReportsData_detailed_hideHeaders?.includes(
          "BIN_POSITION_1"
        )
          ? false
          : dashboardType === "input3"
          ? false
          : true,

        sortKey: "BIN_POSITION_1",
      },
      {
        id: "BIN_POSITION_2",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("BIN_POSITION_2"),
        visible: inputReportsData_detailed_hideHeaders?.includes(
          "BIN_POSITION_2"
        )
          ? false
          : dashboardType === "input3"
          ? false
          : true,

        sortKey: "BIN_POSITION_2",
      },
      {
        id: "BIN_COLOR_0",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("BIN_COLOR_0"),
        visible: inputReportsData_detailed_hideHeaders?.includes("BIN_COLOR_0")
          ? false
          : dashboardType === "input3"
          ? false
          : true,

        sortKey: "BIN_COLOR_0",
      },
      {
        id: "BIN_COLOR_1",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("BIN_COLOR_1"),
        visible: inputReportsData_detailed_hideHeaders?.includes("BIN_COLOR_1")
          ? false
          : true,

        sortKey: "BIN_COLOR_1",
      },
      {
        id: "BIN_COLOR_2",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("BIN_COLOR_2"),
        visible: inputReportsData_detailed_hideHeaders?.includes("BIN_COLOR_2")
          ? false
          : dashboardType === "input3"
          ? false
          : true,

        sortKey: "BIN_COLOR_2",
      },

      {
        id: "BIN_CAPACITY_0",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("BIN_CAPACITY_0"),
        visible: inputReportsData_detailed_hideHeaders?.includes(
          "BIN_CAPACITY_0"
        )
          ? false
          : dashboardType === "input3"
          ? false
          : true,

        sortKey: "BIN_CAPACITY_0",
      },
      {
        id: "BIN_CAPACITY_1",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("BIN_CAPACITY_1"),
        visible: inputReportsData_detailed_hideHeaders?.includes(
          "BIN_CAPACITY_1"
        )
          ? false
          : dashboardType === "input3"
          ? false
          : true,

        sortKey: "BIN_CAPACITY_1",
      },
      {
        id: "BIN_CAPACITY_2",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("BIN_CAPACITY_2"),
        visible: inputReportsData_detailed_hideHeaders?.includes(
          "BIN_CAPACITY_1"
        )
          ? false
          : dashboardType === "input3"
          ? false
          : true,

        sortKey: "BIN_CAPACITY_2",
      },

      {
        id: "BIN_SIZE_0",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("BIN_SIZE_0"),
        visible: inputReportsData_detailed_hideHeaders?.includes(
          "BIN_CAPACITY_1"
        )
          ? false
          : dashboardType === "input3"
          ? false
          : true,

        sortKey: "BIN_SIZE_0",
      },
      {
        id: "BIN_SIZE_1",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("BIN_SIZE_1"),
        visible: inputReportsData_detailed_hideHeaders?.includes(
          "BIN_CAPACITY_1"
        )
          ? false
          : dashboardType === "input3"
          ? false
          : true,

        sortKey: "BIN_SIZE_1",
      },
      {
        id: "BIN_SIZE_2",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("BIN_SIZE_2"),
        visible: inputReportsData_detailed_hideHeaders?.includes(
          "BIN_CAPACITY_1"
        )
          ? false
          : dashboardType === "input3"
          ? false
          : true,

        sortKey: "BIN_SIZE_2",
      },
    ]);
  }, [reportsData?.data]);

  const dispatch = useDispatch();

  const handleRequestSort = async (event, property) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
    setPage(1);

    dispatch(
      filterReport(1, rowsPerPage, isAsc ? "desc" : "asc", property, "detailed")
    );
  };

  const handleSelectAllClick = (event) => {
    if (event.target.checked) {
      const newSelected = rows.map((n) => n["LIFT_ID"]);

      setSelected(uniq([...selected, ...newSelected]));
      return;
    }
    setSelected([]);
  };

  const handleClick = (event, LIFT_ID) => {
    console.log("LIFT_ID", LIFT_ID);
    const selectedIndex = selected.indexOf(LIFT_ID);
    let newSelected = [];
    if (selectedIndex === -1) {
      newSelected = newSelected.concat(selected, LIFT_ID);
    } else if (selectedIndex === 0) {
      newSelected = newSelected.concat(selected.slice(1));
    } else if (selectedIndex === selected.length - 1) {
      newSelected = newSelected.concat(selected.slice(0, -1));
    } else if (selectedIndex > 0) {
      newSelected = newSelected.concat(
        selected.slice(0, selectedIndex),
        selected.slice(selectedIndex + 1)
      );
    }

    setSelected(uniq(newSelected));
  };

  const handleChangePage = (event, newPage) => {
    newPage = newPage + 1;
    setPage(newPage);
    dispatch(filterReport(newPage, rowsPerPage, order, orderBy, "detailed"));
  };

  const handleChangeRowsPerPage = (event) => {
    const newRowsPerPage = parseInt(event.target.value, 10);
    setRowsPerPage(newRowsPerPage);
    setPage(1);
    dispatch(filterReport(1, newRowsPerPage, order, orderBy, "detailed"));
  };

  const isSelected = (name) => selected.indexOf(name) !== -1;

  return (
    <div>
      <EnhancedTableToolbar
        numSelected={selected.length}
        rows={rows}
        filterParamsData={filterParamsData}
        headCells={headCells}
        setHeadCells={setHeadCells}
        selected={selected}
        page={page}
        order={order}
        orderBy={orderBy}
        rowsPerPage={rowsPerPage}
        tabValue={tabValue}
        setTabValue={setTabValue}
        altEvent={true}
        headers={headCells.filter((head) => head?.visible).map((el) => el?.id)}
        allowAll={reportsData?.count ?? 9999999999}
      />
      <TableContainer  sx={{ maxHeight: 'calc(100vh - 279px)' }}>
        <Table
          sx={{ minWidth: 500 }}
          aria-labelledby="tableTitle"
          size={"medium"}
          key={rows.length}
          stickyHeader
        >
          <EnhancedTableHead
            numSelected={selected.length}
            selected={selected}
            reportsData={rows ? rows?.map((el) => el?.LIFT_ID) : []}
            order={order}
            orderBy={orderBy}
            onSelectAllClick={handleSelectAllClick}
            onRequestSort={handleRequestSort}
            rowCount={rows.length}
            headCells={headCells}
            setHeadCells={setHeadCells}
            page={page}
          />
          <TableBody>
            {console.log("rows", rows)}
            {rows.map((row, index) => {
              return (
                <TreeTable
                  key={row["LIFT_ID"]}
                  row={row}
                  onClick={handleClick}
                  isItemSelected={isSelected(row["LIFT_ID"])}
                  labelId={`enhanced-table-checkbox-${index}`}
                  headCells={headCells}
                  reportsData={reportsData?.data}
                />
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        rowsPerPageOptions={[10, 25, 50]}
        component="div"
        count={reportsData.count}
        rowsPerPage={rowsPerPage}
        page={page - 1}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </div>
  );
}

export default DetailedReport;
