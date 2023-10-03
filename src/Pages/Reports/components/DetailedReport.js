import { Headset } from "@mui/icons-material";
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
  EnhancedTableHead,
  EnhancedTableToolbar,
  TreeTable,
} from "./truckReport";
import { translate } from "../../../helpers/common";
import { filterReport } from "../../../Redux/Action/filterAction";

function DetailedReport({ tabValue, setTabValue, filterParamsData }) {
  const [order, setOrder] = React.useState("desc");
  const [orderBy, setOrderBy] = React.useState("EVENT_START");
  const [selected, setSelected] = React.useState([]);
  const [page, setPage] = React.useState(1);
  const [totalPage, setTotalPage] = React.useState(1);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  const {
    reportsData: { detailed: reportsData },
    dashboardType,
  } = useSelector((state) => state.filterReducer);

  const rows = reportsData?.data ?? [];
  console.log("DETAIL REPORTS ROW==>>", reportsData, rows);
  const [headCells, setHeadCells] = React.useState([]);

  useEffect(() => {
    setHeadCells([
      {
        id: "LIFT_ID",
        numeric: false,
        disablePadding: true,
        sortable: false,
        label: translate("LIFT_ID"),
        visible:
          (rows && !!rows.length
            ? Object.keys(rows[0]).includes("LIFT_ID")
            : true) ?? true,

        sortKey: "LIFT_ID",
      },
      {
        id: "SERIAL",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("CONTAINER_SERIAL"),
        visible: dashboardType === "input3" ? true : false,
        sortKey: "SERIAL",
      },
      {
        id: "CITY",
        numeric: false,
        disablePadding: true,
        sortable: true,
        label: translate("CITY"),
        visible:
          (rows && !!rows.length
            ? Object.keys(rows[0]).includes("CITY")
            : true) ?? true,

        sortKey: "CITY",
      },
      {
        id: "ZONE",
        numeric: false,
        disablePadding: true,
        sortable: true,
        label: translate("ZONE"),
        visible:
          (rows && !!rows.length
            ? Object.keys(rows[0]).includes("ZONE")
            : true) ?? true,

        sortKey: "ZONE",
      },
      {
        id: "LICENSE_PLATE_ID",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("LICENSE_PLATE_ID"),
        visible:
          (rows && !!rows.length
            ? Object.keys(rows[0]).includes("LICENSE_PLATE_ID")
            : true) ?? true,

        sortKey: "LICENSE_PLATE_ID",
      },
      {
        id: "EVENT_START",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("EVENT_START"),
        visible:
          (rows && !!rows.length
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
        visible:
          (rows && !!rows.length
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
        visible:
          (rows && !!rows.length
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
        visible:
          (rows && !!rows.length
            ? Object.keys(rows[0]).includes("GPS_LOCATION")
            : true) ?? true,

        sortKey: "GPS_LOCATION",
      },

      {
        id: dashboardType === "input3" ? "TOTAL_BINS" : "TOTAL_BINS",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label:
          dashboardType === "input3"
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
        label:
          translate("Serial URL"),
        visible:
          dashboardType === "input3" ?
            ((rows && !!rows.length
              ?
              Object.keys(rows[0]).includes("SERIAL_URL")
              : true) ?? true)
            : false,
        sortKey: "SERIAL_URL",
      },
      {
        id: "BEGIN_URL",
        numeric: true,
        disablePadding: false,
        sortable: false,
        label: translate("BEGIN_URL"),
        visible:
          (rows && !!rows.length
            ?
            dashboardType !== "input3" && Object.keys(rows[0]).includes("BEGIN_URL")

            : true) ?? true,
        sortKey: "BEGIN_URL",
      },
      {
        id: "MIDDLE_URL",
        numeric: true,
        disablePadding: false,
        sortable: false,
        label: translate("MIDDLE_URL"),
        visible:
          dashboardType === "input3"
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
        visible:
          dashboardType === "input3"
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
        visible:
          dashboardType === "input3"
            ? false
            : (rows && !!rows.length
              ? Object.keys(rows[0]).includes("BIN_POSITION_0")
              : true) ?? true,

        sortKey: "BIN_POSITION_0",
      },
      {
        id: "BIN_POSITION_1",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("BIN_POSITION_1"),
        visible:
          dashboardType === "input3"
            ? false
            : (rows && !!rows.length
              ? Object.keys(rows[0]).includes("BIN_POSITION_1")
              : true) ?? true,

        sortKey: "BIN_POSITION_1",
      },
      {
        id: "BIN_POSITION_2",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("BIN_POSITION_2"),
        visible:
          dashboardType === "input3"
            ? false
            : (rows && !!rows.length
              ? Object.keys(rows[0]).includes("BIN_POSITION_2")
              : true) ?? true,

        sortKey: "BIN_POSITION_2",
      },
      {
        id: "BIN_POSITION_3",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("BIN_POSITION_3"),
        visible:
          dashboardType === "input3"
            ? false
            : (rows && !!rows.length
              ? Object.keys(rows[0]).includes("BIN_POSITION_3")
              : true) ?? true,

        sortKey: "BIN_POSITION_3",
      },
      {
        id: "BIN_POSITION_4",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("BIN_POSITION_4"),
        visible:
          dashboardType === "input3"
            ? false
            : (rows && !!rows.length
              ? Object.keys(rows[0]).includes("BIN_POSITION_4")
              : true) ?? true,

        sortKey: "BIN_POSITION_4",
      },
      {
        id: "BIN_POSITION_5",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("BIN_POSITION_5"),
        visible:
          dashboardType === "input3"
            ? false
            : (rows && !!rows.length
              ? Object.keys(rows[0]).includes("BIN_POSITION_5")
              : true) ?? true,

        sortKey: "BIN_POSITION_5",
      },
      {
        id: "BIN_COLOR_0",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("BIN_COLOR_0"),
        visible:
          dashboardType === "input3"
            ? false
            : (rows && !!rows.length
              ? Object.keys(rows[0]).includes("BIN_COLOR_0")
              : true) ?? true,

        sortKey: "BIN_COLOR_0",
      },
      {
        id: "BIN_COLOR_1",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("BIN_COLOR_1"),
        visible:
          (rows && !!rows.length
            ? Object.keys(rows[0]).includes("BIN_COLOR_1")
            : true) ?? true,

        sortKey: "BIN_COLOR_1",
      },
      {
        id: "BIN_COLOR_2",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("BIN_COLOR_2"),
        visible:
          dashboardType === "input3"
            ? false
            : (rows && !!rows.length
              ? Object.keys(rows[0]).includes("BIN_COLOR_2")
              : true) ?? true,

        sortKey: "BIN_COLOR_2",
      },
      {
        id: "BIN_COLOR_3",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("BIN_COLOR_3"),
        visible:
          dashboardType === "input3"
            ? false
            : (rows && !!rows.length
              ? Object.keys(rows[0]).includes("BIN_COLOR_3")
              : true) ?? true,

        sortKey: "BIN_COLOR_3",
      },
      {
        id: "BIN_COLOR_4",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("BIN_COLOR_4"),
        visible:
          dashboardType === "input3"
            ? false
            : (rows && !!rows.length
              ? Object.keys(rows[0]).includes("BIN_COLOR_4")
              : true) ?? true,

        sortKey: "BIN_COLOR_4",
      },
      {
        id: "BIN_COLOR_5",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("BIN_COLOR_5"),
        visible:
          dashboardType === "input3"
            ? false
            : (rows && !!rows.length
              ? Object.keys(rows[0]).includes("BIN_COLOR_5")
              : true) ?? true,

        sortKey: "BIN_COLOR_5",
      },
      {
        id: "BIN_CAPACITY_0",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("BIN_CAPACITY_0"),
        visible:
          dashboardType === "input3"
            ? false
            : (rows && !!rows.length
              ? Object.keys(rows[0]).includes("BIN_CAPACITY_0")
              : true) ?? true,

        sortKey: "BIN_CAPACITY_0",
      },
      {
        id: "BIN_CAPACITY_1",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("BIN_CAPACITY_1"),
        visible:
          dashboardType === "input3"
            ? false
            : (rows && !!rows.length
              ? Object.keys(rows[0]).includes("BIN_CAPACITY_1")
              : true) ?? true,

        sortKey: "BIN_CAPACITY_1",
      },
      {
        id: "BIN_CAPACITY_2",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("BIN_CAPACITY_2"),
        visible:
          dashboardType === "input3"
            ? false
            : (rows && !!rows.length
              ? Object.keys(rows[0]).includes("BIN_CAPACITY_2")
              : true) ?? true,

        sortKey: "BIN_CAPACITY_2",
      },
      {
        id: "BIN_CAPACITY_3",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("BIN_CAPACITY_3"),
        visible:
          dashboardType === "input3"
            ? false
            : (rows && !!rows.length
              ? Object.keys(rows[0]).includes("BIN_CAPACITY_3")
              : true) ?? true,

        sortKey: "BIN_CAPACITY_3",
      },
      {
        id: "BIN_CAPACITY_4",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("BIN_CAPACITY_4"),
        visible:
          dashboardType === "input3"
            ? false
            : (rows && !!rows.length
              ? Object.keys(rows[0]).includes("BIN_CAPACITY_4")
              : true) ?? true,

        sortKey: "BIN_CAPACITY_4",
      },
      {
        id: "BIN_CAPACITY_5",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("BIN_CAPACITY_5"),
        visible:
          dashboardType === "input3"
            ? false
            : (rows && !!rows.length
              ? Object.keys(rows[0]).includes("BIN_CAPACITY_5")
              : true) ?? true,

        sortKey: "BIN_CAPACITY_5",
      },
      {
        id: "BIN_SIZE_0",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("BIN_SIZE_0"),
        visible:
          dashboardType === "input3"
            ? false
            : (rows && !!rows.length
              ? Object.keys(rows[0]).includes("BIN_SIZE_0")
              : true) ?? true,

        sortKey: "BIN_SIZE_0",
      },
      {
        id: "BIN_SIZE_1",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("BIN_SIZE_1"),
        visible:
          dashboardType === "input3"
            ? false
            : (rows && !!rows.length
              ? Object.keys(rows[0]).includes("BIN_SIZE_1")
              : true) ?? true,

        sortKey: "BIN_SIZE_1",
      },
      {
        id: "BIN_SIZE_2",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("BIN_SIZE_2"),
        visible:
          dashboardType === "input3"
            ? false
            : (rows && !!rows.length
              ? Object.keys(rows[0]).includes("BIN_SIZE_2")
              : true) ?? true,

        sortKey: "BIN_SIZE_2",
      },
      {
        id: "BIN_SIZE_3",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("BIN_SIZE_3"),
        visible:
          dashboardType === "input3"
            ? false
            : (rows && !!rows.length
              ? Object.keys(rows[0]).includes("BIN_SIZE_3")
              : true) ?? true,

        sortKey: "BIN_SIZE_3",
      },
      {
        id: "BIN_SIZE_4",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("BIN_SIZE_4"),
        visible:
          dashboardType === "input3"
            ? false
            : (rows && !!rows.length
              ? Object.keys(rows[0]).includes("BIN_SIZE_4")
              : true) ?? true,

        sortKey: "BIN_SIZE_4",
      },
      {
        id: "BIN_SIZE_5",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("BIN_SIZE_5"),
        visible:
          dashboardType === "input3"
            ? false
            : (rows && !!rows.length
              ? Object.keys(rows[0]).includes("BIN_SIZE_5")
              : true) ?? true,

        sortKey: "BIN_SIZE_5",
      },
    ])
  }, [reportsData?.data])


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
      <TableContainer>
        <Table
          sx={{ minWidth: 500 }}
          aria-labelledby="tableTitle"
          size={"medium"}
          key={rows.length}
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
