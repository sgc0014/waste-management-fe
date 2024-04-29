import { Headset } from "@mui/icons-material";
import {
  Table,
  TableBody,
  TableContainer,
  TablePagination,
  formLabelClasses,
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

function SummaryWorkplanReport({ tabValue, setTabValue, filterParamsData }) {
  const [order, setOrder] = React.useState("desc");
  const [orderBy, setOrderBy] = React.useState("CREATED_AT_DATE");
  const [selected, setSelected] = React.useState([]);
  const [page, setPage] = React.useState(1);
  const [totalPage, setTotalPage] = React.useState(1);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  const {
    containerReport: { summaryWorkplan: reportsData },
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
        containerReport_summaryWorkplan_hideHeaders: filteredCells,
        containerReport_detailed_hideHeaders,
        containerReport_main_hideHeaders,
        containerReport_summaryCity_hideHeaders,
      };
      dispatch(
        setAllFilter({
          containerReport_summaryWorkplan_hideHeaders: filteredCells,
          containerReport_detailed_hideHeaders,
          containerReport_main_hideHeaders,
          containerReport_summaryCity_hideHeaders,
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
            ? containerReport_summaryWorkplan_hideHeaders.includes("CITY")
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
            ? containerReport_summaryWorkplan_hideHeaders.includes("ZONE")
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
            ? containerReport_summaryWorkplan_hideHeaders.includes("REGION")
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
            ? containerReport_summaryWorkplan_hideHeaders.includes("SITE")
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
        id: "CREATED_AT_DATE",
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate("DATE"),
        visible: containerReport_summaryWorkplan_hideHeaders?.includes(
          "CREATED_AT_DATE"
        )
          ? false
          : true,
        sortKey: "CREATED_AT_DATE",
      },
      {
        id: "DAY",
        numeric: false,
        disablePadding: false,
        sortable: false,
        label: translate("DAY"),
        visible: containerReport_summaryWorkplan_hideHeaders?.includes("DAY")
          ? false
          : true,
        sortKey: "DAY",
      },

      // {
      //   id: 'TOTAL_WORKPLAN_CONTAINERS',
      //   numeric: false,
      //   disablePadding: false,
      //   sortable: true,
      //   label: translate('TOTAL_WORKPLAN_CONTAINERS'),
      //   visible: containerReport_summaryWorkplan_hideHeaders?.includes(''TOTAL_WORKPLAN_CONTAINERS')?false: true,
      //   sortKey: 'TOTAL_WORKPLAN_CONTAINERS'

      // },
      {
        id: "CODE_ID",
        numeric: false,
        disablePadding: false,
        sortable: false,
        label: translate("CODE_ID"),
        visible: containerReport_summaryWorkplan_hideHeaders?.includes(
          "CODE_ID"
        )
          ? false
          : true,
        sortKey: "CODE_ID",
      },
      {
        id: "CONTAINER_NAME",
        numeric: false,
        disablePadding: false,
        sortable: false,
        label: translate("CONTAINER_NAME"),
        visible: containerReport_summaryWorkplan_hideHeaders?.includes(
          "CONTAINER_NAME"
        )
          ? false
          : true,
        sortKey: "CONTAINER_NAME",
      },

      {
        id: "CONTAINER_ADDRESS",
        numeric: false,
        disablePadding: false,
        sortable: false,
        label: translate("CONTAINER_ADDRESS"),
        visible: containerReport_summaryWorkplan_hideHeaders?.includes(
          "CONTAINER_ADDRESS"
        )
          ? false
          : true,
        sortKey: "CONTAINER_ADDRESS",
      },
      {
        id: "IMEI",
        numeric: false,
        disablePadding: false,
        sortable: false,
        label: translate("CONTAINER_ID"),
        visible: containerReport_summaryWorkplan_hideHeaders?.includes("IMEI")
          ? false
          : true,
        sortKey: "IMEI",
      },

      {
        id: "COLLECTED",
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate("COLLECTED"),
        visible: containerReport_summaryWorkplan_hideHeaders?.includes(
          "COLLECTED"
        )
          ? false
          : true,
        sortKey: "COLLECTED",
      },
      {
        id: "NOT_COLLECTED",
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate("NOT_COLLECTED"),
        visible: containerReport_summaryWorkplan_hideHeaders?.includes(
          "NOT_COLLECTED"
        )
          ? false
          : true,
        sortKey: "NOT_COLLECTED",
      },

      {
        id: "BEFORE_COLLECTED_CAPACITY",
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate("CAPACITY_BEFORE_COLLECT"),
        visible: containerReport_summaryWorkplan_hideHeaders?.includes(
          "BEFORE_COLLECTED_CAPACITY"
        )
          ? false
          : true,
        sortKey: "BEFORE_COLLECTED_CAPACITY",
      },
      // {
      //   id: 'CAPACITY_DURING_COLLECTION',
      //   numeric: false,
      //   disablePadding: false,
      //   sortable: true,
      //   label: translate('CAPACITY_DURING_COLLECT'),
      //   visible: containerReport_summaryWorkplan_hideHeaders?.includes(''CAPACITY_DURING_COLLECTION')?false: true,
      //   sortKey: 'CAPACITY_DURING_COLLECTION'

      // },
      {
        id: "AFTER_COLLECTED_CAPACITY",
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate("CAPACITY_AFTER_COLLECT"),
        visible: containerReport_summaryWorkplan_hideHeaders?.includes(
          "AFTER_COLLECTED_CAPACITY"
        )
          ? false
          : true,
        sortKey: "AFTER_COLLECTED_CAPACITY",
      },

      {
        id: "CONTAINER_TYPE",
        numeric: false,
        disablePadding: false,
        sortable: false,
        label: translate("CONTAINER_TYPE"),
        visible: containerReport_summaryWorkplan_hideHeaders?.includes(
          "CONTAINER_TYPE"
        )
          ? false
          : true,
        sortKey: "CONTAINER_TYPE",
      },
      {
        id: "MAX_WASTE_HEIGHT",
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate("Max Height (M)"),
        visible: containerReport_summaryWorkplan_hideHeaders?.includes(
          "MAX_WASTE_HEIGHT"
        )
          ? false
          : true,
        sortKey: "MAX_WASTE_HEIGHT",
      },
      {
        id: "MAX_WASTE_WEIGHT",
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate("Max Weight(KG)"),
        visible: containerReport_summaryWorkplan_hideHeaders?.includes(
          "MAX_WASTE_WEIGHT"
        )
          ? false
          : true,
        sortKey: "MAX_WASTE_WEIGHT",
      },
      // {
      //   id: 'FULL_ALARM',
      //   numeric: false,
      //   disablePadding: false,
      //   sortable: false,
      //   label: translate('FULL_ALARM'),
      //   visible: containerReport_summaryWorkplan_hideHeaders?.includes(''FULL_ALARM')?false: true,
      //   sortKey: 'FULL_ALARM'

      // },
      {
        id: "COLLECTION_REASON",
        numeric: false,
        disablePadding: false,
        sortable: false,
        label: translate("COLLECTION_REASON"),
        visible: containerReport_summaryWorkplan_hideHeaders?.includes(
          "COLLECTION_REASON"
        )
          ? false
          : true,
        sortKey: "COLLECTION_REASON",
      },
      {
        id: "WORK_PLAN_NAME",
        numeric: false,
        disablePadding: false,
        sortable: false,
        label: translate("WORKPLAN_NAME"),
        visible: containerReport_summaryWorkplan_hideHeaders?.includes(
          "WORK_PLAN_NAME"
        )
          ? false
          : true,
        sortKey: "WORK_PLAN_NAME",
      },
      {
        id: "DRIVER_NAME",
        numeric: false,
        disablePadding: false,
        sortable: false,
        label: translate("DRIVER_NAME"),
        visible: containerReport_summaryWorkplan_hideHeaders?.includes(
          "DRIVER_NAME"
        )
          ? false
          : true,
        sortKey: "DRIVER_NAME",
      },
      {
        id: "LICENSE_PLATE",
        numeric: false,
        disablePadding: false,
        sortable: false,
        label: translate("VEHICLE"),
        visible: containerReport_summaryWorkplan_hideHeaders?.includes(
          "LICENSE_PLATE"
        )
          ? false
          : true,
        sortKey: "LICENSE_PLATE",
      },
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
        "summaryWorkplan"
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
    dispatch(
      filterReport(newPage, rowsPerPage, order, orderBy, "summaryWorkplan")
    );
  };

  const handleChangeRowsPerPage = (event) => {
    const newRowsPerPage = parseInt(event.target.value, 10);
    setRowsPerPage(newRowsPerPage);
    setPage(1);
    dispatch(
      filterReport(1, newRowsPerPage, order, orderBy, "summaryWorkplan")
    );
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
      <TableContainer sx={{ maxHeight: 'calc(100vh - 279px)' }} >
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

export default SummaryWorkplanReport;
