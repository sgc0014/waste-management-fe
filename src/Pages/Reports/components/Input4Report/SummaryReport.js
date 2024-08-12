import {
  Box,
  Table,
  TableBody,
  TableContainer,
  TablePagination
} from '@mui/material';
import { uniq } from 'lodash';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { filterReport } from '../../../../Redux/Action/filterAction';
import { EnhancedTableHead, EnhancedTableToolbar, TreeTable } from '.';
import { conditionForVisibility } from '@/Helper';
import { useTranslation } from 'react-i18next';

function SummaryReport({ tabValue, setTabValue, filterParamsData }) {
  const [order, setOrder] = React.useState('desc');
  const [orderBy, setOrderBy] = React.useState('EVENT_START');
  const [selected, setSelected] = React.useState([]);
  const [page, setPage] = React.useState(1);
  const [totalPage, setTotalPage] = React.useState(1);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const {t:translate} = useTranslation()

  const {
   
    selectedCity,
    selectedZone,
   
    input4Report: { summary: reportsData },
    
    selectedRegion,
    selectedSite
  } = useSelector((state) => state.filterReducer);
  const rows = reportsData?.data ?? [];

  console.log(' SUMMARY row==>>', reportsData);
  const [headCells, setHeadCells] = React.useState([]);

  useEffect(() => {
    setHeadCells([
      {
        id: 'PLATE_ID',
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate('PLATE_ID'),
        visible:
          (rows && !!rows.length
            ? Object.keys(rows[0]).includes('PLATE_ID')
            : true) ?? true,
        sortKey: 'PLATE_ID'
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
        id: 'EVENT_START',
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate('EVENT_START'),
        visible:
          (rows && !!rows.length
            ? Object.keys(rows[0]).includes('EVENT_START')
            : true) ?? true,
        sortKey: 'EVENT_START'
      },
      {
        id: 'TOTAL_LIFTS',
        numeric: true,
        disablePadding: false,
        sortable: false,
        label: translate('TOTAL_LIFTS'),
        visible:
          (rows && !!rows.length
            ? Object.keys(rows[0]).includes('TOTAL_LIFTS')
            : true) ?? true,
        sortKey: 'TOTAL_LIFTS'
      },
      {
        id: 'TOTAL_BINS',
        numeric: true,
        disablePadding: false,
        sortable: false,
        label: `${translate('Containers')}`,
        visible:
          (rows && !!rows.length
            ? Object.keys(rows[0]).includes('TOTAL_BINS')
            : true) ?? true,
        sortKey: 'TOTAL_BINS'
      },
      {
        id: 'SERIAL',
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate('Container Serial'),
        visible:
          rows && !!rows.length
            ? Object.keys(rows[0]).includes('SERIAL')
            : true,
        sortKey: 'SERIAL'
      },
     
      {
        id: 'ON_GROUND_BINS',
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate('ON_THE_GROUND_BINS'),
        visible: true,
        sortKey: 'ON_GROUND_BINS'
      },
      {
        id: 'UNDER_GROUND_BINS',
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate('UNDER_GROUND_BINS'),
        visible:
          rows && !!rows.length
            ? Object.keys(rows[0]).includes('UNDER_GROUND_BINS')
            : true,
        sortKey: 'UNDER_GROUND_BINS'
      }
    ]);
  }, [reportsData?.data]);

  const authState = useSelector((state) => state.authReducer);

  const dispatch = useDispatch();

  const handleRequestSort = async (event, property) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
    setPage(1);

    dispatch(
      filterReport(1, rowsPerPage, isAsc ? 'desc' : 'asc', property, 'summary')
    );
  };

  const handleSelectAllClick = (event) => {
    if (event.target.checked) {
      const newSelected = rows.map((n) => n['LIFT_ID']);

      setSelected(uniq([...selected, ...newSelected]));
      return;
    }
    setSelected([]);
  };

  const handleClick = (event, LIFT_ID) => {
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
    dispatch(filterReport(newPage, rowsPerPage, order, orderBy, 'summary'));
  };

  const handleChangeRowsPerPage = (event) => {
    const newRowsPerPage = parseInt(event.target.value, 10);
    setRowsPerPage(newRowsPerPage);
    setPage(1);
    dispatch(filterReport(1, newRowsPerPage, order, orderBy, 'summary'));
  };
  console.log('selected', selected);
  const isSelected = (name) => selected.indexOf(name) !== -1;

  return (
    <Box>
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
        hidePageEvents={true}
        allowAll={true}
      />
      <TableContainer  sx={{ maxHeight: 'calc(100vh - 279px)' }}>
        <Table
          sx={{ minWidth: 500 }}
          aria-labelledby="tableTitle"
          size={'medium'}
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
            noCheckbox={true}
          />
          {console.log('rows', rows)}
          <TableBody>
            {rows.map((row, index) => {
              return (
                <TreeTable
                  key={row['LIFT_ID']}
                  row={row}
                  onClick={handleClick}
                  isItemSelected={isSelected(row['LIFT_ID'])}
                  labelId={`enhanced-table-checkbox-${index}`}
                  headCells={headCells}
                  reportsData={reportsData?.data}
                  noCheckbox={true}
                />
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        rowsPerPageOptions={[10, 25, 50]}
        component="div"
        count={'many'}
        sx={{direction:'ltr'}}

        rowsPerPage={rowsPerPage}
        page={page - 1}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Box>
  );
}

export default SummaryReport;
