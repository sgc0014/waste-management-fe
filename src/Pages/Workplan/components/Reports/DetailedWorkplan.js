import { Box, Button, Card, CardContent, FormControl, FormControlLabel, LinearProgress, Pagination, PaginationItem, Radio, RadioGroup, Table, TableBody, TableCell, TableContainer, TableHead, TablePagination, TableRow, Typography, styled } from '@mui/material';
import React from 'react'
import ShareIcon from '@mui/icons-material/Share';
import { useDispatch, useSelector } from 'react-redux';
import { onGetDetailedWorkplan, onGetSummaryWorkplan } from '../../../../Redux/Action/workplanAction';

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


function DetailedWorkpanReport() {
  const dispatch = useDispatch()
  const { detailed: { detailedWorkplanReport, totalCount }, executedData } = useSelector(state => state.workplanReducer)


  const [page, setPage] = React.useState(1);
  const handleChange = (event, value) => {
    setPage(value);
    dispatch(onGetDetailedWorkplan(value, (value - 1) * 10, () => {

    }))

  };
  const [headCells, setHeadCells] = React.useState([
    {
      id: 'AVERAGE_FILLING_RATE',
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: ('AVERAGE_FILLING_RATE'),
      visible: true,
      sortKey: 'AVERAGE_FILLING_RATE'
    },
    {
      id: 'CITY',
      numeric: true,
      disablePadding: false,
      sortable: true,
      label: ('CITY'),
      visible: true,
      sortKey: 'CITY'
    },
    {
      id: 'COLLECTED',
      numeric: true,
      disablePadding: false,
      sortable: true,
      label: ('COLLECTED'),
      visible: true,
      sortKey: 'COLLECTED'

    },

    {
      id: 'CONTAINER_ADDRESS',
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: ('CONTAINER_ADDRESS'),
      visible: true,
      sortKey: 'CONTAINER_ADDRESS'


    },

    {
      id: 'CONTAINER_NAME',
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: ('CONTAINER_NAME'),
      visible: true,
      sortKey: 'CONTAINER_NAME'


    },

    {
      id: 'CONTAINER_ORDER_ID',
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: ('CONTAINER ORDER PICKUP'),
      visible: true,
      sortKey: 'CONTAINER_ORDER_ID'


    },
    {
      id: 'CONTAINER_ID',
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: ('CONTAINER_ID'),
      visible: true,
      sortKey: 'CONTAINER_ID'


    },

    {
      id: 'CONTAINER_TYPE',
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: ('CONTAINER_TYPE'),
      visible: true,
      sortKey: 'CONTAINER_TYPE'


    },
    {
      id: 'DRIVER_REPORT',
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: ('DRIVER_REPORT'),
      visible: true,
      sortKey: 'DRIVER_REPORT'


    },
    {
      id: 'WORKPLAN_EXECUTED_DATE',
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: ('WORKPLAN_EXECUTED_DATE'),
      visible: true,
      sortKey: 'WORKPLAN_EXECUTED_DATE'


    },
    {
      id: 'LAST_PICKUP',
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: ('LAST_PICKUP'),
      visible: true,
      sortKey: 'LAST_PICKUP'


    },
    {
      id: 'LAST_UPDATED_AT',
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: ('LAST_UPDATED_AT'),
      visible: true,
      sortKey: 'LAST_UPDATED_AT'


    },
    {
      id: 'LICENCE_PLATE_ID',
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: ('LICENCE_PLATE_ID'),
      visible: true,
      sortKey: 'LICENCE_PLATE_ID'


    },
    {
      id: 'PICKUP_REASON',
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: ('PICKUP_REASON'),
      visible: true,
      sortKey: 'PICKUP_REASON'


    },
    {
      id: 'SENSOR_ID',
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: ('SENSOR_ID'),
      visible: true,
      sortKey: 'SENSOR_ID'


    },
    {
      id: 'VOLUME_AFTER_PICKUP',
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: ('VOLUME_AFTER_PICKUP'),
      visible: true,
      sortKey: 'VOLUME_AFTER_PICKUP'


    },
    {
      id: 'VOLUME_DURING_COLLECTION',
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: ('VOLUME_DURING_COLLECTION'),
      visible: true,
      sortKey: 'VOLUME_DURING_COLLECTION'


    },
    {
      id: 'WEIGHT_DURING_COLLECTION',
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: ('WEIGHT_DURING_COLLECTION'),
      visible: true,
      sortKey: 'WEIGHT_DURING_COLLECTION'


    },
    {
      id: 'WORK_PLAN',
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: ('WORK_PLAN'),
      visible: true,
      sortKey: 'WORK_PLAN'


    },
    {
      id: 'ZONE',
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: ('ZONE'),
      visible: true,
      sortKey: 'ZONE'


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
            {detailedWorkplanReport && detailedWorkplanReport.map((row, index) => {
              return (
                <TableRow
                  hover
                >
                  {headCells.map(head => (
                    head?.id === 'WORKPLAN_EXECUTED_DATE' ?

                      <TableCell>
                        <StyledTypo1 >{executedData?.EXECUTION_DATE ?? '-'}</StyledTypo1></TableCell>
                      :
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

export default DetailedWorkpanReport