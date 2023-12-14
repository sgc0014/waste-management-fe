import { Headset } from '@mui/icons-material';
import { Table, TableBody, TableContainer, TablePagination } from '@mui/material';
import { uniq } from 'lodash';
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { EnhancedTableHead, EnhancedTableToolbar, TreeTable } from '.';
import { translate } from '../../../../helpers/common';
import { filterReport } from '../../../../Redux/Action/filterAction';

function Detail({
  tabValue,
  setTabValue, filterParamsData }) {
  const [order, setOrder] = React.useState('desc');
  const [orderBy, setOrderBy] = React.useState('EXIT_TIMESTAMP');
  const [selected, setSelected] = React.useState([]);
  const [page, setPage] = React.useState(1);
  const [totalPage, setTotalPage] = React.useState(1);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);




  const {

    weightReport: {
      detailed: reportsData
    },
    group_by

  } = useSelector((state) => state.filterReducer);

  const rows = reportsData?.data ?? [];

  const [headCells, setHeadCells] = React.useState(
    [
      {
        id: group_by?.value.toUpperCase(),
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate(group_by?.value.toUpperCase()),
        visible: true,
        sortKey: group_by?.value.toUpperCase()


      },
      {
        id: 'SITE_ENTRANCE',
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate('SITE_ENTRANCE'),
        visible: true,
        sortKey: 'SITE_ENTRANCE'

      },
      {
        id: 'SITE_EXIT',
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate('SITE_EXIT'),
        visible: true,
        sortKey: 'SITE_EXIT'
      },
      {
        id: 'ENTER_GPS',
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate('ENTER_GPS'),
        visible: true,
        sortKey: 'ENTER_GPS'


      },
      {
        id: 'EXIT_GPS',
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate('EXIT_GPS'),
        visible: true,
        sortKey: 'EXIT_GPS'


      },
      // {
      //   id: 'CODE_ID',
      //   numeric: false,
      //   disablePadding: false,
      //   sortable: true,
      //   label: translate('CODE_ID'),
      //   visible: true,
      //   sortKey: 'CODE_ID'
      // },
      {
        id: 'ENTER_TIMESTAMP',
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate('ENTER_TIMESTAMP'),
        visible: true,
        sortKey: 'ENTER_TIMESTAMP'
      },

      {
        id: 'EXIT_TIMESTAMP',
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate('EXIT_TIMESTAMP'),
        visible: true,
        sortKey: 'EXIT_TIMESTAMP'


      },
      {
        id: 'ENTRANCE_NET_WEIGHT',
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate('ENTRANCE_NET_WEIGHT'),
        visible: true,
        sortKey: 'ENTRANCE_NET_WEIGHT'


      },

      {
        id: 'EXIT_NET_WEIGHT',
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate('EXIT_NET_WEIGHT'),
        visible: true,
        sortKey: 'EXIT_NET_WEIGHT'


      },

      {
        id: 'ENTRANCE_GROSS_WEIGHT',
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate('ENTRANCE_GROSS_WEIGHT'),
        visible: true,
        sortKey: 'ENTRANCE_GROSS_WEIGHT'


      },

      {
        id: 'EXIT_GROSS_WEIGHT',
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate('EXIT_GROSS_WEIGHT'),
        visible: true,
        sortKey: 'EXIT_GROSS_WEIGHT'


      },
      {
        id: 'ACTUAL_WEIGHT',
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate('ACTUAL_WEIGHT'),
        visible: true,
        sortKey: 'ACTUAL_WEIGHT'


      },
      {
        id: 'AVERAGE_SITE_DISTANCE_VALUE',
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate('AVERAGE_SITE_DISTANCE_VALUE'),
        visible: true,
        sortKey: 'AVERAGE_SITE_DISTANCE_VALUE'


      },



    ]
  )

  useEffect(() => {
    setHeadCells([
      {
        id: group_by?.value.toUpperCase(),
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate(group_by?.value.toUpperCase()),
        visible: true,
        sortKey: group_by?.value.toUpperCase()


      },
      {
        id: 'SITE_ENTRANCE',
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate('SITE_ENTRANCE'),
        visible: true,
        sortKey: 'SITE_ENTRANCE'

      },
      {
        id: 'SITE_EXIT',
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate('SITE_EXIT'),
        visible: true,
        sortKey: 'SITE_EXIT'
      },
      {
        id: 'ENTER_GPS',
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate('ENTER_GPS'),
        visible: true,
        sortKey: 'ENTER_GPS'


      },
      {
        id: 'EXIT_GPS',
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate('EXIT_GPS'),
        visible: true,
        sortKey: 'EXIT_GPS'


      },
      // {
      //   id: 'CODE_ID',
      //   numeric: false,
      //   disablePadding: false,
      //   sortable: true,
      //   label: translate('CODE_ID'),
      //   visible: true,
      //   sortKey: 'CODE_ID'
      // },
      {
        id: 'ENTER_TIMESTAMP',
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate('ENTER_TIMESTAMP'),
        visible: true,
        sortKey: 'ENTER_TIMESTAMP'
      },

      {
        id: 'EXIT_TIMESTAMP',
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate('EXIT_TIMESTAMP'),
        visible: true,
        sortKey: 'EXIT_TIMESTAMP'


      },
      {
        id: 'ENTRANCE_NET_WEIGHT',
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate('ENTRANCE_NET_WEIGHT'),
        visible: true,
        sortKey: 'ENTRANCE_NET_WEIGHT'


      },

      {
        id: 'EXIT_NET_WEIGHT',
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate('EXIT_NET_WEIGHT'),
        visible: true,
        sortKey: 'EXIT_NET_WEIGHT'


      },

      {
        id: 'ENTRANCE_GROSS_WEIGHT',
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate('ENTRANCE_GROSS_WEIGHT'),
        visible: true,
        sortKey: 'ENTRANCE_GROSS_WEIGHT'


      },

      {
        id: 'EXIT_GROSS_WEIGHT',
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate('EXIT_GROSS_WEIGHT'),
        visible: true,
        sortKey: 'EXIT_GROSS_WEIGHT'


      },
      {
        id: 'ACTUAL_WEIGHT',
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate('ACTUAL_WEIGHT'),
        visible: true,
        sortKey: 'ACTUAL_WEIGHT'


      },
      {
        id: 'AVERAGE_SITE_DISTANCE_VALUE',
        numeric: false,
        disablePadding: false,
        sortable: true,
        label: translate('AVERAGE_SITE_DISTANCE_VALUE'),
        visible: true,
        sortKey: 'AVERAGE_SITE_DISTANCE_VALUE'


      },



    ])

  }, [group_by])


  const dispatch = useDispatch();




  const handleRequestSort = async (event, property) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
    setPage(1);

    dispatch(filterReport(1, rowsPerPage, isAsc ? 'desc' : 'asc', property, 'detailed'));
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
    dispatch(filterReport(newPage, rowsPerPage, order, orderBy, 'detailed'));
  };

  const handleChangeRowsPerPage = (event) => {
    const newRowsPerPage = parseInt(event.target.value, 10);
    setRowsPerPage(newRowsPerPage);
    setPage(1);
    dispatch(filterReport(1, newRowsPerPage, order, orderBy, 'detailed'));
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
      {console.log('headCells', headCells, headCells.filter(head => head?.visible).map(el => el?.id))}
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

export default Detail