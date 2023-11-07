import {
  Box,
  Button,
  Checkbox,
  Divider,
  IconButton,
  Menu,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TableSortLabel,
  alpha,
  styled
} from '@mui/material';
import PropTypes from 'prop-types';
import _, { uniq } from 'lodash';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { EnhancedTableToolbar, TreeTable } from './index';
import { translate } from '@/helpers/common';
import { filterReport } from '@/Redux/Action/filterAction';
import { visuallyHidden } from '@mui/utils';

import {
  Archive,
  ContentCopy,
  Edit,
  FileCopy,
  KeyboardArrowDown,
  MoreHoriz
} from '@mui/icons-material';
import moment from 'moment';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import { toast } from 'react-toastify';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

function SummaryReport({ tabValue, setTabValue, filterParamsData }) {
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
    reportsData: { summary: reportsData },
    selectedMeasures,
    selectBinPositionOptions,
    group_by,
    dashboardType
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
        sortKey: 'PLATE_ID',
        nestedLayout: []
      },
      {
        id: 'CITY',
        numeric: false,
        disablePadding: true,
        sortable: true,
        label: translate('CITY'),
        visible:
          (rows && !!rows.length
            ? Object.keys(rows[0]).includes('CITY')
            : true) ?? true,
        sortKey: 'CITY',
        nestedLayout: []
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
        sortKey: 'EVENT_START',
        nestedLayout: []
      },

      {
        id: 'POSITION_OPEN',
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate('POSITION_OPEN'),
        visible: true,
        sortKey: 'POSITION_OPEN',
        nestedLayout: [
          {
            id: 'OPEN_240_360',
            sortKey: 'OPEN_240_360',
            label: '240/360',
            visible: true
          },
          {
            id: 'OPEN_770_1100',
            sortKey: 'OPEN_770_1100',
            label: '770/1100',
            visible: true
          }
        ]
      },

      {
        id: 'POSITION_CLOSE',
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate('POSITION_CLOSE'),
        visible: true,
        sortKey: 'POSITION_CLOSE',
        nestedLayout: [
          {
            id: 'CLOSE_240_360',
            sortKey: 'CLOSE_240_360',
            label: '240/360',
            visible: true
          },
          {
            id: 'CLOSE_770_1100',
            sortKey: 'CLOSE_770_1100',
            label: '770/1100',
            visible: true
          }
        ]
      },

      {
        id: 'COLOR_GREEN',
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate('COLOR_GREEN'),
        visible: true,
        sortKey: 'COLOR_GREEN',
        nestedLayout: [
          {
            id: 'COLOR_GREEN_240_360',
            sortKey: 'COLOR_GREEN_240_360',
            label: '240/360',
            visible: true
          },
          {
            id: 'COLOR_GREEN_770_1100',
            sortKey: 'COLOR_GREEN_770_1100',
            label: '770/1100',
            visible: true
          }
        ]
      },
      {
        id: 'COLOR_BLUE',
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate('COLOR_BLUE'),
        visible: true,
        sortKey: 'COLOR_BLUE',
        nestedLayout: [
          {
            id: 'COLOR_BLUE_240_360',
            sortKey: 'COLOR_BLUE_240_360',
            label: '240/360',
            visible: true
          },
          {
            id: 'COLOR_BLUE_770_1100',
            sortKey: 'COLOR_BLUE_770_1100',
            label: '770/1100',
            visible: true
          }
        ]
      },
      {
        id: 'COLOR_ORANGE',
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate('COLOR_ORANGE'),
        visible: true,
        sortKey: 'COLOR_ORANGE',
        nestedLayout: [
          {
            id: 'COLOR_ORANGE_240_360',
            sortKey: 'COLOR_ORANGE_240_360',
            label: '240/360',
            visible: true
          },
          {
            id: 'COLOR_ORANGE_770_1100',
            sortKey: 'COLOR_ORANGE_770_1100',
            label: '770/1100',
            visible: true
          }
        ]
      },
      {
        id: 'COLOR_UNKNOWN',
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate('COLOR_UNKNOWN'),
        visible: true,
        sortKey: 'COLOR_UNKNOWN',
        nestedLayout: [
          {
            id: 'COLOR_UNKNOWN_240_360',
            sortKey: 'COLOR_UNKNOWN_240_360',
            label: '240/360',
            visible: true
          },
          {
            id: 'COLOR_UNKNOWN_770_1100',
            sortKey: 'COLOR_UNKNOWN_770_1100',
            label: '770/1100',
            visible: true
          }
        ]
      },
      {
        id: 'CAPACITY_0',
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate('CAPACITY_0'),
        visible: true,
        sortKey: 'CAPACITY_0',
        nestedLayout: [
          {
            id: 'CAPACITY_0_240_360',
            sortKey: 'CAPACITY_0_240_360',
            label: '240/360',
            visible: true
          },
          {
            id: 'CAPACITY_0_770_1100',
            sortKey: 'CAPACITY_0_770_1100',
            label: '770/1100',
            visible: true
          }
        ]
      },
      {
        id: 'CAPACITY_50',
        numeric: true,
        disablePadding: false,
        sortable: true,
        label: translate('CAPACITY_50'),
        visible: true,
        sortKey: 'CAPACITY_50',
        nestedLayout: [
          {
            id: 'CAPACITY_50_240_360',
            sortKey: 'CAPACITY_50_240_360',
            label: '240/360',
            visible: true
          },
          {
            id: 'CAPACITY_50_770_1100',
            sortKey: 'CAPACITY_50_770_1100',
            label: '770/1100',
            visible: true
          }
        ]
      },
      {
        id: 'CAPACITY_100',
        numeric: true,
        disablePadding: false,
        sortable: false,
        label: translate('CAPACITY_100'),
        visible: true,
        sortKey: 'CAPACITY_100',
        nestedLayout: [
          {
            id: 'CAPACITY_100_240_360',
            sortKey: 'CAPACITY_100_240_360',
            label: '240/360',
            visible: true
          },
          {
            id: 'CAPACITY_100_770_1100',
            sortKey: 'CAPACITY_100_770_1100',
            label: '770/1100',
            visible: true
          }
        ]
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
        headers={headCells
          .filter((head) => head?.visible)
          .map((el) =>
            el?.nestedLayout && !!el?.nestedLayout.length
              ? el?.nestedLayout.map((d) => d?.id)
              : el?.id
          )
          .flat()}
        hidePageEvents={true}
        allowAll={true}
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
        rowsPerPage={rowsPerPage}
        page={page - 1}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Box>
  );
}

export default SummaryReport;

const StyledMenu = styled((props) => (
  <Menu
    elevation={0}
    anchorOrigin={{
      vertical: 'bottom',
      horizontal: 'right'
    }}
    transformOrigin={{
      vertical: 'top',
      horizontal: 'right'
    }}
    {...props}
  />
))(({ theme }) => ({
  '& .MuiPaper-root': {
    borderRadius: 6,
    marginTop: theme.spacing(1),
    minWidth: 180,
    color:
      theme.palette.mode === 'light'
        ? 'rgb(55, 65, 81)'
        : theme.palette.grey[300],
    boxShadow:
      'rgb(255, 255, 255) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px',
    '& .MuiMenu-list': {
      padding: '4px 0'
    },
    '& .MuiMenuItem-root': {
      '& .MuiSvgIcon-root': {
        fontSize: 18,
        color: theme.palette.text.secondary,
        marginRight: theme.spacing(1.5)
      },
      '&:active': {
        backgroundColor: alpha(
          theme.palette.primary.main,
          theme.palette.action.selectedOpacity
        )
      }
    }
  }
}));
const ExpandMore = styled((props) => {
  const { expand, ...other } = props;
  return <Button {...other} />;
})(({ theme, expand }) => ({
  textTransform: 'none',
  '& .MuiButton-endIcon': {
    transform: !expand ? 'rotate(0deg)' : 'rotate(180deg)',
    marginLeft: 'auto',
    transition: theme.transitions.create('transform', {
      duration: theme.transitions.duration.shortest
    })
  }
}));

function EnhancedTableHead(props) {
  const {
    onSelectAllClick,
    order,
    orderBy,
    numSelected,
    rowCount,
    onRequestSort,
    headCells,
    setHeadCells,
    page,
    reportsData,
    selected,
    noCheckbox
  } = props;

  const createSortHandler = (property) => (event) => {
    onRequestSort(event, property);
  };

  return (
    <TableHead>
      <TableRow>
        {!noCheckbox && (
          <TableCell padding="checkbox">
            <Checkbox
              color="primary"
              indeterminate={numSelected > 0 && numSelected < rowCount}
              checked={_.difference(reportsData, selected).length === 0}
              onChange={onSelectAllClick}
              inputProps={{
                'aria-label': 'select all desserts'
              }}
            />
          </TableCell>
        )}
        {headCells
          .filter((elem) => elem?.visible)
          .map((headCell) => (
            <TableCell
              key={headCell.id}
              align={
                headCell.nestedLayout && !!headCell.nestedLayout.length
                  ? 'center'
                  : headCell.numeric
                  ? 'right'
                  : 'left'
              }
              padding={headCell.disablePadding ? 'none' : 'normal'}
              sortDirection={orderBy === headCell.id ? order : false}
              colSpan={
                !!headCell.nestedLayout.length
                  ? headCell.nestedLayout.length
                  : 1
              }
            >
              {headCell.sortable ? (
                <TableSortLabel
                  active={orderBy === headCell.id}
                  direction={orderBy === headCell.id ? order : 'asc'}
                  onClick={createSortHandler(headCell.sortKey)}
                >
                  {headCell.label}
                  {orderBy === headCell.id ? (
                    <Box component="span" sx={visuallyHidden}>
                      {order === 'desc'
                        ? 'sorted descending'
                        : 'sorted ascending'}
                    </Box>
                  ) : null}
                </TableSortLabel>
              ) : (
                headCell.label
              )}
            </TableCell>
          ))}
      </TableRow>
      <TableRow>
        {!noCheckbox && <TableCell padding="checkbox"></TableCell>}
        {headCells
          .filter((elem) => elem?.visible)
          .map((headCell) =>
            headCell.nestedLayout && !!headCell.nestedLayout.length ? (
              headCell.nestedLayout
                .filter((elem) => elem.visible)
                .map((data) => (
                  <TableCell
                    key={data.id}
                    align="center"
                    padding={headCell.disablePadding ? 'none' : 'normal'}
                    sortDirection={orderBy === headCell.id ? order : false}
                  >
                    {data.sortable ? (
                      <TableSortLabel
                        active={orderBy === data.id}
                        direction={orderBy === data.id ? order : 'asc'}
                        onClick={createSortHandler(data.sortKey)}
                      >
                        {data.label}
                        {orderBy === data.id ? (
                          <Box component="span" sx={visuallyHidden}>
                            {order === 'desc'
                              ? 'sorted descending'
                              : 'sorted ascending'}
                          </Box>
                        ) : null}
                      </TableSortLabel>
                    ) : (
                      data.label
                    )}
                  </TableCell>
                ))
            ) : (
              <TableCell></TableCell>
            )
          )}
      </TableRow>
    </TableHead>
  );
}

EnhancedTableHead.propTypes = {
  numSelected: PropTypes.number.isRequired,
  onRequestSort: PropTypes.func.isRequired,
  onSelectAllClick: PropTypes.func.isRequired,
  order: PropTypes.oneOf(['asc', 'desc']).isRequired,
  orderBy: PropTypes.string.isRequired,
  rowCount: PropTypes.number.isRequired
};
