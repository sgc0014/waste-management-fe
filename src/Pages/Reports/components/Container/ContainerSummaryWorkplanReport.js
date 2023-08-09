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
  setTabValue, filterParamsData }) {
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
      id: 'REGION',
      numeric: true,
      disablePadding: false,
      sortable: true,
      label: translate('REGION'),
      visible: true,
      sortKey: 'REGION'
    },
    {
      id: 'SITE_ID',
      numeric: true,
      disablePadding: false,
      sortable: true,
      label: translate('SITE_ID'),
      visible: true,
      sortKey: 'SITE_ID'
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
    //   id: 'CREATED_AT_DATE',
    //   numeric: false,
    //   disablePadding: true,
    //   sortable: true,
    //   label: translate('DATE'),
    //   visible: true,
    //   sortKey: 'CREATED_AT_DATE'


    // },
    // {
    //   id: 'DAY',
    //   numeric: false,
    //   disablePadding: true,
    //   sortable: true,
    //   label: translate('DAY'),
    //   visible: true,
    //   sortKey: 'DAY'


    // },

    // {
    //   id: 'TOTAL_WORKPLAN_CONTAINERS',
    //   numeric: true,
    //   disablePadding: false,
    //   sortable: true,
    //   label: translate('TOTAL_WORKPLAN_CONTAINERS'),
    //   visible: true,
    //   sortKey: 'TOTAL_WORKPLAN_CONTAINERS'


    // },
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
      id: 'CONTAINER_ID',
      numeric: true,
      disablePadding: false,
      sortable: true,
      label: translate('CONTAINER_ID'),
      visible: true,
      sortKey: 'CONTAINER_ID'


    },

    {
      id: 'COLLECTED',
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: translate('COLLECTED'),
      visible: true,
      sortKey: 'COLLECTED'


    },
    {
      id: 'NOT_COLLECTED',
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: translate('NOT_COLLECTED'),
      visible: true,
      sortKey: 'NOT_COLLECTED'


    },


    {
      id: 'BEFORE_COLLECTED_CAPACITY',
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: translate('CAPACITY_BEFORE_COLLECT'),
      visible: true,
      sortKey: 'BEFORE_COLLECTED_CAPACITY'


    },
    {
      id: 'CAPACITY_DURING_COLLECTION',
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: translate('CAPACITY_DURING_COLLECT'),
      visible: true,
      sortKey: 'CAPACITY_DURING_COLLECTION'


    },
    {
      id: 'AFTER_COLLECTED_CAPACITY',
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: translate('CAPACITY_AFTER_COLLECT'),
      visible: true,
      sortKey: 'AFTER_COLLECTED_CAPACITY'


    },
    {
      id: 'CONTAINER_TYPE',
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: translate('CONTAINER_TYPE'),
      visible: true,
      sortKey: 'CONTAINER_TYPE'


    },
   
  
    {
      id: 'AFTER_COLLECTED_CAPACITY',
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: translate('CAPACITY_AFTER_COLLECT'),
      visible: true,
      sortKey: 'AFTER_COLLECTED_CAPACITY'


    },
    {
      id: 'CONTAINER_TYPE',
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: translate('CONTAINER_TYPE'),
      visible: true,
      sortKey: 'CONTAINER_TYPE'


    },
    {
      id: 'MAX_WASTE_HEIGHT',
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: translate('Max Height (M)'),
      visible: true,
      sortKey: 'MAX_WASTE_HEIGHT'


    },
    {
      id: 'MAX_WASTE_WEIGHT',
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: translate('Max Weight(KG)'),
      visible: true,
      sortKey: 'MAX_WASTE_WEIGHT'


    },
    {
      id: 'FULL_ALARM',
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: translate('FULL_ALARM'),
      visible: true,
      sortKey: 'FULL_ALARM'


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
      id: 'WORK_PLAN_NAME',
      numeric: true,
      disablePadding: false,
      sortable: true,
      label: translate('WORKPLAN_NAME'),
      visible: true,
      sortKey: 'WORK_PLAN_NAME'
    },
    {
      id: 'DRIVER_NAME',
      numeric: true,
      disablePadding: false,
      sortable: true,
      label: translate('DRIVER_NAME'),
      visible: true,
      sortKey: 'DRIVER_NAME'
    },

  ]
  )

  const dispatch = useDispatch();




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