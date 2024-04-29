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
} from "./containerReport";
import { translate } from "../../../../helpers/common";
import {
  filterReport,
  setAllFilter,
} from "../../../../Redux/Action/filterAction";
import { conditionForVisibility } from "@/Helper";

function SummaryCityReport({ tabValue, setTabValue, filterParamsData }) {
  const [order, setOrder] = React.useState("desc");
  const [orderBy, setOrderBy] = React.useState("CREATED_AT_DATE");
  const [selected, setSelected] = React.useState([]);
  const [page, setPage] = React.useState(1);
  const [totalPage, setTotalPage] = React.useState(1);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  const {
    containerReport: { summaryCity: reportsData },
    containerReport_main_hideHeaders,
    containerReport_detailed_hideHeaders,
    containerReport_summaryCity_hideHeaders,
    containerReport_summaryWorkplan_hideHeaders,
    selectedCity,
    selectedZone,
    selectedRegion,
    selectedSite
  } = useSelector((state) => state.filterReducer);

  const rows = reportsData?.data ?? [];

  const [headCells, setHeadCells] = React.useState([]);
  useEffect(() => {
    if (headCells) {
      console.log("test==>", headCells);
      let filteredCells = headCells
        .filter((el) => !el?.visible)
        .map((d) => d?.id);

      let queryParams = {
        containerReport_summaryCity_hideHeaders: filteredCells,
        containerReport_detailed_hideHeaders,
        containerReport_main_hideHeaders,
        containerReport_summaryWorkplan_hideHeaders,
      };
      dispatch(
        setAllFilter({
          containerReport_summaryCity_hideHeaders: filteredCells,
          containerReport_detailed_hideHeaders,
          containerReport_main_hideHeaders,
          containerReport_summaryWorkplan_hideHeaders,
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
        id: "CREATED_AT_DATE",
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate("DATE"),
        visible: containerReport_summaryCity_hideHeaders?.includes(
          "CREATED_AT_DATE"
        )
          ? false
          : true,
        sortKey: "CREATED_AT_DATE",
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
            ? containerReport_summaryCity_hideHeaders.includes("CITY")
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
            ? containerReport_summaryCity_hideHeaders.includes("ZONE")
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
            ? containerReport_summaryCity_hideHeaders.includes("REGION")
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
            ? containerReport_summaryCity_hideHeaders.includes("SITE")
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
     
      // {
      //   id: 'CODE_ID',
      //   numeric: false,
      //   disablePadding: false,
      //   sortable: true,
      //   label: translate('CODE_ID'),
      //   visible: containerReport_summaryCity_hideHeaders?.includes('CODE_ID')?false:true,
      //   sortKey: 'CODE_ID'
      // },
      {
        id: "SENSOR_OR_WORK_PLAN_LICENCE_PLATE",
        numeric: false,
        disablePadding: false,
        sortable: false,
        label: translate("VEHICLE"),
        visible: containerReport_summaryCity_hideHeaders?.includes(
          "SENSOR_OR_WORK_PLAN_LICENCE_PLATE"
        )
          ? false
          : true,
        sortKey: "SENSOR_OR_WORK_PLAN_LICENCE_PLATE",
      },

      {
        id: "TOTAL_CONTAINERS",
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate("TOTAL_CONTAINERS"),
        visible: containerReport_summaryCity_hideHeaders?.includes(
          "TOTAL_CONTAINERS"
        )
          ? false
          : true,
        sortKey: "TOTAL_CONTAINERS",
      },
      {
        id: "TOTAL_PLANNED_COLLECTED",
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate("TOTAL_PLANNED_COLLECTED"),
        visible: containerReport_summaryCity_hideHeaders?.includes(
          "TOTAL_PLANNED_COLLECTED"
        )
          ? false
          : true,
        sortKey: "TOTAL_PLANNED_COLLECTED",
      },

      {
        id: "TOTAL_OVERALL_COLLECTED",
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate("TOTAL_OVERALL_COLLECTED"),
        visible: containerReport_summaryCity_hideHeaders?.includes(
          "TOTAL_OVERALL_COLLECTED"
        )
          ? false
          : true,
        sortKey: "TOTAL_OVERALL_COLLECTED",
      },

      {
        id: "TOTAL_NOT_COLLECTED",
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate("NOT_COLLECTED"),
        visible: containerReport_summaryCity_hideHeaders?.includes(
          "TOTAL_NOT_COLLECTED"
        )
          ? false
          : true,
        sortKey: "TOTAL_NOT_COLLECTED",
      },
      // {
      //   id: 'FULL_ALARM',
      //   numeric: false,
      //   disablePadding: false,
      //   sortable: false,
      //   label: translate('FULL_ALARM'),
      //   visible: containerReport_summaryCity_hideHeaders?.includes('FULL_ALARM')?false:true,
      //   sortKey: 'FULL_ALARM'

      // },
      // {
      //   id: 'EMPTY_ALARM',
      //   numeric: false,
      //   disablePadding: false,
      //   sortable: false,
      //   label: translate('EMPTY_ALARM'),
      //   visible: containerReport_summaryCity_hideHeaders?.includes('EMPTY_ALARM')?false:true,
      //   sortKey: 'EMPTY_ALARM'

      // },
      // {
      //   id: 'MUST_COLLECT',
      //   numeric: false,
      //   disablePadding: false,
      //   sortable: false,
      //   label: translate('MUST_COLLECT'),
      //   visible: containerReport_summaryCity_hideHeaders?.includes('MUST_COLLECT')?false:true,
      //   sortKey: 'MUST_COLLECT'

      // },
      // {
      //   id: 'OFFLINE',
      //   numeric: false,
      //   disablePadding: false,
      //   sortable: false,
      //   label: translate('OFFLINE'),
      //   visible: containerReport_summaryCity_hideHeaders?.includes('OFFLINE')?false:true,
      //   sortKey: 'OFFLINE'

      // },
      // {
      //   id: 'SINCE_LAST_PICKUP',
      //   numeric: false,
      //   disablePadding: false,
      //   sortable: false,
      //   label: translate('SINCE_LAST_PICKUP'),
      //   visible: containerReport_summaryCity_hideHeaders?.includes('SINCE_LAST_PICKUP')?false:true,
      //   sortKey: 'SINCE_LAST_PICKUP'

      // },
      {
        id: "TOTAL_UNPLANNED_COLLECTED",
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate("UNPLANNED_COLLECTED"),
        visible: containerReport_summaryCity_hideHeaders?.includes(
          "TOTAL_UNPLANNED_COLLECTED"
        )
          ? false
          : true,
        sortKey: "TOTAL_UNPLANNED_COLLECTED",
      },
      // {
      //   id: 'AVERAGE_CAPACITY_DURING_COLLECTION',
      //   numeric: false,
      //   disablePadding: false,
      //   sortable: true,
      //   label: translate('AVERAGE_CAPACITY_DURING_COLLECTION'),
      //   visible: containerReport_summaryCity_hideHeaders?.includes('AVERAGE_CAPACITY_DURING_COLLECTION')?false:true,
      //   sortKey: 'AVERAGE_CAPACITY_DURING_COLLECTION'

      // },
    ]);
  }, [reportsData?.data,]);

  const dispatch = useDispatch();

  const handleRequestSort = async (event, property) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
    setPage(1);

    dispatch(
      filterReport(
        1,
        rowsPerPage,
        isAsc ? "desc" : "asc",
        property,
        "summaryCity"
      )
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
    dispatch(filterReport(newPage, rowsPerPage, order, orderBy, "summaryCity"));
  };

  const handleChangeRowsPerPage = (event) => {
    const newRowsPerPage = parseInt(event.target.value, 10);
    setRowsPerPage(newRowsPerPage);
    setPage(1);
    dispatch(filterReport(1, newRowsPerPage, order, orderBy, "summaryCity"));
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
      />
      <TableContainer  sx={{ maxHeight: 'calc(100vh - 279px)' }}>
        <Table
          sx={{ minWidth: 500 }}
          aria-labelledby="tableTitle"
          size={"medium"}
          key={rows.length} stickyHeader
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
            noCheckbox
          />
          <TableBody>
            {console.log("rows", rows)}
            {rows.map((row, index) => {
              return (
                <TreeTable
                  noCheckbox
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
        sx={{direction:'ltr'}}

        count={reportsData.count}
        rowsPerPage={rowsPerPage}
        page={page - 1}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </div>
  );
}

export default SummaryCityReport;
