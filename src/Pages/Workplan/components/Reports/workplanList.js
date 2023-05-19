import { Box, Button, Card, CardContent, FormControl, FormControlLabel, LinearProgress, Pagination, PaginationItem, Radio, RadioGroup, Table, TableBody, TableCell, TableContainer, TableHead, TablePagination, TableRow, Typography, styled } from '@mui/material';
import React from 'react'
import ShareIcon from '@mui/icons-material/Share';
import { useDispatch, useSelector } from 'react-redux';
import moment from 'moment';
import { compareWorkplan, onGetDetailedWorkplan, onGetSummaryWorkplan, setWorkplanAllFilter } from '../../../../Redux/Action/workplanAction';
import { isNumber } from 'lodash';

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


function WorkpanReportList({ setWorkplanMode }) {
  const dispatch = useDispatch()
  const { compareWorkplan: { compareWorkplanList, totalCount } } = useSelector(state => state.workplanReducer)

  const [page, setPage] = React.useState(1);
  const handleChange = (event, value) => {
    setPage(value);

    dispatch(compareWorkplan(value, (value - 1) * 10))


  };



  const handleClickWorkplan = (data) => {
    dispatch(setWorkplanAllFilter({
      executedData: data
    }))
    dispatch(onGetSummaryWorkplan(1, 10, () => {

    }))
    dispatch(onGetDetailedWorkplan(1, 10, () => {
      setWorkplanMode(false)

    }))

  }

  const getPercentage = (data) => {
    if (data?.TOTAL_CONTAINER_COUNT && data?.COLLECTED_COUNT) {
      if (data?.COLLECTED_COUNT > 0) {
        return Math.ceil((data?.COLLECTED_COUNT / data?.TOTAL_CONTAINER_COUNT) * 100)
      }
      return 0
    }
    return 0

  }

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
              <TableCell><StyledTypo> Workplan Name</StyledTypo></TableCell>
              <TableCell><StyledTypo> Execution date</StyledTypo></TableCell>
              <TableCell><StyledTypo> ASSIGNED TO</StyledTypo></TableCell>
              <TableCell><StyledTypo> Performance</StyledTypo></TableCell>
              <TableCell><StyledTypo> Trend</StyledTypo></TableCell>
              <TableCell><StyledTypo> Notes</StyledTypo></TableCell>
              <TableCell><StyledTypo> </StyledTypo></TableCell>

            </TableRow>
          </TableHead>
          <TableBody>
            {compareWorkplanList ?
              compareWorkplanList.map(data => (
                <TableRow
                  hover
                  role="checkbox"
                  tabIndex={-1}
                >
                  <TableCell><StyledTypo1 > {data?.WORK_PLAN_NAME ?? 'Workplan 1'}</StyledTypo1></TableCell>
                  <TableCell><StyledTypo1> {moment(data?.EXECUTION_DATE).format('MMM DD YYYY, LT') ?? 'June 21 2023, 5:45PM'}</StyledTypo1></TableCell>
                  <TableCell><StyledTypo1> {(data?.DRIVER?.first_name ? `${data?.DRIVER?.first_name ?? data?.DRIVER?.last_name}` : '-') ?? 'DRIVER NAME OR VEHICLE'}  </StyledTypo1></TableCell>
                  <TableCell><StyledTypo1>
                    <Box sx={{ color: '#FFC530' }}>
                      <LinearProgress color={getPercentage(data) < 15 ? "error" : getPercentage(data) < 90 ? 'inherit' : "success"} sx={{ height: '12px', borderRadius: '12px', }} variant="determinate" value={getPercentage(data)} />
                    </Box>
                    {getPercentage(data)}%</StyledTypo1></TableCell>
                  <TableCell><StyledTypo1> Missed {data?.TOTAL_CONTAINER_COUNT - data?.COLLECTED_COUNT} times</StyledTypo1></TableCell>
                  <TableCell><StyledTypo1 sx={{ color: theme => theme.palette.success.main }}> Note 1</StyledTypo1></TableCell>
                  <TableCell> <Button onClick={() => handleClickWorkplan(data)} color="info" variant='contained'>
                    <Typography textTransform={'capitalize'}>Show</Typography>
                  </Button></TableCell>
                </TableRow>
              ))
              :
              <TableRow>
                <TableCell colSpan={7}> No workplan report found.</TableCell>
              </TableRow>
            }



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

export default WorkpanReportList