import { Headset } from '@mui/icons-material';
import { Table, TableBody, TableContainer, TablePagination } from '@mui/material';
import { uniq } from 'lodash';
import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { EnhancedTableHead, EnhancedTableToolbar, TreeTable } from './containerReport';
import { translate } from '../../../../helpers/common';
import { filterReport } from '../../../../Redux/Action/filterAction';

function SummaryWorkplanReport({
  tabValue,
  setTabValue, }) {
  const [order, setOrder] = React.useState('desc');
  const [orderBy, setOrderBy] = React.useState('CREATED_AT_DATE');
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
    containerReport: {
      summaryWorkplan: reportsData
    },
    selectedMeasures,
    selectBinPositionOptions,
    group_by
  } = useSelector((state) => state.filterReducer);

  const rows = reportsData?.data ?? [];

  const [headCells, setHeadCells] = React.useState([
    {
      id: 'CITY',
      numeric: true,
      disablePadding: false,
      sortable: true,
      label: translate('CITY'),
      visible: true,
      sortKey: 'CITY'

    },
    {
      id: 'ZONE',
      numeric: true,
      disablePadding: false,
      sortable: true,
      label: translate('ZONE'),
      visible: true,
      sortKey: 'ZONE'
    },
    {
      id: 'LICENSE_PLATE',
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate('VEHICLE'),
      visible: true,
      sortKey: 'LICENSE_PLATE'
    },
    // {
    //   id: 'DRIVER_NAME',
    //   numeric: true,
    //   disablePadding: false,
    //   sortable: true,
    //   label: translate('DRIVER_NAME'),
    //   visible: true,
    //   sortKey: 'DRIVER_NAME'
    // },
    {
      id: 'WORK_PLAN_NAME',
      numeric: true,
      disablePadding: false,
      sortable: true,
      label: translate('WORKPLAN_NAME'),
      visible: true,
      sortKey: 'WORK_PLAN_NAME'
    },


    {
      id: 'CREATED_AT_DATE',
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate('DATE'),
      visible: true,
      sortKey: 'CREATED_AT_DATE'


    },
    {
      id: 'DAY',
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate('DAY'),
      visible: true,
      sortKey: 'DAY'


    },

    {
      id: 'TOTAL_WORKPLAN_CONTAINERS',
      numeric: true,
      disablePadding: false,
      sortable: true,
      label: translate('TOTAL_WORKPLAN_CONTAINERS'),
      visible: true,
      sortKey: 'TOTAL_WORKPLAN_CONTAINERS'


    },
    {
      id: 'IMEI',
      numeric: true,
      disablePadding: false,
      sortable: true,
      label: translate('CONTAINER_ID'),
      visible: true,
      sortKey: 'IMEI'


    },
    {
      id: 'CONTAINER_NAME',
      numeric: true,
      disablePadding: false,
      sortable: true,
      label: translate('CONTAINER_NAME'),
      visible: true,
      sortKey: 'CONTAINER_NAME'


    },
    {
      id: 'CONTAINER_ADDRESS',
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: translate('CONTAINER_ADDRESS'),
      visible: true,
      sortKey: 'CONTAINER_ADDRESS'


    },
    {
      id: 'COLLECTED_NOT_COLLECTED',
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: translate('COLLECTED/NOT_COLLECTED'),
      visible: true,
      sortKey: 'COLLECTED_NOT_COLLECTED'


    },
    {
      id: 'COLLECTION_REASON',
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: translate('COLLECTION_REASON'),
      visible: true,
      sortKey: 'COLLECTION_REASON'


    },
    {
      id: 'CAPACITY_DURING_COLLECTION',
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: translate('CAPACITY_DURING_COLLECTION'),
      visible: true,
      sortKey: 'CAPACITY_DURING_COLLECTION'


    },

  ]
  )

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

    return {};

  };

  const handleRequestSort = async (event, property) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
    setPage(1);

    dispatch(filterReport(1, rowsPerPage, isAsc ? 'desc' : 'asc', property, 'summaryWorkplan'));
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
    console.log('LIFT_ID', LIFT_ID)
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
    dispatch(filterReport(newPage, rowsPerPage, order, orderBy, 'summaryWorkplan'));
  };

  const handleChangeRowsPerPage = (event) => {
    const newRowsPerPage = parseInt(event.target.value, 10);
    setRowsPerPage(newRowsPerPage);
    setPage(1);
    dispatch(filterReport(1, newRowsPerPage, order, orderBy, 'summaryWorkplan'));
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
        headers={headCells.filter(head => head?.visible).map(el => el?.id)}
      />
      <TableContainer>
        <Table
          sx={{ minWidth: 500 }}
          aria-labelledby="tableTitle"
          size={'medium'}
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
            noCheckbox
          />
          <TableBody>
            {console.log("rows", rows)}
            {rows.map((row, index) => {
              return (
                <TreeTable
                  noCheckbox
                  key={row['LIFT_ID']}
                  row={row}
                  onClick={handleClick}
                  isItemSelected={isSelected(row['LIFT_ID'])}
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
    </div >
  )
}

export default SummaryWorkplanReport