import { Box, Table, TableBody, TableContainer, TablePagination } from '@mui/material';
import { uniq } from 'lodash';
import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { EnhancedTableHead, EnhancedTableToolbar, TreeTable } from './truckReport';
import { translate } from '../../../helpers/common';
import { filterReport } from '../../../Redux/Action/filterAction';

function SummaryReport({
  tabValue,
  setTabValue,
}) {
  const [order, setOrder] = React.useState('desc');
  const [orderBy, setOrderBy] = React.useState('EVENT_START');
  const [selected, setSelected] = React.useState([]);
  const [page, setPage] = React.useState(1);
  const [totalPage, setTotalPage] = React.useState(1);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);



  const {
    zones,
    destinations,
    vechiles,
    selectedDate,
    selectedCity,
    selectedZone,
    selectedVechile,
    selectBinPosition,
    selectBinColorOptions,
    selectBinSizeOptions,
    selectedCapacityOptions,
    reportsData: {
      summary: reportsData
    },
    selectedMeasures,
    selectBinPositionOptions,
    group_by
  } = useSelector((state) => state.filterReducer);
  const keyValues = Object.keys(reportsData?.data)
  const rows = reportsData?.data ?? [];

  const [headCells, setHeadCells] = React.useState([

    {
      id: 'PLATE_ID',
      numeric: true,
      disablePadding: false,
      sortable: true,
      label: translate('PLATE_ID'),
      visible: (rows && !!rows.length ? Object.keys(rows[0]).includes('PLATE_ID') : true) ?? true,
      sortKey: 'PLATE_ID'
    },
    {
      id: 'CITY',
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate('CITY'),
      visible: (rows && !!rows.length ? Object.keys(rows[0]).includes('CITY') : true) ?? true,
      sortKey: 'CITY'


    },
    {
      id: 'EVENT_START',
      numeric: true,
      disablePadding: false,
      sortable: true,
      label: translate('EVENT_START'),
      visible: (rows && !!rows.length ? Object.keys(rows[0]).includes('EVENT_START') : true) ?? true,
      sortKey: 'EVENT_START'

    },
    {
      id: 'TOTAL_LIFTS',
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: translate('TOTAL_LIFTS'),
      visible: (rows && !!rows.length ? Object.keys(rows[0]).includes('TOTAL_LIFTS') : true) ?? true,
      sortKey: 'TOTAL_LIFTS'


    },
    {
      id: 'TOTAL_BINS',
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: translate('TOTAL_BINS'),
      visible: (rows && !!rows.length ? Object.keys(rows[0]).includes('TOTAL_BINS') : true) ?? true,
      sortKey: 'TOTAL_BINS'


    },
    {
      id: 'POSITION_OPEN',
      numeric: true,
      disablePadding: false,
      sortable: true,
      label: translate('POSITION_OPEN'),
      visible: (rows && !!rows.length ? Object.keys(rows[0]).includes('POSITION_OPEN') : true) ?? true,
      sortKey: 'POSITION_OPEN'


    },
    {
      id: 'POSITION_CLOSE',
      numeric: true,
      disablePadding: false,
      sortable: true,
      label: translate('POSITION_CLOSE'),
      visible: (rows && !!rows.length ? Object.keys(rows[0]).includes('POSITION_CLOSE') : true) ?? true,
      sortKey: 'POSITION_CLOSE'


    },
    {
      id: 'SIZE_240_360',
      numeric: true,
      disablePadding: false,
      sortable: true,
      label: '240/360',
      visible: (rows && !!rows.length ? Object.keys(rows[0]).includes('SIZE_240_360') : true) ?? true,
      sortKey: 'SIZE_240_360'


    },
    {
      id: 'SIZE_770_1100',
      numeric: true,
      disablePadding: false,
      sortable: true,
      label: '770/1100',
      visible: (rows && !!rows.length ? Object.keys(rows[0]).includes('SIZE_770_1100') : true) ?? true,
      sortKey: 'SIZE_770_1100'


    },
    {
      id: 'COLOR_GREEN',
      numeric: true,
      disablePadding: false,
      sortable: true,
      label: translate('COLOR_GREEN'),
      visible: (rows && !!rows.length ? Object.keys(rows[0]).includes('COLOR_GREEN') : true) ?? true,
      sortKey: 'COLOR_GREEN'


    },
    {
      id: 'COLOR_BLUE',
      numeric: true,
      disablePadding: false,
      sortable: true,
      label: translate('COLOR_BLUE'),
      visible: (rows && !!rows.length ? Object.keys(rows[0]).includes('COLOR_BLUE') : true) ?? true,
      sortKey: 'COLOR_BLUE'


    },
    {
      id: 'COLOR_ORANGE',
      numeric: true,
      disablePadding: false,
      sortable: true,
      label: translate('COLOR_ORANGE'),
      visible: (rows && !!rows.length ? Object.keys(rows[0]).includes('COLOR_ORANGE') : true) ?? true,
      sortKey: 'COLOR_ORANGE'


    },
    {
      id: 'COLOR_UNKNOWN',
      numeric: true,
      disablePadding: false,
      sortable: true,
      label: translate('COLOR_UNKNOWN'),
      visible: (rows && !!rows.length ? Object.keys(rows[0]).includes('COLOR_UNKNOWN') : true) ?? true,
      sortKey: 'COLOR_UNKNOWN'


    },
    {
      id: 'CAPACITY_0',
      numeric: true,
      disablePadding: false,
      sortable: true,
      label: translate('CAPACITY_0'),
      visible: (rows && !!rows.length ? Object.keys(rows[0]).includes('CAPACITY_0') : true) ?? true,
      sortKey: 'CAPACITY_0'


    },
    {
      id: 'CAPACITY_50',
      numeric: true,
      disablePadding: false,
      sortable: true,
      label: translate('CAPACITY_50'),
      visible: (rows && !!rows.length ? Object.keys(rows[0]).includes('CAPACITY_50') : true) ?? true,
      sortKey: 'CAPACITY_50'


    },
    {
      id: 'CAPACITY_100',
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: translate('CAPACITY_100'),
      visible: (rows && !!rows.length ? Object.keys(rows[0]).includes('CAPACITY_100') : true) ?? true,
      sortKey: 'CAPACITY_100'

    },
  ]
  )

  const authState = useSelector((state) => state.authReducer);

  const dispatch = useDispatch();



  const filterParamsData = () => {
    const finalZone = !!selectedZone.length
      ? selectedZone.reduce((f, s) => `${f}','${s}`)
      : undefined;
    const finalCity = !!selectedCity.length
      ? selectedCity.reduce((f, s) => `${f}','${s}`)
      : !!destinations.length
        ? destinations.reduce((f, s) => `${f}','${s}`)
        : undefined;
    const finalVechile = !!selectedVechile.length
      ? selectedVechile.reduce((f, s) => `${f}','${s}`)
      : !!vechiles.length
        ? vechiles.reduce((f, s) => `${f}','${s}`)
        : undefined;
    const finalMeasure = !!selectedMeasures.length
      ? selectedMeasures.reduce((f, s) => `${f}','${s}`)
      : undefined;


    const finalShowColor = !!selectBinColorOptions.length
      ? selectBinColorOptions.reduce((f, s) => `${f}','${s}`)
      : undefined;
    const finalShowSize = !!selectBinSizeOptions.length
      ? selectBinSizeOptions.reduce((f, s) => `${f}','${s}`)
      : undefined;
    const finalShowCapacity = !!selectedCapacityOptions.length
      ? selectedCapacityOptions.reduce((f, s) => `${f}','${s}`)
      : undefined;
    const finalShowPosition = !!selectBinPositionOptions.length
      ? selectBinPositionOptions.reduce((f, s) => `${f}','${s}`)
      : undefined;
    const params = {
      bin_type: 'Waste_Bin_Lift',
      zone_list: finalZone ? "'" + finalZone + "'" : undefined,
      city_list: finalCity ? "'" + finalCity + "'" : undefined,
      plate_id_list: finalVechile ? "'" + finalVechile + "'" : undefined,
      occurence_from: selectedDate?.dateFrom ?? '2022-01-01',
      occurence_to: selectedDate?.dateTo ?? '2022-01-01',
      blue_count: selectBinColorOptions?.includes('color_blue') ? 1 : undefined,
      green_count: selectBinColorOptions?.includes('color_green') ? 1 : undefined,
      orange_count: selectBinColorOptions?.includes('color_orange')
        ? 1
        : undefined,
      unknown_count: selectBinColorOptions?.includes('color_unknown')
        ? 1
        : undefined,
      position_open: selectBinPositionOptions?.includes('position_open')
        ? 1
        : undefined,
      position_close: selectBinPositionOptions?.includes('position_close')
        ? 1
        : undefined,
      size_240_360: selectBinSizeOptions?.includes('size_240_360')
        ? 1
        : undefined,
      size_770_1100: selectBinSizeOptions?.includes('size_770_1100')
        ? 1
        : undefined,
      capacity_0: selectedCapacityOptions?.includes('capacity_0') ? 1 : undefined,
      capacity_50: selectedCapacityOptions?.includes('capacity_50')
        ? 1
        : undefined,
      capacity_100: selectedCapacityOptions?.includes('capacity_100')
        ? 1
        : undefined,
      measures: finalMeasure ? "'" + finalMeasure + "'" : undefined,
      show_only_color: finalShowColor ? "'" + finalShowColor + "'" : undefined,
      show_only_position: finalShowPosition ? "'" + finalShowPosition + "'" : undefined,

      show_only_capacity: finalShowCapacity ? "'" + finalShowCapacity + "'" : undefined,

      show_only_size: finalShowSize ? "'" + finalShowSize + "'" : undefined,

      group_by: group_by ? group_by?.value : undefined
    };

    return params;

  };

  const handleRequestSort = async (event, property) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
    setPage(1);

    dispatch(filterReport(1, rowsPerPage, isAsc ? 'desc' : 'asc', property, 'summary'));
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
  console.log('selected', selected)
  const isSelected = (name) => selected.indexOf(name) !== -1;

  return (
    <Box >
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
        headers={headCells.filter(head => head?.visible).map(el => el?.id)}
        hidePageEvents={true}

      />
      <TableContainer>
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
            reportsData={rows ? rows?.map(el => el?.LIFT_ID) : []}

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
          {console.log("rows", rows)}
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
        rowsPerPage={rowsPerPage}
        page={page - 1}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Box >
  )
}

export default SummaryReport