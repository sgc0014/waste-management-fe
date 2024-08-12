import {
  Table,
  TableBody,
  TableContainer,
  TablePagination
} from '@mui/material';
import { isEmpty, uniq } from 'lodash';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { filterReport } from '../../../../Redux/Action/filterAction';
import { EnhancedTableHead, EnhancedTableToolbar, TreeTable } from '.';
import { conditionForVisibility } from '@/Helper';
import { useTranslation } from 'react-i18next';

function MainReport({ tabValue, setTabValue, filterParamsData }) {
  const {
    input4Report: { main: reportsData },
    selectedCity,
    selectedZone,
    selectedRegion,
    selectedSite
  } = useSelector((state) => state.filterReducer);
  const {t:translate} = useTranslation()


const rows =
reportsData?.data;

console.log('tt',rows && !!rows.length &&  Object.keys(rows[0]).includes('ZONE'))
  const [order, setOrder] = React.useState('desc');
  const [orderBy, setOrderBy] = React.useState('EVENT_START');
  const [selected, setSelected] = React.useState([]);
  const [page, setPage] = React.useState(1);
  const [totalPage, setTotalPage] = React.useState(1);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const [headCells, setHeadCells] = React.useState([]);

  useEffect(() => {
    setHeadCells(
      [
        {
          id: 'LIFT_ID',
          numeric: true,
          disablePadding: false,
          sortable: true,
          label:'LIFT_ID',
          visible: true,
          sortKey: 'LIFT_ID'
        },
        
        {
          id: 'CITY',
          numeric: true,
          disablePadding: false,
          sortable: true,
          label: translate('CITY'),
          visible:
          (rows && !!rows.length
            ? conditionForVisibility(
                "city",
                selectedCity,
                selectedZone,
                selectedRegion,
                selectedSite
              )
              ? Object.keys(rows[0]).includes("CITY")
              : false
            : conditionForVisibility(
                "city",
                selectedCity,
                selectedZone,
                selectedRegion,
                selectedSite
              )) ?? true,
          
          sortKey: 'CITY'
        },
        {
          id: 'ZONE',
          numeric: true,
          disablePadding: false,
          sortable: true,
          label: translate('ZONE'),
          visible:
          (rows && !!rows.length
            ? conditionForVisibility(
                "zone",
                selectedCity,
                selectedZone,
                selectedRegion,
                selectedSite
              )
              ? Object.keys(rows[0]).includes("ZONE")
              : false
            : conditionForVisibility(
                "zone",
                selectedCity,
                selectedZone,
                selectedRegion,
                selectedSite
              )) ?? true,
            
          sortKey: 'ZONE'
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
              ? Object.keys(rows[0]).includes("REGION")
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
              ? Object.keys(rows[0]).includes("SITE")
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
          id: 'PLATE_ID',
          numeric: true,
          disablePadding: false,
          sortable: true,
          label: translate('LICENSE_PLATE_ID'),
          visible: true,
          sortKey: 'LICENSE_PLATE_ID'
        },
        {
          id: 'EVENT_START',
          numeric: true,
          disablePadding: false,
          sortable: true,
          label: translate('EVENT_START'),
          visible: true,
          sortKey: 'EVENT_START'
        },
        {
          id: 'EVENT_END',
          numeric: true,
          disablePadding: false,
          sortable: true,
          label: translate('EVENT_END'),
          visible: true,
          sortKey: 'EVENT_END'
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
        id: "PIC_URL",
        numeric: true,
        disablePadding: false,
        sortable: false,
        label: translate("PIC_URL"),
        visible:
          (rows && !!rows.length
            ? Object.keys(rows[0]).includes("PIC_URL")
            : true) ?? true,

        sortKey: "PIC_URL",
      },
        {
          id: 'TOTAL_BINS',
          numeric: true,
          disablePadding: false,
          sortable: false,
          label:'Containers',
          visible: true,
          sortKey: 'TOTAL_BINS'
        },
        {
          id: 'CONTAINER_CLASS',
          numeric: true,
          disablePadding: false,
          sortable: true,
          label: translate('Container Class'),
          visible: true,
          sortKey: 'CONTAINER_CLASS'
        },
        
      ]);
  }, [reportsData?.data]);



  console.log('MAIN REPORTS ROW==>>', reportsData);

  const authState = useSelector((state) => state.authReducer);

  const dispatch = useDispatch();

  const handleRequestSort = async (event, property) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
    setPage(1);

    dispatch(
      filterReport(1, rowsPerPage, isAsc ? 'desc' : 'asc', property, 'main')
    );
  };

  const handleSelectAllClick = (event) => {
    if (event.target.checked) {
      const newSelected = rows.map((n) => n['EVENT_ID']);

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
    dispatch(filterReport(newPage, rowsPerPage, order, orderBy, 'main'));
  };

  const handleChangeRowsPerPage = (event) => {
    const newRowsPerPage = parseInt(event.target.value, 10);
    setRowsPerPage(newRowsPerPage);
    setPage(1);
    dispatch(filterReport(1, newRowsPerPage, order, orderBy, 'main'));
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
          size={'medium'}
          key={rows ? rows.length : 0}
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
            rowCount={rows ? rows.length : 0}

            headCells={headCells}
            setHeadCells={setHeadCells}
            page={page}
          />
          <TableBody>
            {console.log('rows', rows)}
            {rows && rows.map((row, index) => {
              return (
                <TreeTable
                  key={
                    row['LIFT_ID']
                  }
                  row={row}
                  onClick={handleClick}
                  isItemSelected={isSelected(
                    row['LIFT_ID']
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

export default MainReport;
