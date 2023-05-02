import { Box, Button, Card, CardContent, FormControl, FormControlLabel, LinearProgress, Pagination, PaginationItem, Radio, RadioGroup, Table, TableBody, TableCell, TableContainer, TableHead, TablePagination, TableRow, Typography, styled } from '@mui/material';
import React from 'react'
import ShareIcon from '@mui/icons-material/Share';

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


  const handleClickWorkplan = () => {
    setWorkplanMode(false)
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
              <TableCell></TableCell>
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
            <TableRow
              hover
              role="checkbox"
              tabIndex={-1}
            >
              <TableCell><StyledTypo1 sx={{ color: theme => theme.palette.primary.main }}> Workplan 1</StyledTypo1></TableCell>
              <TableCell><StyledTypo1> June 21 2023, 5:45PM</StyledTypo1></TableCell>
              <TableCell><StyledTypo1> DRIVER NAME OR VEHICLE </StyledTypo1></TableCell>
              <TableCell><StyledTypo1>
                <Box>
                  <LinearProgress color="success" sx={{ height: '12px', borderRadius: '12px', }} variant="determinate" value={100} />
                </Box>
                100%</StyledTypo1></TableCell>
              <TableCell><StyledTypo1> Missed 2 times</StyledTypo1></TableCell>
              <TableCell><StyledTypo1 sx={{ color: theme => theme.palette.success.main }}> Note 1</StyledTypo1></TableCell>
              <TableCell> <Button onClick={handleClickWorkplan} color="info" variant='contained'>
                <Typography textTransform={'capitalize'}>Show</Typography>
              </Button></TableCell>
            </TableRow>

          </TableBody>
        </Table>
      </TableContainer>
      <Box pt={'50px'} pb={'10px'}>

        <Pagination renderItem={(params) => (
          <PaginationItem {...params} size='small' />
        )} color="primary" count={10} />
      </Box>


    </Box>
  )
}

export default WorkpanReportList