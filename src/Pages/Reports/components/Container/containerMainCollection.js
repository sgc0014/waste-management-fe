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
import {
  filterReport,
  setAllFilter,
} from "../../../../Redux/Action/filterAction";
import { conditionForVisibility, updateQueryParam } from "@/Helper";
import { useTranslation } from "react-i18next";

function ContainerMainCollection({ tabValue, setTabValue, filterParamsData }) {
  const [order, setOrder] = React.useState("desc");
  const [orderBy, setOrderBy] = React.useState("CREATED_AT_DATE");
  const [selected, setSelected] = React.useState([]);
  const [page, setPage] = React.useState(1);
  const [totalPage, setTotalPage] = React.useState(1);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const {t:translate} = useTranslation()

  const {
    containerReport: { mainCollection: reportsData },
    containerReport_detailed_hideHeaders,
    containerReport_main_hideHeaders,
    containerReport_main_collection_hideHeaders,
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
        containerReport_main_collection_hideHeaders: filteredCells,
        containerReport_detailed_hideHeaders,
        containerReport_main_hideHeaders,
        containerReport_summaryCity_hideHeaders,
        containerReport_summaryWorkplan_hideHeaders,
      };
      dispatch(
        setAllFilter({
          containerReport_main_collection_hideHeaders: filteredCells,
          containerReport_detailed_hideHeaders,
          containerReport_main_hideHeaders,
          containerReport_summaryCity_hideHeaders,
          containerReport_summaryWorkplan_hideHeaders,
        })
      );

      if (!!filteredCells.length) {
        let currentURL =
        window &&
        window.location.protocol +
          "//" +
          window.location.host +
          window.location.pathname +
          `${window.location.search + "&" + updateQueryParam(queryParams,window.location.search.substring(1),)}`;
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
        visible:true,
        sortKey: "CREATED_AT_DATE",
      },
      {
        id: "DAY",
        numeric: false,
        disablePadding: false,
        sortable: true,
       
        label: translate("DAY"),
        visible:true,
        sortKey: "DAY",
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
            ?  Object.keys(rows[0]).includes("CITY")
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
            ?  Object.keys(rows[0]).includes("ZONE")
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
            ?  Object.keys(rows[0]).includes("REGION")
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
            ?  Object.keys(rows[0]).includes("SITE")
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
        id: "WORK_PLAN_NAME",
        numeric: false,
        disablePadding: false,
        sortable: true,
       
        label: translate("WORK_PLAN_NAME"),
        visible:true,
        sortKey: "WORK_PLAN_NAME",
      },
      {
        id: "CONTAINER_NAME",
        numeric: false,
        disablePadding: false,
        sortable: true,
       
        label: translate("CONTAINER_NAME"),
        visible:true,
        sortKey: "CONTAINER_NAME",
      },
      {
        id: "CODE_ID",
        numeric: false,
        disablePadding: false,
        sortable: true,
       
        label: translate("CODE_ID"),
        visible:true,
        sortKey: "CODE_ID",
      },
    

     

      {
        id: "IMEI",
        numeric: false,
        disablePadding: false,
        sortable: true,
       
        label: translate("IMEI"),
        visible: true,
        sortKey: "IMEI",
      },
      {
        id: "CONTAINER_ADDRESS",
        numeric: false,
        disablePadding: false,
        sortable: true,
       
        label: translate("ADDRESS"),
        visible: true,
        sortKey: "CONTAINER_ADDRESS",
      },
      {
        id: "CONTAINER_TYPE",
        numeric: false,
        disablePadding: false,
        sortable: true,
       
        label: translate("CONTAINER_TYPE"),
        visible: true,
        sortKey: "CONTAINER_TYPE",
      },
     
      {
        id: "COLLECTED_NOT_COLLECTED",
        numeric: false,
        disablePadding: false,
        sortable: true,
       
        label: translate("COLLECTED / NOT COLLECTED"),
        visible: true,
        sortKey: "COLLECTED_NOT_COLLECTED",
      },

      


      {
        id: "COLLECTION_REASON",
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate("COLLECTION_REASON"),
        visible: true,
        sortKey: "COLLECTION_REASON",
      },

      {
        id: "DRIVER_NAME",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("DRIVER_NAME"),
        visible:  true,
        sortKey: "DRIVER_NAME",
      },

      {
        id: "LICENSE_PLATE",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("LICENSE_PLATE"),
        visible:  true,
        sortKey: "LICENSE_PLATE",
      },

      {
        id: "DRIVER_REPORTED_COLLECTION_REASON",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("DRIVER REPORT"),
        visible: true,
        sortKey: "DRIVER_REPORTED_COLLECTION_REASON",
      },

      {
        id: "DRIVER_REPORTED_COLLECTION_TIME",
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate("DRIVER COLLECTED CLICK TIME"),
        visible: true,
        sortKey: "DRIVER_REPORTED_COLLECTION_TIME",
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
      filterReport(1, rowsPerPage, isAsc ? "desc" : "asc", property, 'mainCollection')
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
    dispatch(filterReport(newPage, rowsPerPage, order, orderBy, 'mainCollection'));
  };

  const handleChangeRowsPerPage = (event) => {
    const newRowsPerPage = parseInt(event.target.value, 10);
    setRowsPerPage(newRowsPerPage);
    setPage(1);
    dispatch(filterReport(1, newRowsPerPage, order, orderBy, 'mainCollection'));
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

export default ContainerMainCollection;
