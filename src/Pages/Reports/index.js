import * as React from 'react';
import { useEffect } from 'react';
import PropTypes from 'prop-types';
import { styled, alpha } from '@mui/material/styles';
import Header from '../../Components/Header';
// import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Checkbox from '@mui/material/Checkbox';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import DeleteIcon from '@mui/icons-material/Delete';
import FilterListIcon from '@mui/icons-material/FilterList';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { visuallyHidden } from '@mui/utils';
import Divider from '@mui/material/Divider';
import EditIcon from '@mui/icons-material/Edit';
import ArchiveIcon from '@mui/icons-material/Archive';
import FileCopyIcon from '@mui/icons-material/FileCopy';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ShareIcon from '@mui/icons-material/Share';
import Avatar from '@mui/material/Avatar';

import { useSelector } from 'react-redux';

import { CSVLink, CSVDownload } from 'react-csv';

import axios from 'axios';

import LayoutContainer from '../../Containers/NewLayout1';

export const API = 'https://bi.projaix.com/';

function descendingComparator(a, b, orderBy) {
  if (b[orderBy] < a[orderBy]) {
    return -1;
  }
  if (b[orderBy] > a[orderBy]) {
    return 1;
  }
  return 0;
}

function getComparator(order, orderBy) {
  return order === 'desc'
    ? (a, b) => descendingComparator(a, b, orderBy)
    : (a, b) => -descendingComparator(a, b, orderBy);
}

// This method is created for cross-browser compatibility, if you don't
// need to support IE11, you can use Array.prototype.sort() directly
function stableSort(array, comparator) {
  const stabilizedThis = array.map((el, index) => [el, index]);
  stabilizedThis.sort((a, b) => {
    const order = comparator(a[0], b[0]);
    if (order !== 0) {
      return order;
    }
    return a[1] - b[1];
  });
  return stabilizedThis.map((el) => el[0]);
}

const headCells = [
  {
    id: 'EVENT_ID',
    numeric: false,
    disablePadding: true,
    sortable: true,
    label: 'Event ID'
  },
  {
    id: 'PLATE_ID',
    numeric: true,
    disablePadding: false,
    sortable: true,
    label: 'License Plate ID'
  },
  {
    id: 'EVENT_START',
    numeric: true,
    disablePadding: false,
    sortable: true,
    label: 'Event Start'
  },
  {
    id: 'EVENT_END',
    numeric: true,
    disablePadding: false,
    sortable: true,
    label: 'Event End'
  },
  {
    id: 'TOTAL_BINS',
    numeric: true,
    disablePadding: false,
    sortable: false,
    label: 'Total Bins'
  },
  {
    id: 'actions',
    numeric: true,
    sortable: false,
    disablePadding: false,
    label: 'Actions'
  }
];

function EnhancedTableHead(props) {
  const {
    onSelectAllClick,
    order,
    orderBy,
    numSelected,
    rowCount,
    onRequestSort
  } = props;

  const createSortHandler = (property) => (event) => {
    console.log('createSortHandler');
    console.log(property);
    console.log(event);
    onRequestSort(event, property);
  };

  return (
    <TableHead>
      <TableRow>
        <TableCell padding="checkbox">
          <Checkbox
            color="primary"
            indeterminate={numSelected > 0 && numSelected < rowCount}
            checked={rowCount > 0 && numSelected === rowCount}
            onChange={onSelectAllClick}
            inputProps={{
              'aria-label': 'select all desserts'
            }}
          />
        </TableCell>
        {headCells.map((headCell) => (
          <TableCell
            key={headCell.id}
            align={headCell.numeric ? 'right' : 'left'}
            padding={headCell.disablePadding ? 'none' : 'normal'}
            sortDirection={orderBy === headCell.id ? order : false}
          >
            {headCell.sortable ? (
              <TableSortLabel
                active={orderBy === headCell.id}
                direction={orderBy === headCell.id ? order : 'asc'}
                onClick={createSortHandler(headCell.id)}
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

function EnhancedTableToolbar(props) {
  const { numSelected, rows } = props;
  const ref = React.useRef();

  return (
    <Toolbar
      sx={{
        pl: { sm: 2 },
        pr: { xs: 1, sm: 1 },
        ...(numSelected > 0 && {
          bgcolor: (theme) =>
            alpha(
              theme.palette.primary.main,
              theme.palette.action.activatedOpacity
            )
        })
      }}
    >
      <Button variant="outlined" startIcon={<FilterListIcon />}>
        Filter
      </Button>
      <div style={{ flexGrow: 1 }} />

      <Button variant="contained" endIcon={<ShareIcon />} sx={{ ml: 2 }}>
        Share
      </Button>

      <Button variant="outlined" sx={{ ml: 2 }}>
        Save as PDF
      </Button>
      <CSVLink
        style={{ textDecoration: 'none' }}
        data={rows.map((row) => ({
          ...row,
          PIC_URLS: JSON.stringify(row['PIC_URLS'])
        }))}
      >
        <Button variant="outlined" sx={{ ml: 2, textDecoration: 'none' }}>
          Save as CSV
        </Button>
      </CSVLink>
    </Toolbar>
  );
}

EnhancedTableToolbar.propTypes = {
  numSelected: PropTypes.number.isRequired
};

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
  return <IconButton {...other} />;
})(({ theme, expand }) => ({
  transform: !expand ? 'rotate(0deg)' : 'rotate(180deg)',
  marginLeft: 'auto',
  transition: theme.transitions.create('transform', {
    duration: theme.transitions.duration.shortest
  })
}));

function TreeTable(props) {
  const { row, onClick, isItemSelected, labelId } = props;

  const [expanded, setExpanded] = React.useState(false);

  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleExpandClick = () => {
    setExpanded(!expanded);
  };

  return (
    <>
      <TableRow
        hover
        role="checkbox"
        aria-checked={isItemSelected}
        tabIndex={-1}
        key={row.name}
        selected={isItemSelected}
      >
        <TableCell padding="checkbox">
          <Checkbox
            onClick={(event) => onClick(event, row.EVENT_ID)}
            color="primary"
            checked={isItemSelected}
            inputProps={{
              'aria-labelledby': labelId
            }}
          />
        </TableCell>
        <TableCell component="th" id={labelId} scope="row" padding="none">
          {row['EVENT_ID']}

          {row['PIC_URLS'] && row['PIC_URLS'].length > 0 ? (
            <ExpandMore
              expand={expanded}
              onClick={handleExpandClick}
              aria-expanded={expanded}
              aria-label="show more"
            >
              <ExpandMoreIcon />
            </ExpandMore>
          ) : null}
        </TableCell>
        <TableCell align="right">{row['PLATE_ID']}</TableCell>
        <TableCell align="right">{row['START_TIME']}</TableCell>
        <TableCell align="right">{row['END_TIME']}</TableCell>
        <TableCell align="right">{row['BIN_UNIQUE']}</TableCell>
        <TableCell align="right">
          <Button
            id="demo-customized-button"
            aria-controls={open ? 'demo-customized-menu' : undefined}
            aria-haspopup="true"
            aria-expanded={open ? 'true' : undefined}
            variant="contained"
            disableElevation
            onClick={handleClick}
            endIcon={<KeyboardArrowDownIcon />}
          >
            Options
          </Button>
          <StyledMenu
            id="demo-customized-menu"
            MenuListProps={{
              'aria-labelledby': 'demo-customized-button'
            }}
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
          >
            <MenuItem onClick={handleClose} disableRipple>
              <EditIcon />
              Edit
            </MenuItem>
            <MenuItem onClick={handleClose} disableRipple>
              <FileCopyIcon />
              Duplicate
            </MenuItem>
            <Divider sx={{ my: 0.5 }} />
            <MenuItem onClick={handleClose} disableRipple>
              <ArchiveIcon />
              Archive
            </MenuItem>
            <MenuItem onClick={handleClose} disableRipple>
              <MoreHorizIcon />
              More
            </MenuItem>
          </StyledMenu>
        </TableCell>
      </TableRow>
      {expanded ? (
        <TableRow>
          <TableCell colSpan="6">
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Category</TableCell>
                  <TableCell>Value</TableCell>
                  <TableCell>Category Picture Url</TableCell>
                  <TableCell>Category Video Url</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {row['PIC_URLS'].map((row1) => {
                  return row1['urls'].map((row2) => {
                    return (
                      <TableRow>
                        <TableCell>{row1['class_name']}</TableCell>
                        <TableCell>{row2['value']}</TableCell>
                        <TableCell>
                          <a
                            href={row2['url']}
                            target="_blank"
                            rel="noreferrer"
                          >
                            <Avatar
                              alt={row2['value']}
                              src={row2['url']}
                              sx={{ width: 148, height: 148 }}
                              variant="rounded"
                            />
                          </a>
                        </TableCell>
                        <TableCell>{}</TableCell>
                      </TableRow>
                    );
                  });
                })}
              </TableBody>
            </Table>
          </TableCell>
        </TableRow>
      ) : null}
    </>
  );
}

export default function EnhancedTable() {
  const [order, setOrder] = React.useState('asc');
  const [orderBy, setOrderBy] = React.useState('calories');
  const [selected, setSelected] = React.useState([]);
  const [page, setPage] = React.useState(1);
  const [totalPage, setTotalPage] = React.useState(1);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  const [rows, setRows] = React.useState([]);

  const { AuthData: authData } = useSelector((state) => state.filterReducer);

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
    selectedCapacityOptions
  } = useSelector((state) => state.filterReducer);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const finalZone = !!selectedZone.length
        ? selectedZone.reduce(
            (f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`
          )
        : zones.reduce((f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`);
      const finalCity = !!selectedCity.length
        ? selectedCity.reduce(
            (f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`
          )
        : destinations.reduce(
            (f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`
          );

      let finalVechile = [];

      if (authData?.is_customer) {
        finalVechile = authData?.liscense_plate.reduce(
          (f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`
        );
      } else {
        finalVechile = !!selectedVechile.length
          ? selectedVechile.reduce(
              (f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`
            )
          : vechiles.reduce(
              (f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`
            );
      }

      const filterQueryParams = {
        bin_type: 'Waste_Bin_Lift',
        zone_list: "'" + finalZone + "'",
        city_list: "'" + finalCity + "'",
        plate_id_list: "'" + finalVechile + "'",
        occurence_from: selectedDate?.dateFrom ?? '2022-01-01',
        occurence_to: selectedDate?.dateTo ?? '2022-01-01',
        green_count: selectBinColorOptions?.includes('green_count')
          ? 1
          : undefined,
        orange_count: selectBinColorOptions?.includes('orange_count')
          ? 1
          : undefined,
        unknown_count: selectBinColorOptions?.includes('unknown_count')
          ? 1
          : undefined,
        position_open: selectBinPosition?.includes('position_open')
          ? 1
          : undefined,
        position_close: selectBinPosition?.includes('position_close')
          ? 1
          : undefined,
        size_240_360: selectBinSizeOptions?.includes('size_240_360')
          ? 1
          : undefined,
        size_770_1100: selectBinSizeOptions?.includes('size_770_1100')
          ? 1
          : undefined,
        capacity_0: selectedCapacityOptions?.includes('capacity_0')
          ? 1
          : undefined,
        capacity_50: selectedCapacityOptions?.includes('capacity_50')
          ? 1
          : undefined,
        capacity_100: selectedCapacityOptions?.includes('capacity_100')
          ? 1
          : undefined
      };

      const response = await axios.get(API + `api/event_raw_list`, {
        params: {
          ...filterQueryParams,
          page,
          offset: rowsPerPage
        }
      });

      setTotalPage(response.data.count);
      setRows(response.data.data);
    } catch (err) {}
  };

  const fetchDataPaginate = async (page, offset) => {
    try {
      const finalZone = !!selectedZone.length
        ? selectedZone.reduce(
            (f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`
          )
        : zones.reduce((f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`);
      const finalCity = !!selectedCity.length
        ? selectedCity.reduce(
            (f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`
          )
        : destinations.reduce(
            (f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`
          );

      let finalVechile = [];

      if (authData?.is_customer) {
        finalVechile = authData?.liscense_plate.reduce(
          (f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`
        );
      } else {
        finalVechile = !!selectedVechile.length
          ? selectedVechile.reduce(
              (f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`
            )
          : vechiles.reduce(
              (f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`
            );
      }

      const filterQueryParams = {
        bin_type: 'Waste_Bin_Lift',
        zone_list: "'" + finalZone + "'",
        city_list: "'" + finalCity + "'",
        plate_id_list: "'" + finalVechile + "'",
        occurence_from: selectedDate?.dateFrom ?? '2022-01-01',
        occurence_to: selectedDate?.dateTo ?? '2022-01-01',
        green_count: selectBinColorOptions?.includes('green_count')
          ? 1
          : undefined,
        orange_count: selectBinColorOptions?.includes('orange_count')
          ? 1
          : undefined,
        unknown_count: selectBinColorOptions?.includes('unknown_count')
          ? 1
          : undefined,
        position_open: selectBinPosition?.includes('position_open')
          ? 1
          : undefined,
        position_close: selectBinPosition?.includes('position_close')
          ? 1
          : undefined,
        size_240_360: selectBinSizeOptions?.includes('size_240_360')
          ? 1
          : undefined,
        size_770_1100: selectBinSizeOptions?.includes('size_770_1100')
          ? 1
          : undefined,
        capacity_0: selectedCapacityOptions?.includes('capacity_0')
          ? 1
          : undefined,
        capacity_50: selectedCapacityOptions?.includes('capacity_50')
          ? 1
          : undefined,
        capacity_100: selectedCapacityOptions?.includes('capacity_100')
          ? 1
          : undefined
      };

      const response = await axios.get(API + `api/event_raw_list`, {
        params: {
          ...filterQueryParams,
          page,
          offset
        }
      });

      setRows(response.data.data);
    } catch (err) {}
  };

  const handleRequestSort = async (event, property) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
    setPage(0);
    try {
      const finalZone = !!selectedZone.length
        ? selectedZone.reduce(
            (f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`
          )
        : zones.reduce((f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`);
      const finalCity = !!selectedCity.length
        ? selectedCity.reduce(
            (f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`
          )
        : destinations.reduce(
            (f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`
          );

      let finalVechile = [];

      if (authData?.is_customer) {
        finalVechile = authData?.liscense_plate.reduce(
          (f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`
        );
      } else {
        finalVechile = !!selectedVechile.length
          ? selectedVechile.reduce(
              (f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`
            )
          : vechiles.reduce(
              (f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`
            );
      }

      const filterQueryParams = {
        bin_type: 'Waste_Bin_Lift',
        zone_list: "'" + finalZone + "'",
        city_list: "'" + finalCity + "'",
        plate_id_list: "'" + finalVechile + "'",
        occurence_from: selectedDate?.dateFrom ?? '2022-01-01',
        occurence_to: selectedDate?.dateTo ?? '2022-01-01',
        green_count: selectBinColorOptions?.includes('green_count')
          ? 1
          : undefined,
        orange_count: selectBinColorOptions?.includes('orange_count')
          ? 1
          : undefined,
        unknown_count: selectBinColorOptions?.includes('unknown_count')
          ? 1
          : undefined,
        position_open: selectBinPosition?.includes('position_open')
          ? 1
          : undefined,
        position_close: selectBinPosition?.includes('position_close')
          ? 1
          : undefined,
        size_240_360: selectBinSizeOptions?.includes('size_240_360')
          ? 1
          : undefined,
        size_770_1100: selectBinSizeOptions?.includes('size_770_1100')
          ? 1
          : undefined,
        capacity_0: selectedCapacityOptions?.includes('capacity_0')
          ? 1
          : undefined,
        capacity_50: selectedCapacityOptions?.includes('capacity_50')
          ? 1
          : undefined,
        capacity_100: selectedCapacityOptions?.includes('capacity_100')
          ? 1
          : undefined
      };

      const response = await axios.get(API + `api/event_raw_list`, {
        params: {
          ...filterQueryParams,
          page: 0,
          offset: rowsPerPage,
          order: isAsc ? 'desc' : 'asc',
          sort: property
        }
      });

      setRows(response.data.data);
    } catch (err) {}
  };

  const handleSelectAllClick = (event) => {
    if (event.target.checked) {
      const newSelected = rows.map((n) => n['EVENT_ID']);
      setSelected(newSelected);
      return;
    }
    setSelected([]);
  };

  const handleClick = (event, EVENT_ID) => {
    const selectedIndex = selected.indexOf(EVENT_ID);
    let newSelected = [];
    console.log(newSelected);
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
    console.log(newSelected);

    setSelected(newSelected);
  };

  const handleChangePage = (event, newPage) => {
    newPage = newPage + 1;
    setPage(newPage);
    fetchDataPaginate(newPage, rowsPerPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(1);
    fetchDataPaginate(1, rowsPerPage);
  };

  const isSelected = (name) => selected.indexOf(name) !== -1;

  // Avoid a layout jump when reaching the last page with empty rows.
  const emptyRows =
    page > 1 ? Math.max(0, (1 + page) * rowsPerPage - rows.length) : 0;

  return (
    <LayoutContainer>
      <Box sx={{ width: '100%' }}>
        <Paper sx={{ width: '100%', mb: 2 }}>
          <EnhancedTableToolbar numSelected={selected.length} rows={rows} />
          <TableContainer>
            <Table
              sx={{ minWidth: 500 }}
              aria-labelledby="tableTitle"
              size={'medium'}
            >
              <EnhancedTableHead
                numSelected={selected.length}
                order={order}
                orderBy={orderBy}
                onSelectAllClick={handleSelectAllClick}
                onRequestSort={handleRequestSort}
                rowCount={rows.length}
              />
              <TableBody>
                {rows.map((row, index) => {
                  return (
                    <TreeTable
                      key={row['EVENT_ID']}
                      row={row}
                      onClick={handleClick}
                      isItemSelected={isSelected(row['EVENT_ID'])}
                      labelId={`enhanced-table-checkbox-${index}`}
                    />
                  );
                })}
                {emptyRows && !rows.length > 0 && (
                  <TableRow
                    style={{
                      height: 53 * emptyRows
                    }}
                  >
                    <TableCell colSpan={7} />
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            rowsPerPageOptions={[10, 25, 50]}
            component="div"
            count={totalPage}
            rowsPerPage={rowsPerPage}
            page={page - 1}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </Paper>
      </Box>
    </LayoutContainer>
  );
}
