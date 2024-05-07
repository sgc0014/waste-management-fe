import {
  Table,
  TableBody,
  TableContainer,
  TablePagination,
} from "@mui/material";
import { isEmpty, uniq } from "lodash";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  filterReport,
  setAllFilter,
} from "../../../../Redux/Action/filterAction";
import { translate } from "../../../../helpers/common";
import { EnhancedTableHead, EnhancedTableToolbar, TreeTable } from ".";
import { conditionForVisibility } from "@/Helper";

function MainReport({ tabValue, setTabValue, filterParamsData }) {
  const {
    inputReportsData: { main: reportsData },
    dashboardType,
    inputReportsData_summary_hideHeaders,
    inputReportsData_main_hideHeaders,
    inputReportsData_detailed_hideHeaders,
    selectedCity,
    selectedZone,
    selectedRegion,
    selectedSite
  } = useSelector((state) => state.filterReducer);
  const [order, setOrder] = React.useState("desc");
  const [orderBy, setOrderBy] = React.useState("EVENT_START");
  const [selected, setSelected] = React.useState([]);
  const [page, setPage] = React.useState(1);
  const [totalPage, setTotalPage] = React.useState(1);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const [headCells, setHeadCells] = React.useState([]);

  useEffect(() => {
    if (headCells) {
      console.log("test==>", headCells);
      let filteredCells = headCells
        .filter((el) => !el?.visible)
        .map((d) => d?.id);

      let queryParams = {
        inputReportsData_main_hideHeaders: filteredCells,
        inputReportsData_summary_hideHeaders,
        inputReportsData_detailed_hideHeaders,
      };
      dispatch(
        setAllFilter({
          inputReportsData_main_hideHeaders: filteredCells,
          inputReportsData_summary_hideHeaders,
          inputReportsData_detailed_hideHeaders,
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
        label: inputReportsData_main_hideHeaders.includes("LIFT_ID")
          ? false
          : dashboardType === "input3"
          ? translate("LIFT_ID")
          : translate("EVENT_ID"),
        visible: true,
        sortKey: "LIFT_ID",
      },
      {
        id: "PLATE_ID",
        numeric: true,
        disablePadding: false,
        sortable: false,
        label: translate("LICENSE_PLATE_ID"),
        visible: inputReportsData_main_hideHeaders.includes("PLATE_ID")
          ? false
          : true,
        sortKey: "PLATE_ID",
      },
      {
        id: "SERIAL",
        numeric: true,
        disablePadding: false,
        sortable: false,
        label: translate("CONTAINER_SERIAL"),
        visible: inputReportsData_main_hideHeaders.includes("SERIAL")
          ? false
          : dashboardType === "input3"
          ? true
          : false,
        sortKey: "SERIAL",
      },
      {
        id: "EVENT_START",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("EVENT_START"),
        visible: inputReportsData_main_hideHeaders.includes("EVENT_START")
          ? false
          : true,
        sortKey: "EVENT_START",
      },
      {
        id: "EVENT_END",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("EVENT_END"),
        visible: inputReportsData_main_hideHeaders.includes("EVENT_END")
          ? false
          : true,
        sortKey: "EVENT_END",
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
        id: dashboardType === "input3" ? "TOTAL_BINS" : "TOTAL_BINS",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label:
          dashboardType === "input3"
            ? translate("Containers")
            : translate("TOTAL_BINS"),
        visible: inputReportsData_main_hideHeaders.includes("ble")
          ? false
          : true,
        sortKey: "TOTAL_BINS",
      },
      // {
      //   id: 'actions',
      //   numeric: true,
      //   sortable: false,
      //   disablePadding: false,
      //   label: 'Actions',
      //   visible: true

      // }
    ]);
  }, [reportsData?.data]);

  const keyValues = !isEmpty(reportsData?.data)
    ? Object.keys(reportsData?.data) ?? []
    : [];
  const rows =
    dashboardType === "input3"
      ? reportsData?.data
      : keyValues.length > 0
      ? keyValues.map((key) => reportsData?.data[key][0]) ?? []
      : [];

  console.log("MAIN REPORTS ROW==>>", reportsData);

  const authState = useSelector((state) => state.authReducer);

  const dispatch = useDispatch();

  const handleRequestSort = async (event, property) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
    setPage(1);

    dispatch(
      filterReport(1, rowsPerPage, isAsc ? "desc" : "asc", property, "main")
    );
  };

  const handleSelectAllClick = (event) => {
    if (event.target.checked) {
      const newSelected = rows.map((n) => n["EVENT_ID"]);

      setSelected(uniq([...selected, ...newSelected]));
      return;
    }
    setSelected([]);
  };

  const handleClick = (event, EVENT_ID) => {
    const selectedIndex = selected.indexOf(EVENT_ID);
    let newSelected = [];
    if (selectedIndex === -1) {
      newSelected = newSelected.concat(selected, EVENT_ID);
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
    dispatch(filterReport(newPage, rowsPerPage, order, orderBy, "main"));
  };

  const handleChangeRowsPerPage = (event) => {
    const newRowsPerPage = parseInt(event.target.value, 10);
    setRowsPerPage(newRowsPerPage);
    setPage(1);
    dispatch(filterReport(1, newRowsPerPage, order, orderBy, "main"));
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
        headers={headCells.filter((head) => head?.visible).map((el) => el?.id)}
        allowAll={true}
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
            reportsData={
              rows && !!rows.length ? rows?.map((el) => el?.EVENT_ID) : []
            }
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
                  key={
                    dashboardType === "input3"
                      ? row["LIFT_ID"]
                      : row["EVENT_ID"]
                  }
                  row={row}
                  onClick={handleClick}
                  isItemSelected={isSelected(
                    dashboardType === "input3" ? row["LIFT_ID"] : row["LIFT_ID"]
                  )}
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

export default MainReport;
