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

function DetailedReport({ tabValue, setTabValue, filterParamsData }) {
  const [order, setOrder] = React.useState("desc");
  const [orderBy, setOrderBy] = React.useState("CREATED_AT_DATE");
  const [selected, setSelected] = React.useState([]);
  const [page, setPage] = React.useState(1);
  const [totalPage, setTotalPage] = React.useState(1);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  const {
    containerReport: { detailed: reportsData },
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
        containerReport_detailed_hideHeaders: filteredCells,
        containerReport_main_hideHeaders,
        containerReport_summaryCity_hideHeaders,
        containerReport_summaryWorkplan_hideHeaders,
      };
      dispatch(
        setAllFilter({
          containerReport_detailed_hideHeaders: filteredCells,
          containerReport_main_hideHeaders,
          containerReport_summaryCity_hideHeaders,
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
            ? containerReport_detailed_hideHeaders.includes("CITY")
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
            ? containerReport_detailed_hideHeaders.includes("ZONE")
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
            ? containerReport_detailed_hideHeaders.includes("REGION")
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
            ? containerReport_detailed_hideHeaders.includes("SITE")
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
        id: "CODE_ID",
        numeric: false,
        disablePadding: false,
        sortable: true,
       
        label: translate("CODE_ID"),
        visible: containerReport_detailed_hideHeaders?.includes("CODE_ID")
          ? false
          : true,
        sortKey: "CODE_ID",
      },

      {
        id: "CONTAINER_NAME",
        numeric: false,
        disablePadding: false,
        sortable: true,
       
        label: translate("CONTAINER_NAME"),
        visible: containerReport_detailed_hideHeaders?.includes(
          "CONTAINER_NAME"
        )
          ? false
          : true,
        sortKey: "CONTAINER_NAME",
      },

      {
        id: "IMEI",
        numeric: false,
        disablePadding: false,
        sortable: true,
       
        label: translate("CONTAINER_ID"),
        visible: containerReport_detailed_hideHeaders?.includes("IMEI")
          ? false
          : true,
        sortKey: "IMEI",
      },
      {
        id: "SENSOR_ID",
        numeric: false,
        disablePadding: false,
        sortable: true,
       
        label: translate("SENSOR_ID"),
        visible: containerReport_detailed_hideHeaders?.includes("SENSOR_ID")
          ? false
          : true,
        sortKey: "SENSOR_ID",
      },

      {
        id: "CONTAINER_ADDRESS",
        numeric: false,
        disablePadding: false,
        sortable: true,
       
        label: translate("ADDRESS"),
        visible: containerReport_detailed_hideHeaders?.includes(
          "CONTAINER_ADDRESS"
        )
          ? false
          : true,
        sortKey: "CONTAINER_ADDRESS",
      },

      // {
      //   id: 'CONTAINER_TYPE',
      //   numeric: false,
      //   disablePadding: false,
      //   sortable: true,
      //   label: translate('CONTAINER_TYPE'),
      //   visible: containerReport_detailed_hideHeaders?.includes('CONTAINER_TYPE')?false:true,
      //   sortKey: 'CONTAINER_TYPE'

      // },
      {
        id: "SITE_ID",
        numeric: false,
        disablePadding: false,
        sortable: true,
       
        label: translate("SITE_ID"),
        visible: containerReport_detailed_hideHeaders?.includes("SITE_ID")
          ? false
          : true,
        sortKey: "SITE_ID",
      },

      {
        id: "FIRST_TRANSMISSION_CREATED_AT",
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate("First daily Update"),
        visible: containerReport_detailed_hideHeaders?.includes(
          "FIRST_TRANSMISSION_CREATED_AT"
        )
          ? false
          : true,
        sortKey: "FIRST_TRANSMISSION_CREATED_AT",
      },

      {
        id: "FIRST_TRANSMISSION_ACTUAL_VOLUME",
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate("ACTUAL_VOLUME (%)"),
        visible: containerReport_detailed_hideHeaders?.includes(
          "FIRST_TRANSMISSION_ACTUAL_VOLUME"
        )
          ? false
          : true,
        sortKey: "FIRST_TRANSMISSION_ACTUAL_VOLUME",
      },

      {
        id: "FIRST_TRANSMISSION_ACTUAL_WEIGHT",
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate("ACTUAL_WEIGHT (KG)"),
        visible: containerReport_detailed_hideHeaders?.includes(
          "FIRST_TRANSMISSION_ACTUAL_WEIGHT"
        )
          ? false
          : true,
        sortKey: "FIRST_TRANSMISSION_ACTUAL_WEIGHT",
      },

      {
        id: "FIRST_TRANSMISSION_ACTUAL_HEIGHT",
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate("Actual Height"),
        visible: containerReport_detailed_hideHeaders?.includes(
          "FIRST_TRANSMISSION_ACTUAL_HEIGHT"
        )
          ? false
          : true,
        sortKey: "FIRST_TRANSMISSION_ACTUAL_HEIGHT",
      },

      {
        id: "TEMPERATURE",
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate("TEMPERATURE"),
        visible: containerReport_detailed_hideHeaders?.includes("TEMPERATURE")
          ? false
          : true,
        sortKey: "TEMPERATURE",
      },
      {
        id: "CONTAINER_TYPE",
        numeric: false,
        disablePadding: false,
        sortable: true,
       
        label: translate("CONTAINER_TYPE"),
        visible: containerReport_detailed_hideHeaders?.includes(
          "CONTAINER_TYPE"
        )
          ? false
          : true,
        sortKey: "CONTAINER_TYPE",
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
      />
      <TableContainer  sx={{ maxHeight: 'calc(100vh - 279px)' }}>
        <Table
          sx={{ minWidth: 500 }}
          aria-labelledby="tableTitle"
          size={"medium"}
          stickyHeader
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
