import { Box, Button, Card, CardContent, FormControl, FormControlLabel, LinearProgress, Pagination, PaginationItem, Radio, RadioGroup, Table, TableBody, TableCell, TableContainer, TableHead, TablePagination, TableRow, Typography, styled } from '@mui/material';
import React from 'react'
import ShareIcon from '@mui/icons-material/Share';
import { useDispatch, useSelector } from 'react-redux';
import { onGetSummaryWorkplan } from '../../../../Redux/Action/workplanAction';

const StyledTypo = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: theme.palette.grey3.main,
  textTransform: 'uppercase',
  fontSize: '12px',
  fontWeight: 600
}));
const StyledTypo1 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: theme.palette.grey4.main,
  fontSize: '14px'
}));
const StyledFormControlLabel = styled((props) => {
  const { ...other } = props;
  return <FormControlLabel {...other} />;
})(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
}));


function SummaryWorkpanReport() {
  const dispatch = useDispatch()
  const { summary: { summaryWorkplanReport, totalCount } } = useSelector(state => state.workplanReducer)

  const [page, setPage] = React.useState(1);
  const handleChange = (event, value) => {
    setPage(value);
    dispatch(onGetSummaryWorkplan(value, (value - 1) * 10, () => {

    }))

  };

  const [headCells, setHeadCells] = React.useState([
    {
      id: 'CITY',
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: ('WORKPLAN_POLYGON'),
      visible: true,
      sortKey: 'CITY'
    },
    {
      id: 'DATES',
      numeric: true,
      disablePadding: false,
      sortable: true,
      label: ('DATES'),
      visible: true,
      sortKey: 'DATES'
    },

    {
      id: 'DRIVER',
      numeric: true,
      disablePadding: false,
      sortable: true,
      label: ('DRIVER'),
      visible: true,
      sortKey: 'DRIVER'
    },
    {
      id: 'LICENCE_PLATE',
      numeric: true,
      disablePadding: false,
      sortable: true,
      label: ('LICENCE_PLATE'),
      visible: true,
      sortKey: 'LICENCE_PLATE'

    },

    {
      id: 'TOTAL_COLLECTED',
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: ('TOTAL_COLLECTED'),
      visible: true,
      sortKey: 'TOTAL_COLLECTED'


    },
    {
      id: 'TOTAL_NOT_COLLECTED',
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: ('TOTAL_NOT_COLLECTED'),
      visible: true,
      sortKey: 'TOTAL_NOT_COLLECTED'


    },

    {
      id: 'TOTAL_OVERALL_COLLECTED',
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: ('TOTAL_OVERALL_COLLECTED'),
      visible: true,
      sortKey: 'TOTAL_OVERALL_COLLECTED'


    },
    {
      id: 'TOTAL_UNPLANNED_COLLECTED',
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: ('TOTAL_UNPLANNED_COLLECTED'),
      visible: true,
      sortKey: 'TOTAL_UNPLANNED_COLLECTED'


    },
    {
      id: 'TOTAL_WORKPLAN_CONTAINERS',
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: ('TOTAL_WORKPLAN_CONTAINERS'),
      visible: true,
      sortKey: 'TOTAL_WORKPLAN_CONTAINERS'


    },
    {
      id: 'WORK_PLAN_NAME',
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: ('WORK_PLAN_NAME'),
      visible: true,
      sortKey: 'WORK_PLAN_NAME'


    },
    // {
    //   id: 'actions',
    //   numeric: true,
    //   sortable: false,
    //   disablePadding: false,
    //   label: 'Actions',
    //   visible: true

    // }
  ]
  )


  return (
    <Box >


      <TableContainer>

        <Table
          sx={{ minWidth: 500 }}
          aria-labelledby="tableTitle"
          size={'medium'}
          key={10}

        >
          <TableHead>
            <TableRow>
              {headCells.map(head => (
                <TableCell key={head?.id}><StyledTypo> {head?.label}</StyledTypo></TableCell>

              ))}


            </TableRow>
          </TableHead>
          <TableBody>
            {summaryWorkplanReport && summaryWorkplanReport.map((row, index) => {
              return (
                <TableRow
                  hover
                >
                  {headCells.map(head => (
                    <TableCell>
                      <StyledTypo1 >{row[head?.id] ?? '-'}</StyledTypo1></TableCell>

                  ))}
                </TableRow>
              );
            })}


          </TableBody>
        </Table>
      </TableContainer>
      <Box pt={'50px'} pb={'10px'}>

        <Pagination onChange={handleChange} renderItem={(params) => (
          <PaginationItem {...params} size='small' />
        )} color="primary" count={Math.ceil(totalCount / 10)} />
      </Box>


    </Box>
  )
}

export default SummaryWorkpanReport